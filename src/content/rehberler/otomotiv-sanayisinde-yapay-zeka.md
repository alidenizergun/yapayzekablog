---
title: "Otomotiv sanayisinde yapay zeka: kalite kontrol, robotik ve tedarik zinciri, Türkiye örnekleriyle"
description: "Otomotiv fabrikalarında yapay zeka kalite kontrolde, robotik hatlarda ve tedarik zincirinde nasıl kullanılıyor? Ford Otosan örnekleri, Audi'nin kaynak kontrolü ve kaynaklardaki ölçülmüş sonuçlar ile sınırlar."
date: 2026-12-02
summary:
  - "Türkiye'de kamuya açık ayrıntısıyla en iyi belgelenen örnek Ford Otosan: Gölcük ve Yeniköy fabrikaları WEF'in Global Lighthouse Network'ünde yer alıyor."
  - "Kalite kontrolde yapay zeka kamera görüntülerinden hata arıyor; ancak Audi gibi örneklerde doğruluk ya da hata oranı bilgisi verilmiyor."
  - "Tedarikçi risk izleme araçları yaygın biçimde tanıtılıyor, fakat incelenen kaynaklarda ölçülmüş sonuç yok; rakamları şirket bildirimi olarak okuyun."
level: Orta
topic: İş ve kariyer
terms: [bilgisayarli-goru, makine-ogrenmesi, yapay-zeka-ajani, uretken-yapay-zeka]
sector: sanayi
faq:
  - q: "Türkiye'de hangi otomotiv fabrikası yapay zeka uygulamalarıyla öne çıkıyor?"
    a: "Kaynaklarda en çok Ford Otosan'ın Gölcük ve Yeniköy fabrikaları geçiyor. Koç Holding'in Davos'ta yaptığı duyuruya göre Yeniköy, WEF'in Global Lighthouse Network'üne alındı ve Ford Otosan ağdaki tek Türk otomotiv üreticisi."
  - q: "Yapay zeka kalite kontrolde insanın yerini alıyor mu?"
    a: "İncelenen örneklerde alıyor denemez. Audi'nin kaynak sıçrama kontrolünde model sıçramaları işaretliyor, operatörler gideriyor; robotların bu işi devralması ise sonraki bir plan olarak anlatılıyor."
  - q: "Fabrika yapay zeka projelerinin hepsi işe yarıyor mu?"
    a: "Hayır. Ford Otosan Gölcük'ün 2020 tarihli anlatısına göre incelenen 58 kullanım senaryosundan 16'sı ölçeklendi, 29'u pilot ya da ölçekleme aşamasındaydı, 13'ü rafa kaldırıldı."
  - q: "Tedarik zincirinde yapay zekanın somut kazancı kanıtlanmış mı?"
    a: "Kaynaklarda sınırlı. Capgemini'nin tedarikçi risk izleme yazısı ölçülmüş sonuç vermiyor; Koç Holding ise tedarik zinciri tahmin doğruluğunun yüzde 95'e çıktığını bildirdi. İkisi de şirketlerin kendi anlatımı."
sources:
  - title: "Dünya: Koç Holding CEO'su Çakıroğlu Davos'ta duyurdu, sanayide yapay zeka dönüşümü küresel tescil aldı"
    url: "https://www.dunya.com/sirketler/koc-holding-ceosu-cakiroglu-davosta-duyurdu-sanayide-yapay-zeka-donusumu-kuresel-tescil-aldi-haberi-812396"
  - title: "Ford: Kocaeli Yeniköy Plant of the Future (16 Mart 2026)"
    url: "https://www.fromtheroad.ford.com/eur/en/articles/2026/kocaeli-yenikoy-plant-of-the-future"
  - title: "Automotive Manufacturing Solutions: More views from the Lighthouse, Industry 4.0 instils culture change at Ford Otosan"
    url: "https://www.automotivemanufacturingsolutions.com/more-views-from-the-lighthouse-industry-40-instils-culture-change-at-ford-otosan/40398.article"
  - title: "Automotive Manufacturing Solutions: Ford Otosan in Kocaeli, Turkey demonstrates how automation is driving Ford Transit production"
    url: "https://www.automotivemanufacturingsolutions.com/digitalisation/ford-otosan-in-kocaeli-turkey-demonstrates-how-automation-is-driving-ford-transit-production/526826"
  - title: "Ekonomi Gazetesi: Ford Otosan Kocaeli fabrikalarında enerji yönetimini yapay zekayla dönüştürüyor"
    url: "https://www.ekonomigazetesi.com/sirket-haberleri/ford-otosan-kocaeli-fabrikalarinda-enerji-yonetimini-yapay-zekayla-donusturuyor-89288"
  - title: "ShiftDelete: Microsoft'tan Tofaş'a yapay zeka desteği"
    url: "https://shiftdelete.net/microsoft-tofas-yapay-zeka-destegi?amp=1"
  - title: "Siemens: Audi, yapay zeka ve Industrial Edge ile kalite güvencesi"
    url: "https://www.siemens.com/tr-tr/company/insights/audi-ai-industrial-edge-quality-assurance/"
  - title: "Capgemini: Building resilience with AI-powered supplier risk mitigation"
    url: "https://www.capgemini.com/us-en/insights/expert-perspectives/building-resilience-with-ai-powered-supplier-risk-mitigation"
---

Otomotiv, yapay zekanın fabrika içinde en çok denendiği sektörlerden biri: hat uzun, seri yüksek, parça sayısı çok ve hatanın bedeli büyük. Bu rehber üç alana bakıyor: kalite kontrol, robotik ve otomasyon, tedarik zinciri. Türkiye tarafında kamuya açık kaynaklarla doğrulanabilen örnekler ağırlıklı olarak Ford Otosan'dan geliyor; Tofaş için ise yapay zeka eğitimi ve proje çalışması düzeyinde bir kayıt var. Rakamların büyük kısmı şirketlerin kendi bildirimine dayanıyor ve bağımsız denetimden geçmiş değil.

## Kalite kontrol: kamera ve model

Otomotivde kalitenin görsel kısmı (boya yüzeyi, kaynak, montaj uyumu) en çok görüntü işlemeye uygun alan. [Görüntü işleme ile kalite kontrol](/rehber/goruntu-isleme-ile-kalite-kontrol/) rehberinde temel mantığı bulabilirsiniz; burada otomotivden iki örneğe bakalım.

Audi'nin kullanımı [Siemens'in anlattığı](https://www.siemens.com/tr-tr/company/insights/audi-ai-industrial-edge-quality-assurance/) kadarıyla şöyle: robotlar karoseriyi kaynaklar, kaynak bitince sekiz kamera gövdenin alt tarafını çeker, görüntüler Siemens Industrial Edge üzerinde çalışan bir yapay zeka modeline gider ve kaynak sıçramaları neredeyse gerçek zamanlı işaretlenir. Mavi ışıklar operatörlerin sıçramaları gidermesine yardım ediyor. Sayfada döngü süresi 60 saniye, gövde başına 2.000 kaynak ve günlük 1.000 araç üretimi geçiyor. Ancak tespit doğruluğu, yanlış alarm oranı ya da kalite kazancı verilmiyor ve sayfa bir Siemens tanıtım içeriği. Modelin bulutta eğitilip doğrudan atölye katına yerleştirildiği de belirtiliyor.

Ford Otosan'ın Kocaeli fabrikalarında ise [Mayıs 2024 tarihli bir tesis anlatısına](https://www.automotivemanufacturingsolutions.com/digitalisation/ford-otosan-in-kocaeli-turkey-demonstrates-how-automation-is-driving-ford-transit-production/526826) göre her bileşen QR koduyla izleniyor, boya yüzeyi kalitesini otomatik bir denetim sistemi kontrol ediyor ve hat sonu testleri büyük ölçüde otomatik. Aynı yazıda tesis yönetimi, o tarihte veriyi bakım ve üretim çizelgelemede kullandıklarını, yapay zekaya geçişi ise uzun vadeli hedef olarak gördüklerini söylüyor. [Ford'un Mart 2026 tarihli yazısında](https://www.fromtheroad.ford.com/eur/en/articles/2026/kocaeli-yenikoy-plant-of-the-future) ise Yeniköy'de küçük tutarsızlıkları hataya dönüşmeden yakalayan bir "Quality AI Agent" anılıyor. Bu ajan için ölçülmüş bir sonuç paylaşılmıyor.

## Robotik ve otomasyon

Otomotivde otomasyon yapay zekadan eskidir. [Aynı Mayıs 2024 yazısına](https://www.automotivemanufacturingsolutions.com/digitalisation/ford-otosan-in-kocaeli-turkey-demonstrates-how-automation-is-driving-ford-transit-production/526826) göre Kocaeli tesislerinde 1.200'den fazla robot var, gövde atölyesinin otomasyon oranı yüzde 98 (operatörün yüklediği raflar sayılırsa yüzde 82) ve malzeme akışında Ford Otosan'ın İstanbul Ar-Ge merkezinin tasarladığı AGV'ler çalışıyor. Robot ve fabrika konusunda daha geniş bir çerçeve için [fabrikalarda robotlar ve yapay zeka](/rehber/fabrikalarda-robotlar-ve-yapay-zeka/) rehberine bakabilirsiniz.

Gölcük fabrikasından [2020 tarihli bir anlatıda](https://www.automotivemanufacturingsolutions.com/more-views-from-the-lighthouse-industry-40-instils-culture-change-at-ford-otosan/40398.article) somut rakamlar var. Robot verisi ayrı bir modemle buluta gönderilip analiz edilerek performans raporu olarak sisteme dönüyor ve robotların mevcut sensörleri yeniden kullanılıyor. Robot arızaları toplam arızaların yüzde 49'unu oluşturuyordu; gerçek zamanlı analizle arıza oranı yıllık yüzde 8,7 azaldı. Aynı anlatıya göre toplam çıktı ek robot ya da iş gücü olmadan yüzde 6 arttı. Bu anlatının ilginç yanı başarısızlıkları da saklamaması: incelenen 58 kullanım senaryosundan 16'sı ölçeklendi, 29'u pilot ya da ölçekleme aşamasındaydı, 13'ü rafa kaldırıldı.

Yeniköy için Koç Holding CEO'sunun Davos'ta yaptığı duyuruya göre [fabrika WEF'in Global Lighthouse Network'üne alındı](https://www.dunya.com/sirketler/koc-holding-ceosu-cakiroglu-davosta-duyurdu-sanayide-yapay-zeka-donusumu-kuresel-tescil-aldi-haberi-812396); Ford Otosan ağdaki tek Türk otomotiv üreticisi. Bildirilenler şunlar: 60'tan fazla dijital çözüm, tek hatta 4.000'den fazla araç varyantının yapay zeka destekli optimizasyonla uçtan uca yönetilmesi, dijital ikiz teknolojisiyle yüzde 70 verimlilik artışı ve genel ekipman etkinliğinde (OEE) yüzde 13 artış. Ford'un anlatısında dijital ikizlerin bir üretim vardiyasını saniyeler içinde simüle ettiği, kobotların çalışanlarla birlikte çalıştığı ve üretken yapay zeka destekli platformların zor işlerde çalışanlara yardım ettiği belirtiliyor. Dijital ikizin mantığı için [dijital ikiz nedir](/rehber/dijital-ikiz-nedir/) rehberine bakın. Yüzde 70'in neye göre hesaplandığı kaynaklarda açıklanmıyor. Bağlam için: Ford'un yazısına göre Yeniköy 2023'teki yenilemeden sonra kapasitesini 2,5 katına çıkardı, 80'den fazla pazara özel donanımlı araç üretiyor ve içten yanmalı, hibrit ve elektrikli Custom modelleri aynı hatta herhangi bir sırayla üretilebiliyor. Yani yapay zeka, çok değişkenli üretimin karmaşıklığını yönetme işinde değer arıyor; basit ve tek modelli bir hatta aynı kazancı beklemek gerçekçi olmaz.

## Tedarik zinciri ve enerji

Aynı Davos haberinde Koç Holding'in yapay zeka çalışmalarının bir sonucu olarak tedarik zinciri tahmin doğruluğunun yüzde 95'e çıktığı bildiriliyor; başlangıç değeri ve ölçüm yöntemi verilmiyor. Genel bir bakış için [tedarik zinciri ve lojistikte yapay zeka](/rehber/tedarik-zinciri-ve-lojistikte-yapay-zeka/) rehberine bakılabilir.

Sektörün genelinde tedarikçi riski ayrı bir başlık. [Capgemini'nin bir yazısı](https://www.capgemini.com/us-en/insights/expert-perspectives/building-resilience-with-ai-powered-supplier-risk-mitigation), otomobil üreticilerinin doğrudan tedarikçilerinin ötesini göremediğini, yapay zekanın çok dilli ve yapılandırılmamış veriyi işleyerek tedarikçi haritası çıkarabileceğini ve riski izleyebileceğini savunuyor. Ortak çözüm geliştirilen Prewave'in sisteminin 1,3 milyon tedarikçiyi haritaladığı belirtiliyor. Yazı bir danışmanlık şirketinin tanıtım içeriği; ölçülmüş bir sonuç vermiyor ve tedarik zincirinin tamamını haritalamanın garanti edilemeyeceğini kabul ediyor.

Enerji tarafında [Ekim 2026 haberine](https://www.ekonomigazetesi.com/sirket-haberleri/ford-otosan-kocaeli-fabrikalarinda-enerji-yonetimini-yapay-zekayla-donusturuyor-89288) göre Ford Otosan, Gölcük ve Yeniköy'de elektrik, doğalgaz, su ve basınçlı hava tüketimini 1.000'den fazla noktadan izleyen MEGA AI APEM sistemini bu yıl devreye aldı. Sapmalar saptanıyor, saha ekiplerine otomatik iş emri veriliyor. Haber, Yeniköy boyahanesinde tek bir olayda yılda yaklaşık 180 bin kWh enerji kaybının önlendiğini aktarıyor; yıllık 2.560 ton CO₂ azaltımı ve araç başına 19,66 kWh tasarruf ise hedef olarak veriliyor.

## Tofaş: eğitim ve proje çalışması

Tofaş tarafında kamuya açık kayıt daha dar ve bir eğitim programına dayanıyor. [2020 başındaki haberde](https://shiftdelete.net/microsoft-tofas-yapay-zeka-destegi?amp=1) Microsoft, Tofaş'ın üretim, Ar-Ge, kalite, tedarik zinciri ve insan kaynakları birimlerinden 40 çalışana yapay zeka veri analisti eğitimi verdi. Program 200 saat sürdü. Sekiz ekip kendi biriminden birer proje seçip Azure platformunda en az yüzde 80 başarı oranlı birer model geliştirdi ve sonuçlar üretim hattında denendi. Haber, projelerin hangi sürece ne yaptığını ayrıntılandırmıyor.

## Sınırlar ve pratik çıkarımlar

- **Rakamların kaynağı:** Bildirilen kazançlar çoğunlukla şirketlerin ve tedarikçilerin kendi anlatımı. Başlangıç değeri verilmeyen rakamı (yüzde 70, yüzde 95) kıyas aracı yapmayın.
- **Ölçeklenme zor:** Gölcük örneğinde senaryoların küçük bir kısmı ölçeklendi. Pilot başarısı fabrika genelinde başarı demek değil.
- **Doğruluk bilgisi eksik:** Kalite kontrol örneklerinde yanlış alarm ve kaçan hata oranı çoğunlukla açıklanmıyor. Kendi hattınızda denerken bu iki rakamı mutlaka ölçün.
- **Kültür ve veri:** Gölcük anlatısında Ford Otosan, otomasyon ve bağlantı olsa da bir veri çerçevesi ve belirsiz getirili projeleri finanse etme istekliliğinin eksik olduğunu, bunun bir zihniyet değişimiyle aşıldığını söylüyor.

Tedarikçi ve yan sanayi olarak başlıyorsanız, tek bir görsel kontrol noktası ya da tek bir robot hattının arıza verisiyle başlamak makul. Genel başlangıç adımları için [üretimde yapay zeka](/rehber/uretimde-yapay-zeka/) rehberine, kestirimci tarafı için [kestirimci bakım nedir](/rehber/kestirimci-bakim-nedir/) yazısına bakabilirsiniz.
