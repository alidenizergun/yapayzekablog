# YZ Gündemi: çalışma notları

## Model dağılımı (maliyet)
Ana oturum Opus ile çalışır; işler karmaşıklığına göre dağıtılır:
- **Sonnet**: küçük, net düzeltmeler (metin, etiket, menü adı, footer, tek stil ayarı) → `kucuk-duzeltme` becerisi. Birkaç dosyalık özellik eklemeleri, içerik yazımı ve orta karmaşıklıktaki hatalar → `orta` yardımcısı.
- **Haiku**: toplu ve tekrarlı işler (çok sayıda araç/terim ekleme, toplu çeviri, kaynak taraması, mekanik toplu değişiklik) → `toplu-is` becerisi ya da `hizli` yardımcısı.
- **Opus (ana oturum)**: tasarım ve görsel kararlar, yeni özellik mimarisi, 3B ofis sahnesi, haber hattı (scripts/generate-news.mjs, news-agents.mjs), güvenlik, yayın kararları ve yardımcıların çıktısını gözden geçirme.
Yardımcıların yaptığı değişiklikleri yayınlamadan önce ana oturum kontrol eder ve commit/push eder.

## Sabit kurallar
- API anahtarı ve token asla koda, repoya ya da sohbete yazılmaz; secret'ları kullanıcı GitHub'a kendisi ekler.
- **Haber turları Claude aboneliğiyle (engine=claudecode) çalışır. Kullanıcı açıkça istemedikçe API ile tur yapılmaz**: elle turda `engine=claudecode` ve `no_fallback=true` verilir, akışın API yedeği de varsayılan kapalıdır (açmak için CC_FALLBACK=true). Abonelik çalışmazsa tur boş biter; kullanıcıya söylenir, API'ye geçilmez. (Son kontrol, fotoğraf ve İngilizce çeviri adımları haber başına 1-2 sentlik API kullanmayı sürdürür.)
- Haber turu saatliktir: GitHub zamanlayıcısı her saat :01'de başlatır, cron-job.org'un 00/06/12/18 turları da durur (20 dakikalık aralık koruması çakışmayı engeller). Tur hedefi 2 haber. Elle tur yalnızca kullanıcı açıkça isterse.
- Kullanıcı "N haber ekle" dediyse siteye N haber girene kadar tur tekrarlanır (force=true). Bir turda eleme olursa eksik kalan sayı kadar yeni tur açılır; "2 çıktı, yeterli" denmez. Üst üste iki tur hiç haber eklemezse durulur ve nedeni kullanıcıya söylenir.
- İllüstrasyon yok: yalnızca gerçek fotoğraf ve şirket logoları. Haberlerde imza yok, haber saati gösterilmez.
- Cami, Anıtkabir gibi kutsal sayılabilecek yerlerin fotoğrafları haber görseli olarak kullanılmaz. Bayrak veya bayrak içeren görseller kullanılabilir.
- urfadabugun.com hiçbir zaman kaynak değildir.
- Kaynağı ve kontrol tarihi olmayan fiyat yazılmaz.
- Türkçede İngilizce yerleşmiş terimler çevrilmez (Black Friday, deepfake, Big Tech).
- Commit mesajları Türkçe; sonunda Co-Authored-By ve Claude-Session satırları.

## Yanıt sonu
Her yanıtın en sonuna işi kimin yaptığını yaz: `Model: Opus 5.5 (ana oturum)`; bir kısmı yardımcıya ya da beceriye verildiyse `· Sonnet: …` / `· Haiku: …` diye ekle.

## Yeni oturum için kısa durum (29 Kasım 2026)
- Site: Astro, GitHub Pages, www.yzgundemi.com. Haber hattı: scripts/generate-news.mjs (klasik yöntem: Haiku araştırma ve son kontrol, Sonnet yazım; son kontrol hatalı cümleyi düzeltir, başlık/ana olgu hatasında eler). Akışlar: scripts/news-feeds.json (30 akış).
- Hakkımızda › "Haberler nasıl hazırlanır?": 3B ofis (src/components/NewsroomOffice.astro, src/scripts/newsroom3d.js; three.js).
- Araç rehberi: src/lib/tools.js + tools-extra.js (100 araç). Logolar: public/logo/arac (araç), public/logo/marka/*.svg (şirket, scripts/brand-svg.mjs).
- Rapor taraması: .github/workflows/reports.yml her gün 06:47'de (İstanbul) claudecode ile yeni rapor arar, yalnızca src/lib/reports.js'e ekler (scripts/reports-brief.md talimat, scripts/validate-reports.mjs denetim); API kullanmaz.
- Menü: Haberler · Araçlar (açılır) · Öğren (açılır: sözlük, rehber, eğitimler, sektörler). Hazır komutlar sayfası kaldırıldı.
- Haber turu (30 Kasım 2026'dan itibaren): varsayılan yöntem **claudecode (Claude aboneliği)**, dört tur saati de açık (00, 06, 12, 18 İstanbul), tur hedefi 5 haber. Hedefe ulaşılmazsa aynı turda 2. deneme yapılır (CC_IGNORE_MEMO=true ile başlık defteri yok sayılır); Claude Code adımı hiç çalışmazsa tur klasik yönteme (API) düşer (CC_FALLBACK=false ile kapatılır). Haber sayıları "Tur toplamı" adımında toplanır.
- **Bekleyen tek şey: `CLAUDE_CODE_OAUTH_TOKEN` secret'ı.** Token yokken her tur API'ye düşüyor (tur başına ~0,20 $). Kullanıcı `claude setup-token` ile üretip GitHub › Settings › Secrets and variables › Actions'a kendisi ekler. Eklendikten sonra engine=claudecode + force=true ile deneme turu yapılır ve maliyet kaydında "abonelik" satırı görülmelidir.
- Diğer bekleyenler: son kontrol düzeltmesinin sonraki turlarda izlenmesi; yeni akışların ilk turda okunduğunun kontrolü; isteğe bağlı: Search Console için Windsor.ai, WhatsApp yerine Telegram, ntfy kanal adının değiştirilmesi.
