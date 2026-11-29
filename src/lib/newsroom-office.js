// "Haber hattı bir ofis olsaydı": hakkımızda sayfasındaki çizgi çizim.
// Her masa haber hattının bir adımıdır; kartlar o adımı yapan modeli ya da kodu, oklar kimin kime ne verdiğini gösterir.
// Renkler sayfanın değişkenlerinden gelir (açık ve koyu tema). Metinler T(tr, en) ile iki dillidir.

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const UPPER = 440; // üst kat zemini
const LOWER = 860; // alt kat zemini

function limb(d) {
  return `<path class="o-lo" d="${d}"/><path class="o-li" d="${d}"/>`;
}

function hair(x, y, kind) {
  const hx = x + 11, hy = y - 88; // baş merkezi
  switch (kind) {
    case 'short':
      return `<path class="o-hair" d="M${hx - 19} ${hy - 2} C${hx - 21} ${hy - 26} ${hx + 18} ${hy - 30} ${hx + 20} ${hy - 9} C${hx + 12} ${hy - 15} ${hx - 2} ${hy - 17} ${hx - 12} ${hy - 7} C${hx - 14} ${hy - 3} ${hx - 16} ${hy + 2} ${hx - 19} ${hy - 2}Z"/>`;
    case 'long':
      return `<path class="o-hair" d="M${hx + 19} ${hy - 9} C${hx + 14} ${hy - 26} ${hx - 18} ${hy - 28} ${hx - 21} ${hy - 4} C${hx - 23} ${hy + 14} ${hx - 19} ${hy + 26} ${hx - 10} ${hy + 30} C${hx - 12} ${hy + 16} ${hx - 10} ${hy + 2} ${hx - 4} ${hy - 8} C${hx + 4} ${hy - 13} ${hx + 12} ${hy - 12} ${hx + 19} ${hy - 9}Z"/>`;
    case 'bun':
      return `<circle class="o-hair" cx="${hx - 12}" cy="${hy - 18}" r="8"/>` + hair(x, y, 'short');
    case 'curly': {
      const pts = [[-18, -4], [-15, -14], [-7, -20], [3, -21], [12, -17], [18, -10]];
      return pts.map(([dx, dy]) => `<circle class="o-hair" cx="${hx + dx}" cy="${hy + dy}" r="7.5"/>`).join('');
    }
    case 'bald':
      return `<path class="o-hair" d="M${hx - 19} ${hy + 1} C${hx - 20} ${hy - 6} ${hx - 17} ${hy - 11} ${hx - 13} ${hy - 13} L${hx - 11} ${hy - 4} C${hx - 14} ${hy - 1} ${hx - 16} ${hy + 3} ${hx - 19} ${hy + 1}Z"/>`;
    default:
      return '';
  }
}

function head(x, y, o = {}) {
  const hx = x + 11, hy = y - 88;
  let s = `<circle class="o-f" cx="${hx}" cy="${hy}" r="19"/>`;
  s += `<path class="o-l" d="M${hx + 18} ${hy - 5} q6 5 0 9"/>`; // burun
  s += `<circle class="o-dot" cx="${hx + 9}" cy="${hy - 2}" r="1.9"/>`;
  s += `<path class="o-l" d="M${hx + 9} ${hy + 9} q4 2.5 8 -0.5"/>`;
  if (o.beard) s += `<path class="o-hair" d="M${hx - 9} ${hy + 4} C${hx - 6} ${hy + 20} ${hx + 12} ${hy + 22} ${hx + 18} ${hy + 8} C${hx + 12} ${hy + 13} ${hx + 2} ${hy + 12} ${hx - 9} ${hy + 4}Z"/>`;
  s += hair(x, y, o.hair);
  if (o.glasses) s += `<circle class="o-l" cx="${hx + 10}" cy="${hy - 2}" r="5.5"/><path class="o-l" d="M${hx + 4.5} ${hy - 3} L${hx - 7} ${hy - 4}"/>`;
  if (o.headphones) s += `<path class="o-l o-w3" d="M${hx - 20} ${hy + 2} C${hx - 22} ${hy - 32} ${hx + 21} ${hy - 32} ${hx + 20} ${hy - 4}"/><rect class="o-hair" x="${hx - 9}" y="${hy - 8}" width="11" height="17" rx="4"/>`;
  return s;
}

// Oturan kişi: (x, y) oturma noktası; masa üstü y-30, zemin y+54
function seated(x, y, o = {}) {
  let s = '';
  // sandalye
  s += `<path class="o-f" d="M${x - 40} ${y - 62} L${x - 27} ${y - 62} L${x - 20} ${y + 4} L${x - 33} ${y + 4}Z"/>`;
  s += `<rect class="o-f" x="${x - 36}" y="${y + 2}" width="56" height="9" rx="3"/>`;
  s += `<path class="o-l" d="M${x - 8} ${y + 11} V${y + 45} M${x - 32} ${y + 46} H${x + 16}"/>`;
  s += `<circle class="o-f" cx="${x - 30}" cy="${y + 50}" r="3.5"/><circle class="o-f" cx="${x + 14}" cy="${y + 50}" r="3.5"/>`;
  // bacaklar
  s += limb(`M${x + 2} ${y - 2} L${x + 56} ${y - 2} L${x + 58} ${y + 44}`);
  s += `<rect class="o-f" x="${x + 50}" y="${y + 42}" width="26" height="9" rx="4"/>`;
  // gövde
  s += `<path class="o-f" d="M${x - 18} ${y + 4} C${x - 22} ${y - 26} ${x - 14} ${y - 56} ${x + 2} ${y - 66} L${x + 20} ${y - 66} C${x + 32} ${y - 50} ${x + 30} ${y - 20} ${x + 24} ${y + 4}Z"/>`;
  s += `<path class="o-l" d="M${x + 5} ${y - 66} L${x + 11} ${y - 57} L${x + 17} ${y - 66}"/>`;
  s += head(x, y, o);
  return s;
}

function arm(x, y) {
  return limb(`M${x + 12} ${y - 56} L${x + 40} ${y - 24} L${x + 80} ${y - 34}`) + `<circle class="o-f" cx="${x + 82}" cy="${y - 34}" r="6"/>`;
}

// Masa ve ekran; screen(sx, sy, w, h) ekran içeriğini döndürür
function desk(x, y, screen, { drawer = true, extra = '' } = {}) {
  const top = y - 30, floor = y + 54, x0 = x + 30, x1 = x + 196;
  let s = '';
  s += `<path class="o-l" d="M${x0 + 8} ${top + 8} V${floor} M${x1 - 8} ${top + 8} V${floor}"/>`;
  if (drawer) s += `<rect class="o-f" x="${x1 - 56}" y="${top + 8}" width="48" height="42"/><path class="o-l" d="M${x1 - 40} ${top + 22} h16 M${x1 - 40} ${top + 38} h16"/>`;
  s += extra;
  // ekran
  const mx = x + 140, sw = 96, sh = 78, sx = mx - sw / 2, sy = top - 12 - sh;
  s += `<path class="o-l" d="M${mx} ${top - 12} V${top} M${mx - 16} ${top} H${mx + 16}"/>`;
  s += `<rect class="o-f" x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="5"/>`;
  s += `<rect class="o-scr" x="${sx + 5}" y="${sy + 5}" width="${sw - 10}" height="${sh - 10}" rx="2"/>`;
  s += screen(sx + 5, sy + 5, sw - 10, sh - 10);
  s += `<rect class="o-f" x="${x0}" y="${top}" width="${x1 - x0}" height="8" rx="2"/>`;
  s += `<rect class="o-f" x="${x + 64}" y="${top - 5}" width="34" height="5" rx="1.5"/>`;
  return s;
}

const line = (x, y, w, cls = 'o-txl') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="3.2" rx="1.6"/>`;

const SCREENS = {
  budget: (x, y, w, h) =>
    `<text class="o-scrt" x="${x + 6}" y="${y + 13}">BÜTÇE</text>` +
    `<path class="o-acc" d="M${x + 6} ${y + h - 10} L${x + 22} ${y + h - 22} L${x + 36} ${y + h - 17} L${x + 54} ${y + h - 34} L${x + w - 8} ${y + h - 38}"/>` +
    `<path class="o-thin" d="M${x + 6} ${y + h - 6} H${x + w - 6}"/>`,
  feeds: (x, y, w) =>
    [0, 1, 2, 3, 4].map((i) => {
      const yy = y + 9 + i * 12;
      const struck = i === 1 || i === 3;
      return `<circle class="${struck ? 'o-mutedf' : 'o-accf'}" cx="${x + 8}" cy="${yy + 1.5}" r="2.5"/>` + line(x + 15, yy, w - 24 - (i % 2) * 14, struck ? 'o-txm' : 'o-txl') + (struck ? `<path class="o-l" d="M${x + 13} ${yy + 1.6} H${x + w - 6}"/>` : '');
    }).join(''),
  search: (x, y, w) =>
    `<rect class="o-f o-thinst" x="${x + 6}" y="${y + 6}" width="${w - 12}" height="12" rx="6"/><circle class="o-l" cx="${x + w - 15}" cy="${y + 12}" r="3"/>` +
    [0, 1, 2].map((i) => line(x + 6, y + 26 + i * 13, 40 - i * 6, 'o-accl') + line(x + 6, y + 31 + i * 13, w - 22)).join(''),
  write: (x, y, w) =>
    `<rect class="o-txl" x="${x + 6}" y="${y + 7}" width="${w - 22}" height="6" rx="2"/>` +
    [0, 1, 2].map((i) => line(x + 6, y + 19 + i * 7, w - 12 - (i === 2 ? 22 : 0))).join('') +
    `<rect class="o-callout" x="${x + 6}" y="${y + 42}" width="${w - 12}" height="20" rx="2"/>` + line(x + 11, y + 48, w - 28, 'o-accl') + line(x + 11, y + 54, w - 40),
  check: (x, y, w) =>
    [0, 1, 2, 3, 4].map((i) => line(x + 6, y + 9 + i * 8, w - 40 - (i % 3) * 6)).join('') +
    `<circle class="o-accf" cx="${x + w - 17}" cy="${y + 27}" r="12"/><path class="o-wl" d="M${x + w - 23} ${y + 27} l4.5 4.5 l8 -9"/>` +
    `<text class="o-scrt" x="${x + w - 17}" y="${y + 52}" text-anchor="middle">ONAY</text>`,
  photo: (x, y, w, h) =>
    `<rect class="o-f o-thinst" x="${x + 6}" y="${y + 8}" width="${w / 2 - 6}" height="${h - 18}" rx="2"/>` +
    `<circle class="o-accf" cx="${x + 30}" cy="${y + 20}" r="4"/><path class="o-l" d="M${x + 9} ${y + h - 14} l11 -16 l8 9 l6 -6 l9 13"/>` +
    `<rect class="o-txl" x="${x + w / 2 + 8}" y="${y + 14}" width="${w / 2 - 16}" height="${w / 2 - 16}" rx="5"/>` +
    `<text class="o-scrw" x="${x + w * 0.75}" y="${y + 14 + (w / 2 - 16) / 2 + 4}" text-anchor="middle">LOGO</text>`,
  publish: (x, y, w) =>
    `<text class="o-scrt" x="${x + 6}" y="${y + 14}">DERLENİYOR</text>` +
    `<rect class="o-txm" x="${x + 6}" y="${y + 21}" width="${w - 12}" height="7" rx="3.5"/><rect class="o-accf" x="${x + 6}" y="${y + 21}" width="${w - 12}" height="7" rx="3.5"/>` +
    `<circle class="o-accf" cx="${x + 14}" cy="${y + 46}" r="7"/><path class="o-wl" d="M${x + 10.5} ${y + 46} l2.5 2.5 l5 -5"/>` +
    `<text class="o-scrt" x="${x + 26}" y="${y + 49}">YAYINDA</text>`,
};

function card(x, y, w, n, role, lines, chip) {
  const h = 82 + lines.length * 16;
  let s = `<g class="o-card">`;
  s += `<rect class="o-cardbg" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
  s += `<circle class="o-accf" cx="${x + 20}" cy="${y + 20}" r="11"/><text class="o-num" x="${x + 20}" y="${y + 24.5}" text-anchor="middle">${n}</text>`;
  s += `<text class="o-role" x="${x + 38}" y="${y + 25}">${esc(role)}</text>`;
  lines.forEach((l, i) => { s += `<text class="o-task" x="${x + 12}" y="${y + 50 + i * 16}">${esc(l)}</text>`; });
  const cw = chip.length * 6.4 + 18;
  const cy = y + 50 + lines.length * 16 - 4;
  s += `<rect class="o-chip" x="${x + 12}" y="${cy}" width="${cw}" height="21" rx="10.5"/><text class="o-chipt" x="${x + 12 + cw / 2}" y="${cy + 14.5}" text-anchor="middle">${esc(chip)}</text>`;
  s += `</g>`;
  return s;
}

function arrow(d, label, lx, ly, anchor = 'middle') {
  return `<path class="o-arrow" d="${d}" marker-end="url(#o-head)"/>` + (label ? `<text class="o-alabel" x="${lx}" y="${ly}" text-anchor="${anchor}">${esc(label)}</text>` : '');
}

// Ayakta, sola dönük genel yayın yönetmeni (x: kalça, F: zemin)
function standing(x, F) {
  let s = `<g transform="translate(${2 * x},0) scale(-1,1)">`;
  s += limb(`M${x + 6} ${F - 148} L${x + 2} ${F - 112} L${x + 10} ${F - 96}`);
  s += limb(`M${x - 2} ${F - 92} L${x - 8} ${F - 6}`) + limb(`M${x + 12} ${F - 92} L${x + 16} ${F - 6}`);
  s += `<rect class="o-f" x="${x - 18}" y="${F - 10}" width="24" height="9" rx="4"/><rect class="o-f" x="${x + 8}" y="${F - 10}" width="24" height="9" rx="4"/>`;
  s += `<path class="o-f" d="M${x - 18} ${F - 88} C${x - 20} ${F - 120} ${x - 14} ${F - 150} ${x + 2} ${F - 160} L${x + 20} ${F - 160} C${x + 30} ${F - 140} ${x + 28} ${F - 110} ${x + 24} ${F - 88}Z"/>`;
  s += `<path class="o-l" d="M${x + 5} ${F - 160} L${x + 11} ${F - 151} L${x + 17} ${F - 160}"/>`;
  s += head(x, F - 94, { hair: 'bun', glasses: true });
  s += limb(`M${x + 14} ${F - 150} L${x + 44} ${F - 146} L${x + 70} ${F - 166}`);
  s += `<circle class="o-f" cx="${x + 72}" cy="${F - 168}" r="6"/><path class="o-acc o-w3" d="M${x + 74} ${F - 172} L${x + 84} ${F - 184}"/>`;
  s += `</g>`;
  return s;
}

export function officeSvg(T) {
  const lowerSeat = LOWER - 54, upperSeat = UPPER - 54;
  let s = '';
  s += `<defs><marker id="o-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="o-accf" d="M0 0 L10 5 L0 10 Z"/></marker></defs>`;

  // Bina, tabela, katlar
  s += `<path class="o-thin" d="M0 ${LOWER} H1440"/>`;
  s += `<path class="o-l" d="M760 40 V22 M880 40 V22"/><rect class="o-accf" x="730" y="2" width="180" height="26" rx="4"/><text class="o-sign" x="820" y="20.5" text-anchor="middle">YZ GÜNDEMİ</text>`;
  s += `<rect class="o-bldg" x="200" y="40" width="1230" height="${LOWER - 40}"/>`;
  s += `<rect class="o-slab" x="200" y="${UPPER}" width="1230" height="14"/>`;
  // Cam bölme (genel müdür odası) ve kolon
  s += `<path class="o-thin" d="M572 40 V${UPPER} M578 40 V${UPPER} M584 170 l-14 40 M584 230 l-14 40 M584 290 l-10 28"/>`;
  s += `<path class="o-thin" d="M955 190 V${UPPER}"/>`;

  // 1 · Genel müdür
  s += `<rect class="o-f" x="222" y="196" width="66" height="74" rx="3"/><path class="o-thin" d="M255 196 V270 M222 233 H288"/>`; // pencere
  s += `<circle class="o-f" cx="525" cy="214" r="22"/><path class="o-l" d="M525 214 V200 M525 214 L535 220"/>`; // saat
  s += `<rect class="o-f" x="496" y="252" width="58" height="58" rx="3"/><rect class="o-accf" x="496" y="252" width="58" height="14" rx="3"/><text class="o-cal" x="525" y="285" text-anchor="middle">${esc(T('4 TUR', '4 RUNS'))}</text><text class="o-calsm" x="525" y="300" text-anchor="middle">${esc(T('GÜNDE', 'A DAY'))}</text>`;
  s += `<path class="o-f" d="M214 ${UPPER} l-6 -34 h34 l-6 34Z"/><path class="o-l" d="M225 ${UPPER - 34} c-12 -20 -4 -36 0 -48 M225 ${UPPER - 34} c10 -18 16 -26 22 -34 M225 ${UPPER - 34} c-14 -10 -20 -14 -26 -26"/>`;
  s += seated(290, upperSeat, { hair: 'bald', glasses: true, beard: true });
  s += desk(290, upperSeat, SCREENS.budget);
  s += arm(290, upperSeat);
  s += card(222, 58, 300, 1, T('Genel Müdür', 'Managing director'), [T('Turları başlatır, bütçeyi ve', 'Starts each round, watches the'), T('aksaklıkları izler', 'budget and any failures')], T('Zamanlayıcı', 'Scheduler'));

  // 2 · Ajans masası
  s += `<rect class="o-f" x="862" y="210" width="78" height="52" rx="4"/><rect class="o-accf" x="868" y="216" width="26" height="9" rx="2"/><text class="o-scrw" x="881" y="223.5" text-anchor="middle">${esc(T('CANLI', 'LIVE'))}</text>${line(868, 233, 60)}${line(868, 242, 46)}${line(868, 251, 54)}<path class="o-l" d="M901 262 V272 M886 272 H916"/>`;
  s += seated(660, upperSeat, { hair: 'long', headphones: true });
  s += desk(660, upperSeat, SCREENS.feeds, { extra: `<rect class="o-f" x="${660 + 100}" y="${upperSeat - 42}" width="34" height="5"/><rect class="o-f" x="${660 + 102}" y="${upperSeat - 47}" width="30" height="5"/>` });
  s += arm(660, upperSeat);
  s += card(617, 58, 300, 2, T('Ajans Masası', 'Wire desk'), [T('Haber akışlarını tarar, daha', 'Scans news feeds and drops'), T('önce yazılanları ayıklar', 'what we have already covered')], T('Kod', 'Code'));

  // 3 · Genel yayın yönetmeni
  s += `<rect class="o-f" x="985" y="196" width="190" height="160" rx="4"/><path class="o-l" d="M1020 356 l-10 84 M1140 356 l10 84"/>`;
  s += `<text class="o-board" x="1000" y="222">${esc(T('GÜNDEM', 'AGENDA'))}</text>`;
  const items = [[T('Model duyurusu', 'Model launch'), true], [T('Arşivde var', 'Already covered'), false], [T('Yatırım turu', 'Funding round'), true], [T('Eski haber', 'Not recent'), false], [T('Yeni düzenleme', 'New regulation'), true]];
  items.forEach(([t, ok], i) => {
    const yy = 248 + i * 21;
    s += ok
      ? `<path class="o-acc" d="M1000 ${yy - 4} l4 4 l8 -9"/><text class="o-boardt" x="1018" y="${yy}">${esc(t)}</text>`
      : `<text class="o-boardm" x="1018" y="${yy}">${esc(t)}</text><path class="o-l" d="M1016 ${yy - 4} H${1018 + t.length * 6.6}"/>`;
  });
  s += standing(1250, UPPER);
  s += card(1000, 58, 300, 3, T('Genel Yayın Yönetmeni', 'Editor-in-chief'), [T('Günün gündemini çıkarır,', 'Sets the day’s agenda and'), T('en fazla 3 konu seçer', 'picks up to three stories')], 'Claude Haiku');

  // Alt kat: haber masası (sağdan sola akar)
  const st = [
    { left: 1184, n: 4, role: T('Muhabir', 'Reporter'), lines: [T('Web’de araştırır, birincil', 'Searches the web, finds and'), T('kaynağı bulup okur', 'reads the primary source')], chip: 'Claude Haiku', scr: SCREENS.search, o: { hair: 'short' } },
    { left: 938, n: 5, role: T('Editör', 'Editor'), lines: [T('Haberi Türkçe yazar,', 'Writes the story in Turkish'), T('redakte eder', 'and edits it')], chip: 'Claude Sonnet', scr: SCREENS.write, o: { hair: 'bun', glasses: true } },
    { left: 692, n: 6, role: T('Teyit Editörü', 'Fact-checker'), lines: [T('Kaynakları okur; rakam, tarih', 'Reads the sources, checks'), T('ve isimleri karşılaştırır', 'figures, dates and names')], chip: 'Claude Haiku', scr: SCREENS.check, o: { hair: 'curly', glasses: true }, bin: true },
    { left: 446, n: 7, role: T('Foto Editörü', 'Photo editor'), lines: [T('Habere uyan fotoğrafı ya da', 'Picks a photo or logo that'), T('logoyu seçer', 'fits the story')], chip: 'Claude Haiku', scr: SCREENS.photo, o: { hair: 'long' } },
    { left: 200, n: 8, role: T('Yayın Sorumlusu', 'Production'), lines: [T('Siteyi derler, hata varsa', 'Builds the site, rolls back'), T('yeni haberleri geri alır', 'new stories on any error')], chip: T('Kod', 'Code'), scr: SCREENS.publish, o: { hair: 'short', beard: true } },
  ];
  for (const t of st) {
    const x = t.left + 46;
    let extra = '';
    if (t.bin) {
      extra = `<path class="o-f" d="M${x + 150} ${LOWER - 42} h34 l-4 42 h-26Z"/><path class="o-thin" d="M${x + 158} ${LOWER - 34} l2 30 M${x + 167} ${LOWER - 34} v30 M${x + 176} ${LOWER - 34} l-2 30"/>` +
        `<path class="o-f" d="M${x + 158} ${LOWER - 44} c-4 -10 6 -16 12 -12 c6 -6 14 2 10 8 c4 6 -4 12 -10 8 c-6 6 -14 0 -12 -4Z"/>` +
        `<text class="o-alabel o-sm" x="${x + 144}" y="${LOWER - 14}" text-anchor="end">${esc(T('Elenenler', 'Rejected'))}</text>`;
    }
    s += seated(x, lowerSeat, t.o);
    s += desk(x, lowerSeat, t.scr, { drawer: !t.bin, extra });
    s += arm(x, lowerSeat);
    if (t.left === 938) s += `<rect class="o-f" x="${x + 176}" y="${lowerSeat - 46}" width="12" height="16" rx="2"/><path class="o-l" d="M${x + 188} ${lowerSeat - 41} q6 0 6 5 q0 5 -6 5"/>`; // kupa
    s += card(t.left + 13, 470, 220, t.n, t.role, t.lines, t.chip);
  }

  // Oklar
  const AY = 200, BY = 624;
  s += arrow(`M518 ${AY} H632`, T('Tur başlasın', 'Start a round'), 575, AY - 9);
  s += arrow(`M894 ${AY} H978`, T('Yeni başlıklar', 'New headlines'), 936, AY - 9);
  s += arrow(`M1300 100 H1406 V462`, T('Seçilen konular', 'Chosen stories'), 1396, 330, 'end');
  const hand = [T('Kaynak notları', 'Source notes'), T('Taslak haber', 'Draft'), T('Onaylı haber', 'Approved story'), T('Görselli haber', 'Story + image')];
  [1184, 938, 692, 446].forEach((b, i) => { s += arrow(`M${b + 58} ${BY} H${b - 58}`, hand[i], b, BY - 9); });

  // Çıktılar (bina dışında)
  s += `<path class="o-arrow" d="M200 ${BY} H176 V790 M176 532 V${BY}" />`;
  s += arrow('M176 532 H150', '', 0, 0) + arrow('M176 660 H150', '', 0, 0) + arrow('M176 790 H150', '', 0, 0);
  s += `<rect class="o-f" x="14" y="490" width="132" height="84" rx="6"/><path class="o-l" d="M14 506 H146"/><circle class="o-accf" cx="24" cy="498" r="2.5"/><circle class="o-mutedf" cx="32" cy="498" r="2.5"/><circle class="o-mutedf" cx="40" cy="498" r="2.5"/><text class="o-scrt" x="52" y="501">yzgundemi.com</text>`;
  s += `<rect class="o-txm" x="22" y="514" width="50" height="34" rx="2"/>${line(78, 516, 60, 'o-txl')}${line(78, 524, 50)}${line(78, 532, 56)}${line(22, 556, 110)}${line(22, 564, 80)}`;
  s += `<text class="o-out" x="80" y="594" text-anchor="middle">${esc(T('Sitede yayında', 'Live on the site'))}</text>`;
  s += `<rect class="o-f" x="52" y="614" width="56" height="96" rx="10"/><rect class="o-scr" x="57" y="624" width="46" height="76" rx="3"/><rect class="o-cardbg o-accst" x="30" y="636" width="100" height="26" rx="6"/><circle class="o-accf" cx="42" cy="649" r="4"/><text class="o-scrt" x="51" y="653">${esc(T('Yeni haber', 'New story'))}</text>`;
  s += `<text class="o-out" x="80" y="730" text-anchor="middle">${esc(T('Telefona bildirim', 'Phone alert'))}</text>`;
  s += `<circle class="o-f o-w3" cx="76" cy="772" r="17"/><path class="o-l o-w4" d="M88 784 L102 798"/>`;
  s += `<text class="o-out" x="80" y="822" text-anchor="middle">${esc(T('Arama motorlarına', 'Search engines'))}</text><text class="o-out" x="80" y="838" text-anchor="middle">${esc(T('haber verilir', 'are notified'))}</text>`;

  return s;
}
