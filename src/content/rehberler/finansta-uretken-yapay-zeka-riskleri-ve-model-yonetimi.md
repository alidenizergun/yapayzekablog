---
title: "Finansta üretken yapay zeka riskleri ve model yönetimi: açıklanabilirlik, üçüncü taraf bağımlılığı, düzenleyici beklentiler"
description: "Bankalar üretken yapay zekayı model riski çerçevesinde nasıl yönetmeli? BIS, FSB, EBA ve ABD denetçilerinin yayınlarından açıklanabilirlik, üçüncü taraf bağımlılığı ve yönetişim beklentileri, BDDK'nın adımlarıyla birlikte."
date: 2026-12-02
summary:
  - "BIS, yapay zekanın model riski ve veri gizliliği gibi mevcut riskleri büyüttüğünü, üretken yapay zekanın ise halüsinasyon gibi yeni bir risk eklediğini belirtiyor."
  - "ABD'de Nisan 2026'da yenilenen model riski rehberi üretken ve ajan tabanlı yapay zekayı kapsam dışı bırakıyor; bu araçlar için kurumların kendi risk yönetimi geçerli."
  - "EBA, bankaların çoğunun üçüncü taraf modelleri bulut API'leriyle kullandığını bildiriyor; FSB ve BIS sağlayıcılarda yoğunlaşmayı temel kırılganlık sayıyor."
level: Orta
topic: Teknik
terms: [uretken-yapay-zeka, halusinasyon, aciklanabilir-yapay-zeka, buyuk-dil-modeli, rag]
sector: finans
faq:
  - q: "Üretken yapay zeka için bankalarda ayrı bir düzenleme var mı?"
    a: "BIS'e göre çoğu finansal otorite finans kuruluşlarına özel yapay zeka düzenlemesi yayımlamadı, çünkü mevcut çerçeveler riskin büyük bölümünü zaten kapsıyor. ABD'nin 2026 model riski rehberi ise üretken yapay zekayı kapsam dışı bırakıp kurumlara kendi risk yönetim uygulamalarını kullanmalarını söylüyor."
  - q: "Üretken yapay zeka modeli doğrulanabilir mi?"
    a: "BIS, açıklanabilirlik eksikliğinin model riskini artırabileceğini belirtiyor. ABD rehberine göre üçüncü taraf modellerin kodu, verisi veya yöntemi tescilli olabildiği için doğrulama zorlaşıyor; rehber yine de satıcı modelinin tasarımını, verisini ve performansını anlamayı ve zaman içinde izlemeyi bekliyor."
  - q: "Bankalar kendi modellerini mi geliştiriyor, hazır modelleri mi kullanıyor?"
    a: "EBA'nın verilerine göre çoğu banka üçüncü taraf modelleri, ağırlıklı olarak bulut API'leri üzerinden kullanıyor; kendi modelini geliştiren azınlıkta."
  - q: "Küçük bir fintek bu beklentilerin hepsine uymak zorunda mı?"
    a: "Kapsam ülkeye, lisansa ve kullanıma göre değişir. Bu rehber hukuki görüş değildir; lisansınız ve faaliyetiniz için ilgili düzenleyiciye ve hukuk danışmanınıza başvurun."
sources:
  - title: "BIS FSI: Regulating AI in the financial sector, recent developments and main challenges (FSI Insights No. 63, 12 Aralık 2024)"
    url: "https://www.bis.org/fsi/publ/insights63.htm"
  - title: "FSB: The Financial Stability Implications of Artificial Intelligence (14 Kasım 2024)"
    url: "https://www.fsb.org/2024/11/fsb-assesses-the-financial-stability-implications-of-artificial-intelligence/"
  - title: "FSB: Monitoring adoption of AI and related vulnerabilities in the financial sector (10 Ekim 2025)"
    url: "https://www.fsb.org/2025/10/monitoring-adoption-of-artificial-intelligence-and-related-vulnerabilities-in-the-financial-sector/"
  - title: "Federal Reserve: SR 26-2, Revised Guidance on Model Risk Management (17 Nisan 2026)"
    url: "https://www.federalreserve.gov/supervisionreg/srletters/SR2602.pdf"
  - title: "EBA: Special topic, artificial intelligence"
    url: "https://www.eba.europa.eu/publications-and-media/publications/special-topic-artificial-intelligence"
  - title: "EBA: AI Act implications for the EU banking sector (21 Kasım 2025)"
    url: "https://www.eba.europa.eu/sites/default/files/2025-11/d8b999ce-a1d9-4964-9606-971bbc2aaf89/AI%20Act%20implications%20for%20the%20EU%20banking%20sector.pdf"
  - title: "EIOPA/EBA/ESMA: European Supervisory Authorities designate critical ICT third-party providers under DORA (18 Kasım 2025)"
    url: "https://www.eiopa.europa.eu/european-supervisory-authorities-designate-critical-ict-third-party-providers-under-digital-2025-11-18_en"
  - title: "Capital: Finans sektörü için kritik eşik, yapay zeka ve bulutta yeni dönem (25 Şubat 2026)"
    url: "https://www.capital.com.tr/haberler/tum-haberler/finans-sektoru-icin-kritik-esik-yapay-zeka-ve-bulutta-yeni-donem"
---

Bir bankada üretken yapay zeka kullanmak, bir müşteri hizmetleri botu açmaktan fazlası: modelin ne yaptığını açıklayabilmek, hatasını yakalayabilmek ve sağlayıcıya ne kadar bağımlı olunduğunu bilmek gerekiyor. Bu rehber, uluslararası kuruluşların ve denetçilerin yayınlarından bu beklentileri derliyor. Amaç risk ve yönetişim çerçevesini anlatmak; metin yatırım, hukuk veya mevzuata uyum tavsiyesi değildir.

## Yeni bir risk mi, eski risklerin büyümesi mi

Uluslararası Ödemeler Bankası'nın (BIS) Finansal İstikrar Enstitüsü'nün [12 Aralık 2024 tarihli çalışmasına](https://www.bis.org/fsi/publ/insights63.htm) göre yapay zeka model riski ve veri gizliliği gibi mevcut riskleri yoğunlaştırıyor ve üretken yapay zeka dışında temelde yeni bir risk getirmiyor. Üretken yapay zekanın ise halüsinasyon (uydurma bilgi) ve antropomorfizm riskini ekleyebileceği belirtiliyor. Çalışmaya göre çoğu finansal otorite finans kuruluşlarına özel yapay zeka düzenlemesi yayımlamadı, çünkü mevcut çerçeveler riskin büyük bölümünü zaten ele alıyor. Yine de yönetişim, uzmanlık, model riski yönetimi, veri yönetişimi, finans dışı yeni oyuncular, yeni iş modelleri ve üçüncü taraf yapay zeka sağlayıcıları ek dikkat gerektiren alanlar olarak sayılıyor.

Avrupa Bankacılık Otoritesi'nin (EBA) [verileri](https://www.eba.europa.eu/publications-and-media/publications/special-topic-artificial-intelligence) de benzer bir resim çiziyor: üretken yapay zeka bankalarda erken aşamada ve çoğunlukla test, pilot ve kavram kanıtı düzeyinde. Başlıca kullanım müşteri desteği ve iç süreç iyileştirme. EBA, açıklanabilirlik ve güvenilirlik (uydurma bilgi dahil), şeffaflık, bilgi teknolojileri ve üçüncü taraf bağımlılığı, veri yönetişimi ve beceri eksikliğini temel riskler olarak sıralıyor; müşteriye dönük kullanımlarda ayrıca sorumluluk, önyargı ve finansal dışlanma, veri güvenliği gibi tüketici koruma kaygılarını ekliyor. Bankaların riske dayalı ve kademeli ilerlediği, koruma bariyerleri kurduğu ve süreçte insanı tuttuğu, daha riskli kullanımların modelleri ve önlemleri daha iyi anladıktan sonra geleceği belirtiliyor.

## Model riski yönetimi: ABD'de yenilenen rehber

ABD'de Federal Reserve, OCC ve FDIC [17 Nisan 2026'da](https://www.federalreserve.gov/supervisionreg/srletters/SR2602.pdf) 2011 tarihli SR 11-7 rehberinin yerini alan yenilenmiş model riski yönetimi rehberini (SR 26-2) yayımladı. Rehberin bu konu için önemli noktaları şöyle:

- **Üretken ve ajan tabanlı yapay zeka kapsam dışı.** Bu araçlar yeni olduğu ve hızla değiştiği için dışarıda bırakıldı. İlkeler geleneksel istatistik ve nicel modellere ve üretken ya da ajan tabanlı olmayan yapay zekaya uygulanıyor. Kapsam dışı araçlar için kurumların kendi risk yönetimi ve yönetişim uygulamalarını kullanması bekleniyor.
- **Önem derecesine göre yönetim.** Denetim düzeyi modelin riskine, maruziyetine, amacına ve kullanımına bağlı; tek tek modeller kadar toplam model riski de değerlendiriliyor.
- **Doğrulama.** Kavramsal sağlamlık, sonuç analizi ve sürekli izleme temel bileşenler. Etkili itiraz için uzmanlık, bağımsızlık ve değişimi sağlayacak kurumsal ağırlık gerekiyor.
- **Üçüncü taraf modeller.** Kodu, verisi veya yöntemi tescilli olduğu için doğrulaması zor olabilir; ancak aynı ilkeler geçerli. Kurumlar tedarikçi modelinin tasarımını, verisini ve performansını anlamalı, zaman içinde izlemeli ve özelleştirmeleri belgelemeli.
- **Bağlayıcılık.** Rehber uygulanabilir bir kural değil; tek başına uyumsuzluk denetim eleştirisine yol açmıyor, ancak yetersiz model riski yönetiminden doğan hukuka aykırılık veya güvensiz uygulamalar için denetim eylemi yine mümkün. Rehber en çok toplam varlığı 30 milyar doların üzerindeki kuruluşlarla ilgili; daha küçük kuruluşlar genel olarak büyüklüklerine uygun iç uygulamalara dayanıyor.

Pratik sonuç şu: üretken yapay zeka için hangi kontrollerin gerektiğine büyük ölçüde kurumun kendisi karar veriyor ve bu kararı gerekçelendirebilmesi gerekiyor. Ayrıca bu bir ABD rehberi; Türkiye'deki kuruluşlar için bağlayıcı değil.

## Açıklanabilirlik ve insan denetimi

BIS çalışması, açıklanabilirlik eksikliğinin model riskini artırabildiğini ve opak modellerin bir kullanım için uygun olup olmadığını değerlendirmeyi zorlaştırdığını söylüyor; otoritelerin açıklanabilirlik beklentilerini açıkça belirtmek isteyebileceği ifade ediliyor. Yönetişim tarafında ise yönetim kurulu ve üst yönetimin, çekirdek faaliyetlerde dahil olmak üzere yapay zeka kullanımından nihai olarak sorumlu olduğu, rollerin yapay zeka yaşam döngüsü boyunca net dağıtılması gerektiği ve insanın ne zaman, nasıl devreye gireceğinin tanımlanabileceği belirtiliyor. Terimin tanımı için [açıklanabilir yapay zeka](/sozluk/aciklanabilir-yapay-zeka/) maddesine bakabilirsiniz.

Pratikte bu şu sorulara dönüşüyor: Çıktıyı kim, hangi kaynakla doğruluyor? Model uydurma bir bilgi verdiğinde süreç nerede duruyor? Karar müşteriyi etkiliyorsa, insan müdahalesi kayıt altında mı? Uydurma bilgiyi azaltmaya yardım eden yöntemlerden biri için [RAG](/sozluk/rag/) maddesine bakın; ancak bu da riski ortadan kaldırmaz.

## Üçüncü taraf bağımlılığı

Finansal İstikrar Kurulu (FSB), [Kasım 2024 raporunda](https://www.fsb.org/2024/11/fsb-assesses-the-financial-stability-implications-of-artificial-intelligence/) üçüncü taraf bağımlılıklarını ve hizmet sağlayıcılarda yoğunlaşmayı yapay zekanın büyütebileceği kırılganlıklar arasında sayıyor; piyasa korelasyonları, siber riskler ile model riski, veri kalitesi ve yönetişim de aynı listede. [Ekim 2025 raporu](https://www.fsb.org/2025/10/monitoring-adoption-of-artificial-intelligence-and-related-vulnerabilities-in-the-financial-sector/) ise izlemeye odaklanıyor; finans kuruluşlarının üretken yapay zekayı temkinli benimsediğini, kritik işlevlerde kullanımın şimdilik sınırlı olduğunu ve yapay zeka tedarik zincirinde sağlayıcıların rolünün izlenmesi gerektiğini söylüyor.

BIS çalışmasına göre bulut ve yapay zeka hizmetleri birkaç büyük küresel teknoloji şirketinde yoğunlaşmış durumda. Bu yoğunlaşma, yasal yetki varsa sağlayıcıların doğrudan denetimini destekleyen bir gerekçe; bazı yargı bölgeleri bu yönde ilerliyor, çoğu ise üçüncü taraf riskini hâlâ finans kuruluşlarına bırakıyor. Üçüncü taraf model sağlayıcılarına bağımlılık, kuruluşların üretken yapay zekada temkinli olmasının nedenlerinden biri olarak da anılıyor.

AB'de bu yönde somut bir adım atıldı: Avrupa denetim otoriteleri (EBA, EIOPA ve ESMA) [18 Kasım 2025'te](https://www.eiopa.europa.eu/european-supervisory-authorities-designate-critical-ict-third-party-providers-under-digital-2025-11-18_en) DORA kapsamında kritik bilgi ve iletişim teknolojileri üçüncü taraf sağlayıcılarını belirledi ve bu sağlayıcıların yönetişimini ve risk yönetimini denetleyeceğini duyurdu. Kaynak, listede bulut ya da yapay zeka sağlayıcılarının bulunup bulunmadığını belirtmiyor; ilgili kuruluşlar listeyi kendileri kontrol etmeli.

## AB Yapay Zeka Yasası ve bankacılık

EBA'nın [21 Kasım 2025 tarihli](https://www.eba.europa.eu/sites/default/files/2025-11/d8b999ce-a1d9-4964-9606-971bbc2aaf89/AI%20Act%20implications%20for%20the%20EU%20banking%20sector.pdf) eşleştirme çalışmasına göre Yapay Zeka Yasası ile AB bankacılık ve ödeme mevzuatı arasında önemli bir çelişki yok; yasa mevcut sektör kurallarını tamamlıyor, ancak iki çerçeveyi birleştirmek emek isteyebilir. Gerçek kişiler için kredi değerlendirmesi ve skorlama yüksek riskli sayılıyor. EBA şimdilik yeni ya da değiştirilmiş EBA kılavuzlarına acil ihtiyaç görmüyor. Yükümlülüklerin kapsamı, kuruluşun yapay zeka sistemini kendisinin geliştirip geliştirmediğine (sağlayıcı ve kullanıcı) ya da üçüncü taraf bir sistemi kullanıp kullanmadığına (yalnızca kullanıcı) göre değişiyor. Kredi tarafındaki ayrıntı için [kredi skorlamada yapay zeka](/rehber/kredi-skorlamada-yapay-zeka/) rehberine bakın.

## Türkiye'de durum

[Capital'in](https://www.capital.com.tr/haberler/tum-haberler/finans-sektoru-icin-kritik-esik-yapay-zeka-ve-bulutta-yeni-donem) aktardığına göre BDDK ve Kredi Kayıt Bürosu'nun (KKB) 13-15 Şubat 2026'da yaklaşık 30 bankanın yöneticileriyle yaptığı çalıştayda, KKB iş birliğiyle bir "Yapay Zeka Güvenli Test ve Doğrulama Ortamı" kurulması planlandığı anlatıldı. Bankalar modellerini güvenilirlik, açıklanabilirlik, şeffaflık ve mevzuat uyumu açısından canlıya almadan test edebilecek. BDDK sunumu, yapay zeka yönetişiminin ölçülebilir, denetlenebilir ve hesap verebilir olması gerektiğini vurguladı; bankalarda yapay zeka komiteleri, algoritmik denetim ve risk bazlı düzenleme taslakları hakkında bilgi paylaşıldı. Bunlar planlama ve taslak aşamasındaki adımlar; bağlayıcı bir kural olarak sunulmuyor. Genel düzenleme tablosu için [finans sektöründe yapay zeka düzenlemeleri](/rehber/finans-sektorunde-yapay-zeka-duzenlemeleri/) rehberine, kurum içi kurallar için [şirket içi yapay zeka politikası](/rehber/sirket-ici-yapay-zeka-politikasi/) rehberine bakabilirsiniz.

## Kontrol listesi

1. **Envanter çıkarın:** Hangi üretken yapay zeka kullanımı hangi sağlayıcı ve modelle yapılıyor?
2. **Önem derecesi belirleyin:** Müşteri kararını etkileyen kullanımlar, iç özet işlerinden ayrı ve daha sıkı yönetilsin.
3. **Doğrulama düzeni kurun:** Kim, hangi test setiyle, hangi sıklıkla izleyecek?
4. **Satıcıdan belge isteyin:** Tasarım, veri ve performans bilgisi ile model değişikliklerinin duyurulması.
5. **Çıkış planı yazın:** Sağlayıcı değişirse ya da hizmet kesilirse süreç nasıl sürecek?
6. **İnsanı sürece koyun:** Hangi çıktının insan onayı olmadan kullanılmayacağını belirleyin.
