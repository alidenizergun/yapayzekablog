---
title: "E-ticarette depo ve son kilometre lojistiğinde yapay zeka: robotlar, stok yerleşimi ve rota optimizasyonu"
description: "Depo robotlarından stok yerleşimine, rota optimizasyonundan teslimat süresi tahminine: Amazon, Hepsiburada, Trendyol ve UPS örnekleriyle e-ticaret lojistiğinde yapay zekanın ne yaptığını ve sınırlarını anlatan rehber."
date: 2026-12-02
summary:
  - "Amazon, bir milyonuncu robotunu 2025'te devreye aldı ve robot trafiğini yöneten DeepFleet modelinin seyahat sürelerini yüzde 10 azaltmasını bekliyor."
  - "Stok yerleşimi yapay zekanın en az görünen ama en etkili alanlarından: ürünü müşteriye yakın depoda tutmak teslimat hızını belirliyor."
  - "Hepsiburada günlük yol mesafesinde yüzde 8 azalma bildirdi; rota ve süre tahmini sonuçları şirket beyanıdır, küçük işletmeler için yazılım ve veri kalitesi belirleyicidir."
level: Orta
topic: İş ve kariyer
terms: [makine-ogrenmesi, uretken-yapay-zeka, yapay-zeka-ajani]
sector: e-ticaret
faq:
  - q: "Depo robotları insanların yerini mi alıyor?"
    a: "CNBC'nin 2023 tarihli haberine göre Amazon siparişlerinin yüzde 75'i kısmen robotik sistemlerle işleniyor; bu, robotların süreçte geniş rol aldığını gösteriyor. Kaynaklar işgücü etkisini ölçmüyor; bunu kendi operasyonunuz için ayrıca değerlendirmeniz gerekir."
  - q: "Küçük bir e-ticaret işletmesi rota optimizasyonundan yararlanabilir mi?"
    a: "Hepsiburada'nın örneği, rota planlamasının adres koordinatları, araç tipi ve öncelik gibi verilere dayandığını gösteriyor. Küçük işletmeler için asıl koşul düzgün adres verisi ve ölçülebilir bir pilot; hazır yazılım alırken sonuçları kendi rotalarınızla deneyin."
  - q: "Yapay zeka teslimat süresini doğru tahmin edebilir mi?"
    a: "UPS, rotaları gün içinde yeniden hesaplayan yeni nesil ORION sisteminin teslimat süresi tahminlerini iyileştirmesini hedefliyor. Hepsiburada ise müşterilere teslimat bilgisini üç saate kadar önceden verebildiğini belirtiyor. Bunlar şirket beyanı; trafik ve hava gibi değişkenler tahmini her zaman etkiler."
sources:
  - title: "The Robot Report: Amazon launches new AI foundation model, deploys 1 millionth robot"
    url: "https://www.therobotreport.com/amazon-launches-new-ai-foundation-model-deploys-1-millionth-robot/"
  - title: "Amazon Science: The evolution of Amazon's inventory planning system"
    url: "https://www.amazon.science/latest-news/the-evolution-of-amazons-inventory-planning-system"
  - title: "CNBC: Amazon is focusing on using AI to get stuff delivered to you faster"
    url: "https://www.cnbc.com/2023/05/15/amazon-is-focusing-on-using-ai-to-get-stuff-delivered-to-you-faster.html"
  - title: "UPS: UPS to enhance ORION with continuous delivery route optimization"
    url: "https://about.ups.com/gb/en/newsroom/press-releases/innovation-driven/ups-to-enhance-orion-with-continuous-delivery-route-optimization.html"
  - title: "Webrazzi: Hepsiburada'dan devrim yaratan yapay zeka entegrasyonları"
    url: "https://webrazzi.com/2023/09/26/hepsiburadadan-devrim-yaratan-yapay-zeka-entegrasyonlari/"
  - title: "ShiftDelete.Net: HepsiJet'in çok araçlı rota optimizasyonu buluşu"
    url: "https://shiftdelete.net/hepsijet-teslimat-hizi?amp=1"
  - title: "Webtekno: Trendyol LLM ve AI Agent platformu tanıtıldı"
    url: "https://www.webtekno.com/trendyol-llm-ai-agent-platformu-tanitildi-h212671.html"
---

E-ticarette müşteri sipariş verdiği anda lojistik iş başlar: ürün depoda bulunur, paketlenir, araca yüklenir ve doğru adrese ulaştırılır. Bu zincirin her halkasında yapay zeka kullanılıyor, ancak etkisi her yerde aynı değil. Bu rehber depo robotlarını, stok yerleşimini, rota optimizasyonunu ve teslimat süresi tahminini, açıklanmış şirket örnekleriyle ve rakamların sınırlarıyla anlatıyor. Daha geniş bir bakış için [tedarik zinciri ve lojistikte yapay zeka](/rehber/tedarik-zinciri-ve-lojistikte-yapay-zeka/) rehberine de göz atabilirsiniz.

## Depo robotları ve robot trafiği

Depo robotlarında en büyük açıklanmış örnek Amazon. [The Robot Report'a göre](https://www.therobotreport.com/amazon-launches-new-ai-foundation-model-deploys-1-millionth-robot/) şirket 30 Haziran 2025'te bir milyonuncu robotunu devreye aldığını duyurdu; robot Japonya'daki bir sipariş karşılama merkezine gitti ve Amazon'un ağı 300'den fazla tesise yayılıyor. Aynı duyuruda DeepFleet adlı üretken yapay zeka tabanlı bir temel model tanıtıldı. Model, sipariş karşılama ağındaki robotların hareketlerini koordine ediyor ve robot seyahat sürelerini yüzde 10 azaltması bekleniyor. Haber ayrıca Proteus'u, Amazon'un ilk tam otonom mobil robotu olarak anıyor.

Burada iki ayrım önemli. Birincisi, "yüzde 10" bir beklenti; ölçülmüş bir sonuç değil. İkincisi, robotlar tek bir işi değil, çok sayıda robotun birbirine çarpmadan ve beklemeden çalışmasını gerektiriyor; yapay zekanın katkısı bu koordinasyonda. [CNBC'nin 2023 tarihli haberine](https://www.cnbc.com/2023/05/15/amazon-is-focusing-on-using-ai-to-get-stuff-delivered-to-you-faster.html) göre Amazon siparişlerinin yüzde 75'i kısmen robotik sistemlerle işleniyor.

Bu ölçek, çoğu e-ticaret işletmesi için geçerli değil. Küçük ve orta ölçekli satıcılar için depo otomasyonu genellikle robot almak anlamına gelmez; barkod okuma, toplama sırası planlama ve stok sayımı gibi yazılım katmanında başlar. Satıcı tarafındaki genel pratikler için [pazaryeri satıcıları için yapay zeka](/rehber/pazaryeri-saticilari-icin-yapay-zeka/) rehberine bakabilirsiniz.

## Stok yerleşimi: ürün nerede bekliyor

Teslimat hızının büyük bölümü, siparişten önce verilen bir kararla belirleniyor: hangi ürün hangi depoda bulunacak. [Amazon Science'ın 1 Ekim 2021 tarihli yazısına](https://www.amazon.science/latest-news/the-evolution-of-amazons-inventory-planning-system) göre şirketin Supply Chain Optimization Technologies ekibi, talep tahmin modelleri, tedarikçilerden alım seviyesini belirleyen sistemler ve ürünü yüzlerce tesis arasında konumlandıran yerleşim sistemlerinden oluşan bir yapı kurdu. 2016'da, herhangi bir merkezin herhangi bir müşteriye iki günlük teslimat vaadiyle gönderebildiği ulusal ağdan, ürünün müşteriye yakın tutulduğu bölgesel bir ağa geçilmesine karar verildi. Sistem 2020'de devreye girdi.

Yazıdaki ana modelin tanımı da öğretici: çok ürünlü, çok depolu ve kapasite sınırlı bir model; farklı teslimat hızlarına göre stoğu ağ genelinde neredeyse gerçek zamanlı optimize ediyor. Amazon, talebin en gelişmiş makine öğrenmesi modelleriyle bile tam öngörülemeyeceğini ve tedarikçi bekleme sürelerinin belirsizlik yarattığını açıkça yazıyor. Yazıda maliyet veya hız kazancı için somut rakam yok; yalnızca ürünlerin müşteriye daha yakın konumlandırılmasında "büyük ve istatistiksel olarak anlamlı" bir etki görüldüğü belirtiliyor.

CNBC haberi de bu yönü destekliyor: ABD siparişlerinin yüzde 74'ü müşterinin bulunduğu bölgedeki merkezlerden karşılanıyor. Talep tahmini ve stok planlaması için [fiyatlama ve talep tahmini rehberine](/rehber/e-ticarette-fiyatlama-ve-talep-tahmini/) bakabilirsiniz.

## Rota optimizasyonu: Türkiye'den örnekler

Son kilometre, yani deponun ya da dağıtım merkezinin müşteriye ulaştığı bölüm, maliyetin yoğunlaştığı yer. Türkiye'den en ayrıntılı örnek Hepsiburada'nın kuryeleri. [Webrazzi'nin 26 Eylül 2023 tarihli haberine](https://webrazzi.com/2023/09/26/hepsiburadadan-devrim-yaratan-yapay-zeka-entegrasyonlari/) göre şirket, TÜRKPATENT tarafından onaylanan yapay zeka tabanlı çok araçlı rota optimizasyonuyla günlük yol mesafesini yüzde 8 azalttı. Şirket, bunun yakıt tasarrufu sağladığını ve yıllık yaklaşık 30.000 ağaca denk bir karbondioksit azaltımı sağladığını tahmin ediyor. Kuryeler günde daha fazla teslimat yapabiliyor.

[ShiftDelete.Net'in 16 Ağustos 2022 tarihli haberi](https://shiftdelete.net/hepsijet-teslimat-hizi?amp=1), aynı çalışmanın teknik yönünü anlatıyor. HepsiJet mühendislerinin geliştirdiği yöntem, karınca kolonisinin davranışından esinleniyor. Sistem, alım ve teslim noktaları arasında bir mesafe matrisi oluşturuyor, gönderileri önceliğine göre sıralıyor, araç türüne göre grupluyor ve enlem-boylam bilgisi olmayan adresleri dışarıda bırakıyor. Rotalar mobil ve web uygulamasında görülebiliyor ve yetkili kişi elle onaylayabiliyor. Haberde sayısal bir kazanç verilmemiş.

Bu örnekten çıkan pratik ders: rota optimizasyonu algoritmadan önce veriye dayanıyor. Koordinatsız adres, planın dışında kalıyor; yani adres kalitesi verimliliği doğrudan belirliyor.

Uluslararası örnek olarak UPS'in ORION sistemi öne çıkıyor. [UPS'in duyurusuna](https://about.ups.com/gb/en/newsroom/press-releases/innovation-driven/ups-to-enhance-orion-with-continuous-delivery-route-optimization.html) göre sistem 2012'de devreye alındı, ABD, Kanada ve Avrupa'da 66.000'den fazla rotayı kapsıyor ve şirket, kullanıma girişinden bu yana yılda yaklaşık 100 milyon mil ile 10 milyon galon yakıt tasarrufu sağladığını belirtiyor. Birçok sürücü günde yaklaşık 135 durak yapıyor. UPS e-ticaret operatörü değil, ancak e-ticaret gönderilerinin önemli bir bölümünü taşıyor.

## Teslimat süresi tahmini

Müşteri için en görünür yapay zeka çıktısı, "ne zaman gelir" sorusunun cevabı. UPS'in duyurduğu Dynamic Optimisation, ORION'un üçüncü nesli: trafik, toplama taahhütleri ve teslimat siparişleri değiştikçe rotaları gün boyunca yeniden hesaplıyor, sürücülerin yol tarifini anlık güncelliyor ve teslimat süresi tahminlerini iyileştirmeyi amaçlıyor. UPS, sistemin 12 ay içinde kademeli devreye alınacağını yazıyor; başlangıç tarihi verilmemiş.

Türkiye'de Hepsiburada, rota optimizasyonunun müşterilere teslimat bilgisini üç saate kadar önceden verebilmeyi mümkün kıldığını söylüyor. Süre tahmininin hem rota hem de stok yerleşimiyle bağlantılı olduğunu burada görüyoruz: ürün yakın depodaysa söz verilen süre kısalır ve güvenilirliği artar. Yine de bu tahminler şirket beyanı; gerçek doğruluk oranları paylaşılmıyor. Trendyol'un 19 Şubat 2026 tarihli AI/ML Zirvesi'nde [Webtekno'nun aktardığına göre](https://www.webtekno.com/trendyol-llm-ai-agent-platformu-tanitildi-h212671.html) şirket, yapay zeka ajanlarının lojistik dahil birçok alanda çalıştığını ve lojistik verimliliğinin yüzde 20 arttığını söyledi. Verimliliğin nasıl ölçüldüğü haberde açıklanmıyor.

## Sınırlar ve riskler

- **Veri kalitesi:** Adres, ürün ölçüsü ve stok kaydı eksikse hiçbir model iyi sonuç vermez.
- **Belirsizlik:** Amazon bile talebin tam öngörülemeyeceğini kabul ediyor; hava, trafik ve kampanya dönemleri tahmini bozar.
- **Beklenti ile sonuç farkı:** DeepFleet'in yüzde 10'u bir beklenti, Hepsiburada ve Trendyol rakamları şirketlerin kendi ifadeleri. Kendi operasyonunuzdaki etkiyi pilotla ölçün.
- **Yeniden düzenleme maliyeti:** Rota ve yerleşim sistemleri süreç ve insan alışkanlığını değiştirir; çalışanların onay ve itiraz yolu olmalı. Hepsiburada örneğinde rotaların elle onaylanabilmesi bu yüzden değerli.
- **Ölçek farkı:** Amazon'un milyon robotluk ağı, küçük bir satıcının ihtiyacını temsil etmiyor.

## Nasıl başlamalı

1. **Mevcut veriyi temizleyin.** Adresleri, koordinatları, ürün boyutlarını ve stok kayıtlarını kontrol edin.
2. **Önce bir darboğazı seçin.** Toplama süresi, rota uzunluğu ya da gecikme oranı gibi tek bir ölçüt belirleyin.
3. **Küçük bir pilot yapın.** Bir depo, bir bölge ya da birkaç araçla başlayıp mevcut yöntemle karşılaştırın.
4. **İnsan onayını koruyun.** Rotaları ve stok önerilerini yetkili bir kişinin düzeltebileceği biçimde kurun.
5. **Teslimat sözünü gerçekçi verin.** Tahmin ile gerçekleşen süreyi karşılaştırıp sapmayı izleyin; sözü tutma oranı, hızdan daha önemli olabilir.

Lojistikte yapay zeka çoğunlukla ürünü müşteriye yakın tutmak, rotayı kısaltmak ve süreyi daha doğru söylemek gibi sade işleri iyi yapmakla ilgili. Abartılı rakamlar yerine kendi verinizle ölçülmüş küçük kazanımlar, uzun vadede daha sağlam bir temel oluşturur.
