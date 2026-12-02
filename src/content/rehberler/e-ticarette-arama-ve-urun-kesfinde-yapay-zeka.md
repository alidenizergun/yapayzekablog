---
title: "E-ticarette arama ve ürün keşfinde yapay zeka: anlamsal arama, görsel arama ve sohbetle alışveriş"
description: "Site içi aramada yapay zeka ne işe yarıyor? Anlamsal arama, görsel arama ve sohbet tabanlı alışveriş asistanlarını Amazon, Trendyol ve Hepsiburada örnekleriyle, rakamların sınırlarıyla birlikte ele alan rehber."
date: 2026-12-02
summary:
  - "Baymard'ın 2026 ölçümüne göre sitelerin yüzde 56'sı kullanıcıların arama ihtiyacını yeterince karşılamıyor; en çok zorlanılan sorgu türü ürün dışı sorular."
  - "Anlamsal arama, görsel arama ve katalog zenginleştirme için açıklanmış sonuçlar var, ancak rakamların çoğu şirketlerin kendi beyanı ve ölçüm koşulları farklı."
  - "Sohbetle alışveriş asistanları satışla ilişkilendiriliyor; ilişki nedensellik anlamına gelmez, uydurma bilgi riski de sürüyor."
level: Orta
topic: İş ve kariyer
terms: [gomme, vektor-veritabani, bilgisayarli-goru, cok-modlu, halusinasyon]
sector: e-ticaret
faq:
  - q: "Anlamsal arama klasik anahtar kelime aramasından nasıl farklıdır?"
    a: "Klasik arama sorgudaki kelimeleri ürün metniyle eşleştirir. Anlamsal arama sorgunun niyetini anlamaya çalışır; Google'ın Verkkokauppa örneğinde büyük dil modelleri belirsiz sorguları ve yazım hatalarını yorumlamak için kullanılıyor."
  - q: "Küçük bir mağaza için en çok etkisi olan başlangıç noktası nedir?"
    a: "Kaynaklardaki ortak ders, aramanın katalog verisinin kalitesine bağlı olduğudur. Trendyol Almanya örneğinde ürün başlıklarına marka ve model bilgisinin eklenmesi, reklam dönüşümünde fark yarattı; kendi sitenizde ise önce başarısız arama sorgularını inceleyin."
  - q: "Amazon Rufus gibi asistanların satışa etkisi kanıtlandı mı?"
    a: "Amazon, Rufus'u kullanan müşterilerin satın alma ihtimalinin yüzde 60 daha yüksek olduğunu söylüyor. Fortune, bunun bir ilişki olduğunu ve Rufus'un satın almaya yol açtığını göstermediğini belirtiyor."
sources:
  - title: "Baymard Institute: Ecommerce Search Query Types, 2026 Search UX Benchmark"
    url: "https://baymard.com/blog/ecommerce-search-query-types"
  - title: "Google Cloud: Verkkokauppa.com müşteri hikayesi"
    url: "https://cloud.google.com/customers/verkkokauppa"
  - title: "Google Business: Trendyol, Gemini ve Vision AI ile dönüşümleri artırdı"
    url: "https://business.google.com/tr/think/ai-excellence/trendyol-gemini-ve-vision-ai-ile-donusumleri-artirdi/"
  - title: "Webrazzi: Hepsiburada mobil uygulamasıyla platformdaki 10 milyon ürün görselle aranabilir hale geldi"
    url: "https://webrazzi.com/2017/07/20/hepsiburada-mobil-cekbul/"
  - title: "Webrazzi: Yapay zeka destekli görsel arama ile e-ticarette ürün keşfini kolaylaştıran platform Youzu.ai"
    url: "https://webrazzi.com/2026/09/08/yapay-zeka-destekli-gorsel-arama-ile-e-ticarette-urun-kesfini-kolaylastiran-platform-youzu-ai/"
  - title: "TechCrunch: Amazon's Rufus shopping assistant (1 Şubat 2024)"
    url: "https://techcrunch.com/?p=2660135"
  - title: "Fortune: Amazon says its AI shopping assistant Rufus is on pace to pull in an extra 10 billion dollars in sales"
    url: "https://fortune.com/2025/11/02/amazon-rufus-ai-shopping-assistant-chatbot-10-billion-sales-monetization/"
  - title: "Webtekno: Trendyol LLM ve AI Agent platformu tanıtıldı"
    url: "https://www.webtekno.com/trendyol-llm-ai-agent-platformu-tanitildi-h212671.html"
---

Bir e-ticaret sitesinde arama kutusu, ziyaretçinin ne istediğini en açık biçimde söylediği yerdir. Aramanın ürünü bulamadığı her durumda ise satış kaybı ve hayal kırıklığı başlar. Yapay zeka bu alanda üç yönden kullanılıyor: sorgunun anlamını çözen anlamsal arama, fotoğrafla ürün bulan görsel arama ve sohbet ederek öneri veren alışveriş asistanları. Bu rehber, her birinin ne yaptığını, açıklanmış sonuçları ve bu sonuçların nerede dikkatle okunması gerektiğini anlatıyor. Genel çerçeve için [e-ticarette yapay zeka kullanım alanları](/rehber/e-ticarette-yapay-zeka-kullanim-alanlari/) rehberine de bakabilirsiniz.

## Sorun nerede: arama neden başarısız oluyor

[Baymard Institute'un 2026 arama kullanılabilirliği ölçümüne](https://baymard.com/blog/ecommerce-search-query-types) göre incelenen sitelerin yüzde 56'sı kullanıcıların arama ihtiyacını yeterince karşılamıyor. Mobil sitelerin yüzde 58'i, uygulamaların yüzde 64'ü ve masaüstü sitelerin yüzde 46'sı "vasat ya da daha kötü" arama deneyimi sunuyor.

Başarısızlık sorgu türüne göre de değişiyor. Baymard'ın verilerinde sorun görülen site oranları şöyle:

- Ürün dışı sorgular (örneğin iade politikası): yüzde 66
- Kısaltma ve simge içeren sorgular: yüzde 54
- Uyumluluk sorguları: yüzde 44
- Kullanım amacına dayalı sorgular: yüzde 43
- Özellik sorguları: yüzde 39
- Ürün türü sorguları: yüzde 20

Bu tablo, yapay zekanın en çok işe yarayabileceği yeri gösteriyor: kullanıcı ürünün adını değil ihtiyacını yazdığında klasik, kelime eşleştirmeye dayalı arama zorlanıyor. Kendi sitenizde de arama kaydınızdaki sonuçsuz ve düşük tıklamalı sorguları bu türlere göre ayırarak başlamak mantıklı olur.

## Anlamsal arama ne yapar

Anlamsal arama, sorgu ile ürün bilgisini kelime kelime değil anlam düzeyinde karşılaştırır. Bunun teknik tabanı, metin ve görselleri sayı dizilerine çeviren gömme (embedding) yöntemi ile bu dizileri hızla karşılaştıran vektör veritabanlarıdır. Büyük dil modelleri ise sorgunun niyetini yorumlamak için araya girebilir.

Açıklanmış bir örnek Finlandiya'nın en popüler çevrimiçi mağazası olarak anılan Verkkokauppa.com. [Google Cloud'un müşteri sayfasına](https://cloud.google.com/customers/verkkokauppa) göre şirket, yaklaşık 50.000 ürünlük kataloğunda arama yapan kullanıcıların zorlandığı eski aramayı Vertex AI Search for commerce ile değiştirdi. Sistem belirsiz sorguları ve yazım hatalarını yorumluyor, tıklama ve sepete ekleme gibi anlık davranışları da sıralamaya katıyor. Sayfada bildirilen sonuçlar, ziyaretçi başına dönüşümde yüzde 8 ve sepete eklenen ürünlerde yüzde 4 artış. Sayfa ölçümün ne zaman ve hangi süreyle yapıldığını belirtmiyor; sonuç, satıcının kendi bildirimi.

Bu rakamlar büyük bir sıçramadan çok, ölçülebilir bir iyileşmeyi gösteriyor. Aramaya yapılan yatırımın geri dönüşünü hesaplarken beklentinizi buna göre kurmak daha sağlıklı.

## Arama başarısı katalog verisine bağlı

Aramanın kalitesi, aranan şeyin kayıtta doğru yazılmış olmasına bağlı. Bunu Trendyol'un Almanya operasyonundan bir örnek gösteriyor. [Google'ın yayımladığı vaka yazısına](https://business.google.com/tr/think/ai-excellence/trendyol-gemini-ve-vision-ai-ile-donusumleri-artirdi/) (3 Mayıs 2024) göre bazı spor ayakkabı ürünlerinin başlığında model adı yoktu, bu yüzden model adıyla arama yapanlara reklam gösterilemiyordu. Trendyol, Gemini ve Vision AI ile ürün fotoğraflarını analiz ederek başlıklara marka ve alt ürün bilgisini ekledi. Aynı bütçeyle dönüşüm oranında yüzde 84, satış hacminde yüzde 99 artış ve dönüşüm maliyetinde yüzde 44 düşüş bildirildi.

Burada iki sınırı akılda tutmak gerekiyor. Sonuçlar reklam kampanyaları için ölçülmüş; site içi aramanın tek başına etkisi değil. Sayfa da gerçek sonuçların reklamverene göre değişebileceğini belirtiyor. Yine de çıkarılacak ders net: arama motoru ne kadar akıllı olursa olsun, eksik başlık ve özellik alanları sonucu sınırlıyor. Ürün metinleri için [ürün açıklaması ve SEO rehberine](/rehber/yapay-zeka-ile-urun-aciklamasi-ve-seo/) bakabilirsiniz.

Trendyol'un yerli büyük dil modeli de aramada kullanılıyor. [Webtekno'nun aktardığına göre](https://www.webtekno.com/trendyol-llm-ai-agent-platformu-tanitildi-h212671.html) şirket modeli 19 Şubat 2026'da düzenlediği AI/ML Zirvesi'nde tanıttı. Kullanım alanları arasında satıcılar için çok dilli ürün açıklamaları, müşteri sorularının anlık çevirisi ve daha akıllı arama sonuçları sayılıyor. Günlük 60 milyondan fazla istek kapasitesi şirketin kendi beyanı; bağımsız bir doğrulaması yok.

## Görsel arama

Görsel arama, kullanıcının fotoğrafını çektiği ya da yüklediği ürüne benzer ürünleri bulur ve bilgisayarlı görü tekniklerine dayanır. Türkiye'de bunun erken bir örneği var: [Webrazzi'nin 20 Temmuz 2017 tarihli haberine](https://webrazzi.com/2017/07/20/hepsiburada-mobil-cekbul/) göre Hepsiburada iOS uygulamasına ÇekBul adlı özelliği ekledi. Özellik önce moda kategorisinde denendi, sonra tüm ürünlere yayıldı; platformdaki 10 milyon ürün görselle aranabilir hale geldi ve yanıt süresi 1-2 saniye olarak aktarıldı. Haberde kullanım ya da satış verisi yok.

Daha yeni bir örnek, Berlin merkezli Youzu.ai. [Webrazzi'ye göre](https://webrazzi.com/2026/09/08/yapay-zeka-destekli-gorsel-arama-ile-e-ticarette-urun-kesfini-kolaylastiran-platform-youzu-ai/) 2025'te kurulan şirket, fotoğraftan benzer ürün bulma ve boş oda fotoğrafına ürün yerleştirme araçlarını tek bir API ile sunuyor ve önce mobilya ile ev dekorasyonuna odaklanıyor. Avrupalı mobilya pazaryeri Vivre'nin Şubat 2026'dan itibaren oda analizi araçlarını kullandığı, şirketin ise sonrasında dönüşüm oranında yüzde 30, ortalama sepet tutarında yüzde 20 artış bildirdiği aktarılıyor. Bu rakamlar da şirket beyanı ve bağımsız ölçüm değil.

Görsel aramanın pratik sınırı, görselin ne kadar iyi etiketlendiği ve kataloğun ne kadar geniş olduğudur. Benzer ürün bulmak ile kullanıcının gerçekten aradığını bulmak aynı şey olmayabilir; bu yüzden sonuçlara filtre ve metinle düzeltme seçeneği eklemek iyi bir tasarım tercihi.

## Sohbet tabanlı alışveriş asistanları

Sohbet asistanları, kullanıcının "bu işe hangisi uygun" gibi serbest sorularına öneriyle yanıt verir. En çok bilinen örnek Amazon'un Rufus'u. [TechCrunch'a göre](https://techcrunch.com/?p=2660135) Rufus, 1 Şubat 2024'te ABD'deki bir müşteri grubuna beta olarak açıldı; ürün keşfi, karşılaştırma ve alışveriş tavsiyesi veriyor, Amazon'un ürün kataloğu, yorumlar, müşteri soru-cevapları ve web bilgileriyle eğitildi. Amazon, teknolojinin her zaman doğru yanıt vermeyebileceğini kabul etti.

Rakamlar sonradan geldi. [Fortune'un aktardığına göre](https://fortune.com/2025/11/02/amazon-rufus-ai-shopping-assistant-chatbot-10-billion-sales-monetization/) Amazon yöneticisi Andy Jassy, 2025'in üçüncü çeyrek görüşmesinde 250 milyon müşterinin Rufus'u kullandığını ve asistanın yıllık 10 milyar doların üzerinde ek satış getirmesinin beklendiğini söyledi. Bu bir öngörü; şirketin "sonraki etki" ölçümü, Rufus etkileşiminden sonra yedi gün içinde gelen alımları da sayıyor. Amazon ayrıca Rufus kullananların satın alma ihtimalinin yüzde 60 daha yüksek olduğunu belirtiyor; Fortune, bunun bir ilişkiyi gösterdiğini, nedensellik kanıtı olmadığını vurguluyor. Zaten satın almaya niyetli kişiler asistanı daha çok kullanıyor olabilir.

Bu asistanların en büyük riski yanlış ya da uydurma yanıt. Model bir ürüne olmayan bir özellik atfederse müşteri yanlış kararla alışveriş yapabilir; bu halüsinasyon riski, asistanın yalnızca güncel katalog verisine dayanarak yanıt vermesi ve kritik bilgilerde ürün sayfasına yönlendirmesiyle azaltılabilir. Müşteri hizmetleri tarafındaki benzer sorunlar için [müşteri hizmetleri rehberine](/rehber/e-ticarette-yapay-zeka-musteri-hizmetleri/), kullanıcı adına alışveriş yapan asistanlar için [ajanlı alışveriş rehberine](/rehber/ajanli-alisveris-yapay-zeka-asistanlari/) göz atabilirsiniz.

## Nasıl başlamalı

1. **Arama kaydınızı okuyun.** Sonuç vermeyen, çok tıklama sonrası dönüş yapılan ve ürün dışı soru içeren sorguları ayırın; Baymard'ın tablosundaki türler iyi bir sınıflama başlangıcı.
2. **Katalog verisini düzeltin.** Eksik başlık, özellik ve kategori alanlarını tamamlayın; Trendyol örneği, bunun yapay zekanın bile ötesinde bir temel olduğunu gösteriyor.
3. **Önce küçük bir kapsamda deneyin.** Bir kategoride ya da arama türünde A/B testi yapın; satıcı rakamlarını kendi sonucunuz gibi hedef almayın.
4. **Ölçümü baştan tanımlayın.** Sonuç seçme oranı, sepete ekleme ve dönüşümün yanında sonuçsuz arama oranını da izleyin.
5. **Kişisel veriyi hesaba katın.** Kullanıcı davranışını sıralamaya katan sistemlerde aydınlatma ve KVKK uyumunu kontrol edin; ayrıntı için [kişiselleştirme ve KVKK rehberine](/rehber/yapay-zeka-ile-kisisellestirme-ve-kvkk/) bakabilirsiniz.

Yapay zeka destekli arama, iyi hazırlanmış bir katalog ve düzenli ölçümle birlikte anlam kazanıyor. Satıcıların yayımladığı yüzdeler, kendi sitenizde aynı sonucu vereceğinin garantisi değil; küçük bir deneyle kendi etkinizi görmek en güvenilir yol.
