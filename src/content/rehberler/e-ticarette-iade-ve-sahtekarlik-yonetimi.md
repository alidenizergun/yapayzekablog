---
title: "E-ticarette iade ve sahtekarlık yönetiminde yapay zeka: tespit, yanlış red riski ve tüketici hakları"
description: "İade suistimali, ödeme sahtekarlığı ve sahte talepleri yapay zeka nasıl yakalıyor? Yanlış reddin maliyeti, Türkiye'de cayma hakkı kuralları ve KVKK'daki otomatik karar itirazı bu rehberde."
date: 2026-12-02
summary:
  - "NRF verisine göre ABD'de 2025 iadelerinin yüzde 9'u sahtekarlık kaynaklı; satıcılar bu tür vakaları risk puanı ve ilişkili hesapları gruplayan yapay zeka sistemleriyle yakalamaya çalışıyor."
  - "Aşırı sıkı filtre meşru müşteriyi de reddeder: Visa Acceptance araştırmasında yanlış red oranı e-ticaret satışlarının yüzde 1,51'i, satıcılar bunu çoğunlukla düşük tahmin ediyor."
  - "Türkiye'de tüketicinin 14 günlük cayma hakkı var ve KVKK'nın 11. maddesi yalnızca otomatik analizle aleyhine çıkan sonuca itiraz hakkı tanıyor; otomatik reddi son adım yapmayın."
level: Orta
topic: İş ve kariyer
terms: [makine-ogrenmesi, anomali-tespiti, denetimli-ogrenme, aciklanabilir-yapay-zeka, yapay-zeka-onyargisi]
sector: e-ticaret
faq:
  - q: "İade sahtekarlığı ne kadar yaygın?"
    a: "NRF ve Happy Returns'ün 2025 raporuna göre ABD'de iadelerin yüzde 9'u sahtekarlık kaynaklı. Bu oran ABD perakendesine ait; Türkiye için aynı ölçümü yapan bir kaynak bu rehberde yok."
  - q: "Yapay zeka şüpheli iadeyi otomatik reddedebilir mi?"
    a: "Teknik olarak evet, ancak yanlış red riski var. Türkiye'de KVKK'nın 11. maddesi, yalnızca otomatik sistemlerle analiz sonucunda aleyhine sonuç doğan kişiye itiraz hakkı veriyor; şüpheli vakaları insan incelemesine yönlendirmek daha güvenli."
  - q: "Türkiye'de tüketici iade hakkı kaç gündür?"
    a: "Ticaret Bakanlığı'na göre mesafeli satışlarda cayma hakkı 14 gündür ve satıcı bildirimden itibaren 14 gün içinde ödemeyi iade etmelidir. İade kargo masrafı kuralı değiştiği için güncel yönetmelik metnini kontrol edin."
sources:
  - title: "NRF: Consumers Expected to Return Nearly 850 Billion Dollars in Merchandise in 2025"
    url: "https://nrf.com/media-center/press-releases/consumers-expected-to-return-nearly-850-billion-in-merchandise-in-2025"
  - title: "Riskified ve eTail Insights: Return Abuse Goes Mainstream as Nearly Half of Consumers Use AI in Return Claims"
    url: "https://www.businesswire.com/news/home/20260622536790/en/Return-Abuse-Goes-Mainstream-as-Nearly-Half-of-Consumers-Use-AI-in-Return-Claims-New-Riskified-Research-Finds"
  - title: "Retail Gazette: The returns paradox (6 Ekim 2026)"
    url: "https://www.retailgazette.co.uk/blog/2026/10/the-returns-paradox/"
  - title: "Visa Acceptance: Ecommerce fraud trends, merchants adapt (PDF)"
    url: "https://www.visaacceptance.com/content/dam/documents/en/ecommerce-fraud-trends-merchants-adapt.pdf"
  - title: "Riskified: Policy abuse FAQs"
    url: "https://www.riskified.com/learning/policy-abuse/faqs/"
  - title: "T.C. Ticaret Bakanlığı: İnternet ve telefon vasıtasıyla yapılan satışlara yeni standartlar geldi"
    url: "https://ticaret.gov.tr/haberler/internet-ve-telefon-vasitasiyla-yapilan-satislara-yeni-standartlar-geldi"
  - title: "CNN Türk: İnternet alışverişinde yeni dönem, değişiklik iade edilen ürün tarafında"
    url: "https://www.cnnturk.com/ekonomi/internet-alisverisinde-yeni-donem-degisiklik-iade-edilen-urun-tarafinda"
  - title: "KVKK: Kanun Kapsamındaki Hak ve Yükümlülükler"
    url: "https://www.kvkk.gov.tr/Icerik/4192/Kanun-Kapsamindaki-Hak-ve-Yukumlulukler"
---

İade, e-ticaretin kaçınılmaz bir parçası; ancak her iade aynı değil. Ürün beden uymadığı için geri dönebilir, kullanılıp geri gönderilebilir ya da hiç var olmayan bir sorun gerekçe gösterilerek para talep edilebilir. Yapay zeka bu ayrımı yapmaya yardım ediyor ama iki yönlü bir riski var: sahtekarı kaçırmak ve dürüst müşteriyi suçlamak. Bu rehber, iade ve ödeme sahtekarlığında yapay zekanın ne yaptığını, yanlış red maliyetini ve Türkiye'de dikkat edilecek hukuki çerçeveyi özetliyor. Metin hukuki görüş değildir. Ürün tarafındaki genel kullanım için [e-ticarette yapay zeka kullanım alanları](/rehber/e-ticarette-yapay-zeka-kullanim-alanlari/) rehberine bakabilirsiniz.

## Sorunun boyutu

[NRF ve UPS'in Happy Returns birimi tarafından hazırlanan 2025 raporuna](https://nrf.com/media-center/press-releases/consumers-expected-to-return-nearly-850-billion-in-merchandise-in-2025) göre ABD'de tüketicilerin 2025'te yaklaşık 849,9 milyar dolarlık ürün iade etmesi bekleniyor. İade oranı yıllık satışların yüzde 15,8'i, çevrimiçi satışlarda ise yüzde 19,3. Rapor, tüm iadelerin yüzde 9'unun sahtekarlık kaynaklı olduğunu belirtiyor (15 Ekim 2025 tarihli duyuru).

Bu rakamlar ABD içindir ve Türkiye'ye doğrudan uygulanamaz. Yine de dağılımı anlamak için işe yarar: iadelerin büyük çoğunluğu meşrudur. Sahtekarlık küçük bir kısımdır, ama o kısım pahalıdır; sorun, onu ararken çoğunluğa zarar vermemek.

## İade suistimali: yapay zeka neyi görüyor

Sahte ya da suistimal amaçlı iadeler çeşitli biçimlerde karşımıza çıkıyor: ürünü kullanıp iade etmek (İngilizce kaynaklarda wardrobing), olmayan bir hasar bildirmek ya da teslim edilmediğini söylemek. [Retail Gazette'in](https://www.retailgazette.co.uk/blog/2026/10/the-returns-paradox/) aktardığı Harris Poll İngiltere anketine (1.000 yetişkin) göre alışveriş yapanların yüzde 32'si bir ürünü kullanıp iade etmiş; 34 yaş altında oran yüzde 43. Aynı haber, Temmuz 2025 ile Mayıs 2026 arasındaki bir milyon İngiltere iadesinin analizinde yaklaşık 39.000 iadenin şüpheli bulunduğunu ve bunların 29 milyon sterlinlik kayıp anlamına geldiğini aktarıyor.

Üretken yapay zeka bu tabloya yeni bir boyut ekliyor. Riskified ve eTail Insights'ın yedi pazarda 2.091 tüketiciyle yaptığı [araştırmada](https://www.businesswire.com/news/home/20260622536790/en/Return-Abuse-Goes-Mainstream-as-Nearly-Half-of-Consumers-Use-AI-in-Return-Claims-New-Riskified-Research-Finds) katılımcıların yüzde 50'si iade veya geri ödeme talebini yazarken ChatGPT ya da Claude gibi bir araç kullandığını söylüyor. Perakende yöneticileri bu taleplerin son derece ikna edici olduğunu söylüyor. Bu, her AI destekli talebin sahte olduğu anlamına gelmez; meşru müşteri de dilekçesini düzeltmek için asistan kullanabilir. Sonuç olarak metnin akıcılığı güvenilirlik göstergesi olmaktan çıkıyor.

Satıcılar tarafında kullanılan yöntemler arasında makine öğrenmesi tabanlı risk puanları, geçmiş alım ve iade kayıtları, kimlik bilgisi sinyalleri ve birbiriyle ilişkili hesapların gruplanması sayılabilir. [Riskified'ın sorular sayfası](https://www.riskified.com/learning/policy-abuse/faqs/) ürünlerinin makine öğrenmesi ve "entity clustering" (ilişkili kimlikleri gruplama) ile suistimalcileri gerçek zamanlı engellediğini yazıyor; kullanılan özelliklerin ayrıntısını vermiyor. Aynı kaynak, satıcılara geçmiş alım ve iade geçmişi ile kimlik verisini birlikte değerlendirmelerini öneriyor.

Riskified araştırmasına göre satıcılar iade politikalarını sıkılaştırıyor, iade süresini kısaltıyor, neden kategorilerini daraltıyor, para yerine mağaza kredisi veriyor ve incelemeleri güçlendiriyor. Yüksek ve düşük riskli müşterilere farklı davranan satıcılar da var, ancak bu henüz yaygın ve tutarlı değil.

## Ödeme sahtekarlığı ve sahte hesaplar

Visa Acceptance'ın Temmuz-Eylül 2023'te 200 ABD ve İngiltere'li e-ticaret satıcısıyla yaptığı [araştırmaya](https://www.visaacceptance.com/content/dam/documents/en/ecommerce-fraud-trends-merchants-adapt.pdf) göre satıcılar elle kural yazmaktan, büyük veriyle eğitilen ve sahtekarlık örüntüleri değiştikçe yeniden eğitilen makine öğrenmesi modellerine geçiyor. Yapay zeka destekli sahtekarlık puanlaması, önümüzdeki bir ila iki yılda yeni kurulacak ya da yükseltilecek sistemler arasında üçüncü sırada yer alıyor. Raporda bot tespiti ve kimlik bilgisi doldurma (credential stuffing) saldırılarına karşı korunma da araçlar arasında sayılıyor; botların promosyon ve kupon suistimalinde kullanıldığı belirtiliyor. Rapor hesap ele geçirmeyi ayrıca ele almıyor.

Bir sınır da raporda yazıyor: "dost sahtekarlığı" (first-party fraud), yani müşterinin ödeme niyeti olmadan alışveriş yapması, onaylanmış sahtekarlık etiketi daha az olduğu için makine öğrenmesi modelleriyle daha az yakalanıyor. Katılımcıların yaklaşık yarısı bu türün arttığını bildiriyor. Modeller tanıdığı örüntüyü yakalar; etiketlemesi zor vakalarda insan incelemesi ve iş kuralları hâlâ gerekiyor. Bankacılık tarafındaki benzer yaklaşım için [finansal dolandırıcılık rehberine](/rehber/yapay-zeka-ile-finansal-dolandiricilik/) göz atabilirsiniz.

## Yanlış red: görünmeyen maliyet

Sahtekarlık engellerken meşru müşteri de reddedilebilir. Visa Acceptance verisine göre sektör ortalamasında yanlış red oranı e-ticaret satışlarının yüzde 1,51'i; bu, 2024 için yaklaşık 175 milyar dolarlık kaybedilen gelir anlamına geliyor. Satıcıların yüzde 53'ü oranını yüzde 1'in altında sanıyor, oysa gerçekte yüzde 1'in altında olanlar yüzde 34. Gerçekte yüzde 3'ün üzerinde olan satıcı oranı yüzde 44, ama bunu söyleyen yalnızca yüzde 12. Yani birçok satıcı kendi yanlış red sorununu ölçmüyor ya da küçümsüyor.

İade tarafında da benzer bir risk var. Retail Gazette'e göre yarıdan fazla tüketici, çevrimiçi ilandan farklı çıkan bir ürünü iade etmiş ve yüzde 45'i birden fazla beden sipariş etmiş. Bunlar normal alışveriş davranışları ama kural tabanlı sistemlere suistimal gibi görünebilir. Haber, tüm müşterilere uygulanan ücretlerin, yavaş geri ödemenin ve ek kanıt isteğinin sadık müşteriyi cezalandırabileceğini, yanlış görsel ve belirsiz beden tablosu gibi satıcı kaynaklı sorunların da iadeye yol açabildiğini söylüyor.

Pratik çıkarım şu: otomatik reddi son adım yapmayın.

- Düşük riskli vakaları otomatik onaylayın, yüksek riskli olanları reddetmek yerine insan incelemesine yönlendirin.
- Yanlış red oranınızı ayrı bir metrik olarak izleyin; reddedilen müşterilerin sonraki davranışına bakın.
- Modelin neden o puanı verdiğini açıklayabilen ve itiraz edilebilen bir süreç kurun.
- Önyargı riskini test edin: belirli bölge, kargo adresi ya da yeni müşteri grubuna orantısız red çıkıp çıkmadığını kontrol edin.

## Türkiye'de iade kuralları ve KVKK

[Ticaret Bakanlığı'nın açıklamasına](https://ticaret.gov.tr/haberler/internet-ve-telefon-vasitasiyla-yapilan-satislara-yeni-standartlar-geldi) göre mesafeli satışlarda tüketici, gerekçe göstermeden ve ceza ödemeden 14 gün içinde cayabilir. Satıcı, cayma bildiriminden itibaren 14 gün içinde ödemeyi iade etmek zorunda; iade aynı ödeme yöntemine yapılır, taksitli kredi kartı alışverişlerinde tek seferde yatırılır. Altın gibi fiyatı piyasaya bağlı mallar, kişiye özel üretilen ürünler ve ambalajı açılmış basılı kitaplar gibi bazı istisnalar var.

Dikkat edilecek bir nokta iade kargo masrafı. Aynı Bakanlık sayfası, satıcının belirttiği taşıyıcıyla iade edilirse tüketiciden ücret alınamayacağını yazıyor. [CNN Türk'ün 12 Aralık 2023 tarihli haberi](https://www.cnnturk.com/ekonomi/internet-alisverisinde-yeni-donem-degisiklik-iade-edilen-urun-tarafinda) ise Ticaret Bakanlığı'nın yönetmelik değişikliğiyle, cayma halinde iade masrafının tüketiciye ait olacağını (ayıplı mal hariç) aktarıyor. Kural zaman içinde değiştiği için uygulamaya geçmeden önce yönetmeliğin güncel metnini kontrol edin.

Yapay zeka puanının, yasal bir hak olan cayma hakkının kullanımını fiilen engellememesi gerekir. Sahtekarlıkla mücadele ettiğiniz süreçlerin bu çerçeveye uyup uymadığını bir hukuk danışmanıyla netleştirin.

Kişisel veri tarafında [KVKK'nın hak ve yükümlülükler sayfası](https://www.kvkk.gov.tr/Icerik/4192/Kanun-Kapsamindaki-Hak-ve-Yukumlulukler), 11. madde uyarınca kişinin verilerinin yalnızca otomatik sistemlerle analiz edilmesi sonucunda aleyhine bir sonuç çıkması hâlinde itiraz edebileceğini yazıyor. 10. madde ise veriler toplanırken işleme amacının ve hukuki sebebin bildirilmesini (aydınlatma) gerektiriyor. Sahtekarlık puanı için müşteri davranışını işliyorsanız bu bilgilendirmeyi ve itiraz kanalını hazır tutun; ayrıntı için [KVKK ve yapay zeka araçları](/rehber/kvkk-ve-yapay-zeka-araclari/) rehberine bakabilirsiniz.

## Nasıl başlamalı

1. **Önce iade nedenlerini inceleyin.** Beden, ürün açıklaması farkı ve gecikme gibi sizden kaynaklanan nedenleri sahtekarlıktan ayırın.
2. **Üç segment oluşturun:** düşük risk (otomatik onay), orta risk (ek kontrol), yüksek risk (insan incelemesi).
3. **Yanlış red ve itiraz sürecini ölçün.** Reddedilen ama sonradan meşru çıkan vakaları kaydedin ve modeli buna göre ayarlayın.
4. **Müşteri hizmetleriyle koordine olun.** Reddedilen müşteriye açık bir yanıt ve itiraz yolu sunun; konuya dair [müşteri hizmetleri rehberi](/rehber/e-ticarette-yapay-zeka-musteri-hizmetleri/) faydalı olabilir.
5. **Politikayı yazılı tutun.** Hangi veriyle, hangi eşikte, kimin kararıyla işlem yapıldığını belgeleyin.

Yapay zeka sahtekarlık tespitinde güçlü bir yardımcı, ancak kesin hakem değil. Başarı ölçütü yalnızca yakalanan sahtekarlık değil, yanlışlıkla engellenen dürüst müşteri sayısının da düşük kalmasıdır.
