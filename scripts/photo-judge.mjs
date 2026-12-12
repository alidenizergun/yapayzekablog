// Fotoğraf-içerik uyumu: model adayların KENDİSİNİ görerek haberle en uyumlu olanı seçer ya da hepsini reddeder.
// Yalnızca stok sitesinin açıklamasına bakmak yetmiyordu (direksiyonsuz araç haberine direksiyonlu araç seçildi).
// Ucuz model (Haiku) küçük önizlemelerle kullanılır; haber başına yaklaşık bir sent ya da altı.
import fs from 'node:fs';
import path from 'node:path';

const MODEL = process.env.PHOTO_JUDGE_MODEL || 'claude-haiku-5-5';

const RULES = `Kurallar:
- Açıklamaya değil, görselde GERÇEKTEN görünene bak; açıklama eksik ya da yanıltıcı olabilir.
- Görselde haberle çelişen tek bir ayrıntı bile varsa uyumsuzdur (ör. direksiyonsuz ya da sürücüsüz araç haberinde direksiyon veya sürücü; başka bir şirketin logosu, yazısı ya da ürünü; başka bir ülkenin bayrağı; kablosuz ürün haberinde kablolu eski model).
- Cami, Anıtkabir gibi kutsal sayılabilecek yerlerin fotoğrafı seçilmez.
- Fotoğraf haberin ANA konusunu doğrudan çağrıştırmalı (ör. çip haberi → çip/devre kartı; borsa haberi → borsa ekranı/grafik; mahkeme/yasa haberi → adliye, tokmak, yasa kitapları; sağlık → hastane/doktor).
- Yanlış ülke, kurum, şehir ya da marka çağrıştıran fotoğrafı SEÇME (ör. ABD Merkez Bankası haberinde başka bir ülkenin banka tabelası; Türkiye haberinde başka bir ülkenin simgesi; ilgisiz bir şehrin silueti).
- Haberde adı geçen gerçek bir kişi sanılabilecek, yüzü öne çıkan insan fotoğrafını SEÇME.
- İllüstrasyon, 3B çizim, konsept görsel ve "yapay zekayı" sembolize eden görseller (parlayan beyin, tel kafes, hologram, insansı robot, "kafanın içinde yapay zeka" vb.) ASLA seçilmez; yalnızca gerçek fotoğraf.
- Robot kol, robot ya da devre kartı yalnızca haber gerçekten robotlarla ya da çiplerle ilgiliyse uygundur; "yapay zeka" genel sembolü olarak kullanılmaz.
- Şirket yönetimi (CEO, istifa, atama), satın alma, yatırım ve model duyurusu haberlerinde devre kartı, sunucu ya da rastgele bilgisayar gibi her habere uyan teknoloji fotoğrafları UYUMSUZDUR (puan 1-2 / -1). Bu haberlerde şirket logosu gösterilir.
- Kurum ya da yer adı geçen haberlerde (BM, Cenevre, mahkeme, borsa) o kurumu ya da yeri gösteren fotoğraf tercih edilir.
- "İnsanlar ofiste çalışıyor", "masa başında toplantı", "binanın cephesi" gibi her habere uyabilecek genel fotoğraflar ancak daha iyi aday yoksa ve konuyla gerçekten ilgiliyse seçilir.`;

const MEDIA = { '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png' };

/** Kayıtlı bir fotoğrafın küçük önizleme adresi (Pixabay: siteye kaydedilmiş dosya) */
export function previewOf(photo) {
  if (!photo?.url) return '';
  if (photo.url.startsWith('/foto/')) return `public${photo.url}-800.webp`;
  const sep = photo.url.includes('?') ? '&' : '?';
  return photo.url.includes('images.pexels.com')
    ? `${photo.url}${sep}auto=compress&w=640`
    : `${photo.url}${sep}w=640&fit=max&fm=jpg&q=70`;
}

/** Adres ya da yerel dosya → modele gönderilecek görsel bloğu; alınamazsa null */
export async function imageBlock(src, root = '.') {
  if (!src) return null;
  try {
    let buf; let type;
    if (/^https?:/.test(src)) {
      const res = await fetch(src, { signal: AbortSignal.timeout(20000) });
      if (!res.ok) return null;
      type = (res.headers.get('content-type') || '').split(';')[0];
      buf = Buffer.from(await res.arrayBuffer());
    } else {
      type = MEDIA[path.extname(src).toLowerCase()];
      buf = fs.readFileSync(path.join(root, src));
    }
    if (!Object.values(MEDIA).includes(type)) return null;
    return { type: 'image', source: { type: 'base64', media_type: type, data: buf.toString('base64') } };
  } catch { return null; }
}

async function ask(anthropic, content, maxTokens, onUsage) {
  const res = await anthropic.messages.create({ model: MODEL, max_tokens: maxTokens, messages: [{ role: 'user', content }] });
  onUsage?.(res);
  const raw = (res.content || []).find((c) => c.type === 'text')?.text || '';
  if (process.env.PHOTO_DEBUG) console.log('[hakem]', JSON.stringify(raw.slice(0, 120)), res.stop_reason);
  return raw;
}

/**
 * judge(context, candidates) → seçilen adayın sırası ya da -1. candidates: [{ text, image }]
 * Görseli alınamayan aday seçilemez. Seçilen görsel ayrıca tek başına, çelişki arayan ikinci bir soruyla denetlenir;
 * geçemezse aday elenip kalanlar arasından bir kez daha seçilir.
 */
export function makeJudge(anthropic, { onUsage } = {}) {
  return async (context, candidates) => {
    const pool = (await Promise.all(candidates.map(async (c, i) => ({ i, text: c.text, block: await imageBlock(c.image) })))).filter((c) => c.block);
    for (let attempt = 0; attempt < 2 && pool.length; attempt++) {
      const raw = await ask(anthropic, [
        { type: 'text', text: `Bir haber sitesinde haberin üstünde gösterilecek fotoğrafı seçiyorsun.\n\nHaber: ${context}\n\nAday fotoğraflar:` },
        ...pool.flatMap((c, n) => [{ type: 'text', text: `Aday ${n} (açıklaması: ${c.text || 'yok'})` }, c.block]),
        { type: 'text', text: `${RULES}\n\nYalnızca en uygun adayın numarasını yaz. Hiçbiri haberle açıkça uyumlu değilse -1 yaz.` },
      ], 1500, onUsage);
      const n = Number(raw.match(/-?\d+/)?.[0]);
      if (!Number.isInteger(n) || n < 0 || n >= pool.length) return -1;
      const verdict = await ask(anthropic, [
        pool[n].block,
        { type: 'text', text: `Haber: ${context}\n\nBu fotoğraf bu haberin üstünde yayınlanacak. Önce görselde ne gördüğünü bir cümleyle yaz, sonra haberle çelişen ya da okuru yanıltan bir ayrıntı ara.\n\n${RULES}\n\nSon satıra yalnızca UYGUN ya da UYGUNSUZ yaz.` },
      ], 1500, onUsage);
      if (/^\W*UYGUN\W*$/.test(verdict.trim().split('\n').pop())) return pool[n].i;
      pool.splice(n, 1);
    }
    return -1;
  };
}

/**
 * Mevcut haber fotoğraflarını puanlar. items: [{ key, context, alt, image }] → Map<key, { score 1-5, queries: string[] }>
 * Puan 1-2: uyumsuz (değiştirilmeli), 3: idare eder, 4-5: uyumlu. Görseli alınamayan fotoğraf puanlanmaz.
 */
export async function rateFit(anthropic, items, { onUsage } = {}) {
  const out = new Map();
  for (let i = 0; i < items.length; i += 6) {
    const chunk = (await Promise.all(items.slice(i, i + 6).map(async (it) => ({ ...it, block: await imageBlock(it.image) })))).filter((it) => it.block);
    if (!chunk.length) continue;
    const text = await ask(anthropic, [
      { type: 'text', text: `Haber sitesindeki fotoğrafların haberle uyumunu değerlendir. Her haberin altında fotoğrafın kendisi var.\n\n${RULES}` },
      ...chunk.flatMap((it, j) => [{ type: 'text', text: `${j}. HABER: ${it.context}\nFOTOĞRAF (açıklaması: ${it.alt || 'yok'}):` }, it.block]),
      { type: 'text', text: `Her numara için 1-5 arası puan ver (1-2 uyumsuz, 3 idare eder, 4-5 uyumlu) ve uyumsuzsa daha iyi bir fotoğraf bulmak için 2 kısa İngilizce stok fotoğraf arama sorgusu öner (somut nesne ya da mekan; kişi adı ya da marka adı yok).\n\nYalnızca JSON dizisi döndür: [{"i":0,"score":4,"queries":["...","..."]}, ...]` },
    ], 3000, onUsage);
    let arr = [];
    try { arr = JSON.parse(text.slice(text.indexOf('['), text.lastIndexOf(']') + 1)); } catch {}
    for (const r of arr) if (chunk[r.i]) out.set(chunk[r.i].key, { score: Number(r.score) || 3, queries: (r.queries || []).filter(Boolean).slice(0, 3) });
  }
  return out;
}
