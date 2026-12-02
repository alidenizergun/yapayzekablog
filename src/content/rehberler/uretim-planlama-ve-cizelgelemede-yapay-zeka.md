---
title: "Üretim planlama ve çizelgelemede yapay zeka: talep tahmini, hat programı ve stok"
description: "Yapay zeka fabrikalarda talep tahmini, makine ve hat çizelgeleme ile stok yönetiminde nasıl kullanılıyor? Lenovo ve Global Lighthouse örnekleri, şirket raporu rakamları ve sınırlarıyla pratik rehber."
date: 2026-12-02
summary:
  - "Yapay zeka planlamada üç yerde öne çıkıyor: talep tahmini, hat ve makine çizelgeleme, stok ile sipariş yönetimi."
  - "Lenovo, Schneider Electric ve Unilever gibi örneklerde ölçülen kazançlar büyük görünüyor; ancak çoğu rakam şirketin kendi bildirimi ve başlangıç koşulları belirsiz."
  - "Akademik taramalar veri kalitesini, ERP ile entegrasyonu ve ani aksaklıkları (arıza, acil sipariş) ana engeller olarak gösteriyor; planlamacının yargısı devrede kalmalı."
level: Orta
topic: İş ve kariyer
terms: [makine-ogrenmesi, pekistirmeli-ogrenme, egitim-verisi]
sector: sanayi
faq:
  - q: "Yapay zeka üretim çizelgesini tek başına hazırlayabilir mi?"
    a: "Kaynaklardaki örneklerde sistem öneri üretiyor, planlamacı inceleyip güncelliyor. C3 AI vaka çalışmasında da planlamacılar önerileri iş hedeflerine göre gözden geçirip programı değiştirebiliyor. Arıza ve acil sipariş gibi olaylar programı geçersiz kılabildiği için insan denetimi sürüyor."
  - q: "Bu projelerde bildirilen kazançlara ne kadar güvenebilirim?"
    a: "Dikkatle yaklaşın. Lenovo'nun rakamları şirketin kendi anlatımı ve karşılaştırma dönemi belirtilmiyor. C3 AI vaka çalışmasındaki gelir artışı ise tahmin olarak veriliyor. Kendi fabrikanızda küçük bir pilotla ölçmek en sağlam yoldur."
  - q: "Talep tahmini için yapay zekaya geçmek yeterli mi?"
    a: "Hayır. Bain'in tüketici sağlığı şirketi örneğinde makine öğrenmesinin yanında veri temizliği ve yönetişim, planlamacıların gerekçe paylaştığı bir deneme süreci ve önemli ürünlerde insan yargısı da işin parçası oldu."
  - q: "Küçük bir fabrika nereden başlamalı?"
    a: "Tek hat ya da tek ürün grubuyla, mevcut yöntemin sonuçlarını ölçerek başlamak makul. C3 AI örneğinde de proje altı hatta, 12 haftada kuruldu; ancak bu, büyük bir üreticinin vaka çalışması olduğu için kendi ölçeğinize göre uyarlayın."
sources:
  - title: "Lenovo StoryHub: Accelerating manufacture and delivery of personalized PCs to global customers"
    url: "https://news.lenovo.com/manufacturing-lines-ai-powered-production-scheduling"
  - title: "WEF: New Global Lighthouse Sites Demonstrate How AI Is Rewiring Manufacturing and Supply Chains"
    url: "https://www.weforum.org/press/2026/06/new-global-lighthouse-sites-demonstrate-how-ai-is-rewiring-manufacturing-and-supply-chains/"
  - title: "McKinsey: The continuing evolution of the Global Lighthouse Network"
    url: "https://www.mckinsey.com/capabilities/operations/our-insights/the-continuing-evolution-of-the-global-lighthouse-network"
  - title: "C3 AI: Production Schedule Optimization vaka çalışması"
    url: "https://c3.ai/wp-content/uploads/2025/08/25_0702_C3AI_CaseStudy_Mftg_PSO.pdf"
  - title: "Bain & Company: A New Demand Forecasting Approach Signals a Bottom-Line Boost"
    url: "https://www.bain.com/es-co/client-results/a-new-demand-forecasting-approach-signals-a-bottom-line-boost/"
  - title: "De Giovanni ve ark.: Advanced Planning Systems in Production Planning Control (Applied Sciences, 2025)"
    url: "https://flore.unifi.it/retrieve/3a5065eb-537a-4684-82b1-1078c705ab42/applsci-15-07589-1.pdf"
  - title: "Basavaraju ve Valilai: Developing a demand planning strategy for joint forecasting (Discover Applied Sciences, 2025)"
    url: "https://link.springer.com/article/10.1007/s42452-025-06740-9"
---

Üretim planlama, hangi ürünün ne kadar, hangi hatta ve hangi sırayla üretileceğine karar verme işidir. Talep değişir, malzeme geç gelir, makine bozulur; plan bir sabah geçersiz kalabilir. Yapay zeka bu alanda üç yerde deneniyor: talebi tahmin etmede, hat ve makine çizelgelemede, stok ile sipariş yönetiminde. Bu rehber, kaynaklı fabrika örneklerini, bildirilen sonuçları ve bu sonuçların neden temkinle okunması gerektiğini anlatıyor. Genel çerçeve için [üretimde yapay zeka](/rehber/uretimde-yapay-zeka/) rehberine de bakabilirsiniz.

## Talep tahmini: planın ilk girdisi

Talep tahmini, planın geri kalanını belirler. Makine öğrenmesi burada geçmiş sipariş verisinden örüntü çıkarır ve her ürün için uygun tahmin modelini seçmeye yardım eder.

[Bain & Company'nin anlattığı örnekte](https://www.bain.com/es-co/client-results/a-new-demand-forecasting-approach-signals-a-bottom-line-boost/) büyük bir tüketici sağlığı şirketinin tahmin doğruluğu pandemi döneminde düşmüştü. Tedarik kısıtları yüzünden mağazalar şişirilmiş siparişler veriyor, planlamacılar da sevkiyat geçmişini elle düzeltiyordu. Şirket yaklaşık 5.000 ürün-müşteri serisini beş ay ileriye tahmin ediyordu ve her seri için algoritmayı analistler elle seçiyordu. Çözümde makine öğrenmesi, girdi verisini işaretlemek ve düzeltmek, ürünleri talep örüntüsüne göre sınıflandırmak ve her seriye uygun modeli seçmek için kullanıldı.

Bain'e göre tahmin doğruluğu yaklaşık 8 puan arttı. Algoritma tümüne yayıldığında işletme sermayesinde yüzde 22 azalma ve yüzde 2 ek kapasite bekleniyor; bu iki rakam tahmin, gerçekleşmiş sonuç değil. Müşteri şirketin adı verilmiyor. Dikkat çeken nokta yöntem: önemli ürünlerde insan yargısı korundu, diğerlerinde otomasyon artırıldı ve planlamacıların güveni oluştukça algoritma kademeli olarak yaygınlaştırıldı.

Akademik tarafta da temkin var. Çok uluslu bir güzellik ve lüks tüketim ürünleri üreticisinde ortak tahmin çalışmasını inceleyen [bir makale](https://link.springer.com/article/10.1007/s42452-025-06740-9), tahmin doğruluğunda ölçülmüş bir iyileşme bildirmiyor. Yazarlar istatistiksel modellerin jeopolitik olaylar ya da hammadde fiyatı dalgalanmaları gibi olağandışı etkileri yakalayamayabileceğini belirtiyor. Yani tahmin modeli kimseyi dış şoklardan korumuyor.

## Hat ve makine çizelgeleme

Çizelgeleme, tahmin edilen talebi hat, makine ve vardiya düzenine çevirir. Bu problem kombinatoriktir: iş ve makine sayısı arttıkça olası sıralama sayısı hızla büyür. [Applied Sciences'ta 2025'te yayımlanan bir sistematik tarama](https://flore.unifi.it/retrieve/3a5065eb-537a-4684-82b1-1078c705ab42/applsci-15-07589-1.pdf), makine öğrenmesi, pekiştirmeli öğrenme ve genetik algoritma gibi yöntemlerin sonlu kapasiteli çizelgelemede gelişmiş planlama sistemlerini destekleyebildiğini aktarıyor. Aynı tarama, bu yöntemlerin ölçülmüş performans kazancını raporlamıyor ve gerçek sanayi uygulamalarıyla doğrulanmadığını kabul ediyor. Pekiştirmeli öğrenme gibi derin yöntemler büyük veri ve yüksek hesaplama gücü istiyor, gerçek hayatta sınırlı biçimde uygulanıyor.

Sahadan en ayrıntılı örnek Lenovo'dan. Şirket, [2023'te yayımladığı anlatıda](https://news.lenovo.com/manufacturing-lines-ai-powered-production-scheduling) ticari hiçbir çizelgeleme ürününün ihtiyaçlarını karşılamadığını görünce kendi Advanced Production Scheduling (APS) çözümünü geliştirdiğini söylüyor. Sistem yapay zeka ve makine öğrenmesi kullanıyor; sıralı planlama algoritmaları derin pekiştirmeli öğrenmeye dayanıyor ve her programdan öğreniyor. Geliştirme yaklaşık altı ay sürdü, ekip 10 iç uzmandan oluştu ve çözüm Lenovo'nun 20'den fazla tesisinde kullanılıyor. Şirketin bildirdiği sonuçlar şöyle:

- Üretim hattı kapasitesinde yüzde 24 artış, üretim hacminde yüzde 19 artış.
- Zamanında teslimatta 3,5 kat artış.
- Üretim programı hazırlama süresinin iki saatten iki dakikaya inmesi.
- Sürecin yüzde 75'ten fazlasının otomatikleşmesi; planlamacılar arasında yaklaşık yüzde 95 benimsenme.

Bu bir şirketin kendi tanıtım yazısı. Karşılaştırma dönemi ve ölçüm yöntemi belirtilmiyor, rakamlar bağımsız doğrulanmış değil. Yine de dikkat çekici bir ayrıntı var: şirket planlamacılar arasında yaklaşık yüzde 95 benimsenme bildiriyor; yani araç yalnızca kurulmakla kalmamış, kullanılmış.

Tedarikçi tarafında [C3 AI'nin yayımladığı bir vaka çalışması](https://c3.ai/wp-content/uploads/2025/08/25_0702_C3AI_CaseStudy_Mftg_PSO.pdf) var; adı verilmeyen, 30'dan fazla ülkede faaliyet gösteren büyük bir sözleşmeli üretici, ilk giren ilk çıkar (FIFO) kuralları ve elle düzeltmelerle çizelge yapıyordu. Bu yöntem malzeme eksikliğine ve değişen kapasiteye uyum sağlayamıyordu. 12 haftada, altı üretim hattında, 10 kurumsal veri kaynağından 300.000'den fazla kayıt birleştirilerek çizelge optimizasyonu kuruldu; motor her çalışmada en fazla 130.000 üretim sırasını değerlendiriyor ve planlamacı önerileri inceleyip güncelleyebiliyor. Doküman, altı hat için yıllık gelirde yüzde 2,8 artışı tahmin olarak veriyor; bunlar gerçekleşmiş rakam değil, üstelik kaynak satıcının kendisi.

## Stok ve sipariş: Global Lighthouse örnekleri

Dünya Ekonomik Forumu (WEF), ileri üretim teknolojilerini ölçekte uygulayan fabrikaları Global Lighthouse Network adıyla tanıyor. [22 Haziran 2026 tarihli duyuruya](https://www.weforum.org/press/2026/06/new-global-lighthouse-sites-demonstrate-how-ai-is-rewiring-manufacturing-and-supply-chains/) göre ağdaki toplam saha sayısı 238'e ulaştı. Aynı duyuruda planlama, stok ve lojistikle ilgili şu sonuçlar bildiriliyor:

- **Schneider Electric (El Paso, ABD):** Zamanında teslimat yüzde 61'den yüzde 97'ye çıktı, teslim süreleri yüzde 35'e kadar kısaldı ve 43 milyon dolarlık bekleyen sipariş eritildi.
- **Unilever (Haridwar, Hindistan):** Yapay zeka destekli planlama ve tedarikle yanıt süreleri yüzde 72, değişim (changeover) süreleri yüzde 40 kısaldı; asgari sipariş miktarları yüzde 40 düştü ve hizmet seviyesi yüzde 99'a ulaştı.
- **Hitachi Vantara Manufacturing (Norman, ABD):** Stok yüzde 50, siparişten sevkiyata geçen süre yüzde 77 azaldı.
- **RRS Qingdao Akıllı Lojistik Parkı (Çin):** Stok devir hızı yüzde 40 arttı, taşıma maliyeti yüzde 23 düştü.

Bu rakamları WEF ağına seçilmiş sahaların kendi bildirimleri olarak okumak gerekir; her biri farklı bir başlangıç noktasından ve farklı bir proje paketinden geliyor. [McKinsey'nin Temmuz 2026 tarihli değerlendirmesi](https://www.mckinsey.com/capabilities/operations/our-insights/the-continuing-evolution-of-the-global-lighthouse-network) bu yeni grubun ortak temalarından birini yapay zekanın pilotlardan çekirdek operasyonlara taşınması olarak özetliyor. Planlama, tek başına bir yapay zeka modeli olmaktan çok bu bütünün parçası olarak öne çıkıyor.

## Sınırlar ve riskler

- **Veri kalitesi:** Akademik tarama, sinir ağı performansının veri kalitesine çok bağlı olduğunu vurguluyor. Bain örneğinde de önce girdi verisi temizlendi.
- **Entegrasyon:** Aynı tarama, geleneksel ERP araçlarının sonlu kapasite karmaşıklığını sıklıkla hafife aldığını, yapay zeka destekli gelişmiş planlamayı hayata geçirmenin hâlâ sektörün sorunu olduğunu belirtiyor. C3 AI örneğinde de 10 farklı veri kaynağını birleştirmek işin merkezindeydi.
- **Ani olaylar:** Makine arızası ve acil sipariş programı geçersiz kılabiliyor. Bu yüzden gerçek zamanlı uyum ayrı bir araştırma konusu.
- **Doğrulanmamış rakamlar:** Elinizdeki rakamların çoğu tedarikçi veya şirket anlatısından geliyor. Kendi tesisinizde aynı sonuçları beklemeyin.
- **Bakım ilişkisi:** Çizelge, makinenin çalışır durumda olmasına bağlı. [Kestirimci bakım](/rehber/kestirimci-bakim-nedir/) ile birlikte düşünmek mantıklı.

## Nasıl başlanır

1. **Tek bir sorun seçin.** Örneğin geç teslimat, fazla stok ya da uzun çizelge hazırlama süresi gibi.
2. **Bugünkü durumu ölçün.** Yapay zeka denemesinden önce zamanında teslimat, stok devir hızı ve çizelge hazırlama süresini kaydedin; Lenovo örneğinde bile karşılaştırma tabanının belirsizliği rakamları zayıflatıyor.
3. **Veriyi hazırlayın.** Sipariş, malzeme ve makine verilerinin tek yerde, aynı tanımlarla durduğundan emin olun. Modelin öğreneceği geçmiş kayıtların temiz ve tutarlı olması sonucu doğrudan etkiler.
4. **Planlamacıyı sürece alın.** Bain örneğinde planlamacılar gerekçelerini paylaştı ve güven kademeli oluştu.
5. **Küçük başlayıp ölçeği sonra düşünün.** Tek hat ya da tek ürün grubuyla pilot yapın; sonuçlar tutarsa yayın.

Türkiye'deki destekler için [Türkiye'de sanayide yapay zeka](/rehber/turkiyede-sanayide-yapay-zeka/), küçük işletmeler için [KOBİ sanayiciler için yapay zeka](/rehber/kobi-sanayiciler-icin-yapay-zeka/) rehberine bakabilirsiniz.
