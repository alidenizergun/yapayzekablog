# YZ Gündemi: çalışma notları

## Model dağılımı (maliyet)
Ana oturum Opus ile çalışır; işler karmaşıklığına göre dağıtılır:
- **Sonnet**: küçük, net düzeltmeler (metin, etiket, menü adı, footer, tek stil ayarı) → `kucuk-duzeltme` becerisi. Birkaç dosyalık özellik eklemeleri, içerik yazımı ve orta karmaşıklıktaki hatalar → `orta` yardımcısı.
- **Haiku**: toplu ve tekrarlı işler (çok sayıda araç/terim ekleme, toplu çeviri, kaynak taraması, mekanik toplu değişiklik) → `toplu-is` becerisi ya da `hizli` yardımcısı.
- **Opus (ana oturum)**: tasarım ve görsel kararlar, yeni özellik mimarisi, 3B ofis sahnesi, haber hattı (scripts/generate-news.mjs, news-agents.mjs), güvenlik, yayın kararları ve yardımcıların çıktısını gözden geçirme.
Yardımcıların yaptığı değişiklikleri yayınlamadan önce ana oturum kontrol eder ve commit/push eder.

## Sabit kurallar
- API anahtarı ve token asla koda, repoya ya da sohbete yazılmaz; secret'ları kullanıcı GitHub'a kendisi ekler.
- Haber turlarını yalnızca cron-job.org başlatır; elle tur yalnızca kullanıcı açıkça isterse.
- İllüstrasyon yok: yalnızca gerçek fotoğraf ve şirket logoları. Haberlerde imza yok, haber saati gösterilmez.
- urfadabugun.com hiçbir zaman kaynak değildir.
- Kaynağı ve kontrol tarihi olmayan fiyat yazılmaz.
- Türkçede İngilizce yerleşmiş terimler çevrilmez (Black Friday, deepfake, Big Tech).
- Commit mesajları Türkçe; sonunda Co-Authored-By ve Claude-Session satırları.
