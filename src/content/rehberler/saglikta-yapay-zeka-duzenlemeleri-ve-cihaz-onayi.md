---
title: "Sağlıkta yapay zeka düzenlemeleri ve cihaz onayı: FDA, AB Yapay Zeka Yasası, MDR ve Türkiye"
description: "Yapay zeka destekli yazılım ne zaman tıbbi cihaz sayılır? FDA'nın değişiklik kontrol planı rehberi, AB Yapay Zeka Yasası ile MDR'nin birlikte işleyişi, 2028 takvimi ve Türkiye'deki Tıbbi Cihaz Yönetmeliği bu rehberde."
date: 2026-12-02
summary:
  - "FDA, yapay zeka destekli cihazlar için önceden planlanmış değişiklikleri baştan değerlendirmeye imkân veren değişiklik kontrol planı (PCCP) rehberi yayımladı; kamuya açık cihaz bilgileri ise çoğu zaman kısıtlı."
  - "AB'de tıbbi cihaz yapay zekası Yapay Zeka Yasası kapsamında yüksek riskli sayılıyor; Omnibus ile bu yükümlülüklerin başlangıcı 2 Ağustos 2028'e ertelendi."
  - "Türkiye'de tanı ve tedavi amaçlı yapay zeka yazılımları 2021 tarihli Tıbbi Cihaz Yönetmeliği'ne tabi; yönetmelikte yapay zekaya özgü bir kural bulunmadığı akademik literatürde belirtiliyor."
level: Orta
topic: Güvenlik ve gizlilik
terms: [yapay-zeka, makine-ogrenmesi, yapay-zeka-onyargisi, aciklanabilir-yapay-zeka]
sector: saglik
faq:
  - q: "Her sağlık yapay zeka uygulaması tıbbi cihaz mıdır?"
    a: "Hayır. Türkiye'deki uygulamaya ilişkin bir hukuk bürosu yazısına göre yazılımın tıbbi cihaz sayılması, imalatçının belirlediği kullanım amacına bağlı. Randevu, faturalama ve salt depolama gibi işlevler kural olarak kapsam dışı; tanı, tedavi, izleme, tahmin ve prognoz amacı taşıyan yazılımlar kapsamda."
  - q: "Yapay zeka destekli cihaz onaylandıktan sonra güncellenebilir mi?"
    a: "FDA'nın rehberine göre imalatçı, önceden planladığı değişiklikleri, doğrulama yöntemini ve etki değerlendirmesini içeren bir PCCP'yi başvuruyla sunabilir; onaylanan planın kapsamındaki değişiklikler her biri için ayrı başvuru gerektirmeden uygulanabilir. AB'de de baştan belgelenen ve değerlendirilen değişiklikler esaslı değişiklik sayılmıyor."
  - q: "AB Yapay Zeka Yasası tıbbi cihazlara ne zaman uygulanacak?"
    a: "24 Temmuz 2026'da yayımlanan Omnibus düzenlemesiyle Ek I kapsamındaki ürünlere, yani tıbbi cihazlara gömülü yapay zekaya ilişkin yüksek riskli yükümlülüklerin tarihi 2 Ağustos 2028 oldu. Güncel durumu resmî kaynaklardan kontrol edin."
  - q: "Hastanedeki yapay zeka sisteminin onaylı olduğunu nereden anlarım?"
    a: "Ürünün tıbbi cihaz olarak kaydı, sınıfı ve kullanım amacı kurumdan ya da imalatçıdan istenmeli. Kamuya açık bilgiler yetersiz kalabiliyor: FDA'nın listesindeki cihazları inceleyen bir çalışmada cihazların yaklaşık yüzde 24'ü klinik çalışma yapılmadığını belirtiyordu."
sources:
  - title: "FDA: Marketing Submission Recommendations for a Predetermined Change Control Plan for AI-Enabled Device Software Functions"
    url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/marketing-submission-recommendations-predetermined-change-control-plan-artificial"
  - title: "JAMA Network Open: Generalizability of FDA-Approved AI-Enabled Medical Devices for Clinical Use (2025)"
    url: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2833324"
  - title: "RAPS: MDCG guidance clarifies requirements for AI-based products (MDCG 2025-6)"
    url: "https://www.raps.org/resource/mdcg-guidance-clarifies-requirements-for-ai-produc.html"
  - title: "Taylor Wessing: AI-enabled medical devices and IVDs confirmed as high-risk"
    url: "https://www.taylorwessing.com/en/international-life-sciences-newsletter/life-sciences-legal-lens-vol-2/update-ai-enabled-medical-devices-and-ivds-confirmed-as-high-risk"
  - title: "White & Case: EU AI Omnibus enters into force, amending the AI Act"
    url: "https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act"
  - title: "Toker: Tıbbi Cihaz Hukuku Bağlamında Teşhis ve Tedavide Kullanılan Yapay Zekâ Sistemleri (DEÜ Hukuk Fakültesi Dergisi, 2025)"
    url: "https://dergipark.org.tr/tr/download/article-file/4392120"
  - title: "Hukukçuların Evi: Tıbbi Cihaz Yazılımları ve Sağlık Uygulamaları, Ne Zaman Tıbbi Cihaz Sayılır?"
    url: "https://hukukcularevi.com/tibbi-cihaz-yazilimlari-ne-zaman-tibbi-cihaz-sayilir/"
---

Bir yapay zeka aracı hastaya ya da hekime tanı, tedavi veya izleme konusunda bilgi sağlıyorsa çoğu hukuk düzeninde artık yazılım değil tıbbi cihaz sayılıyor. Bu da onay, kalite sistemi, klinik kanıt ve piyasa sonrası izleme demek. Bu rehber ABD'de FDA'nın, AB'de Yapay Zeka Yasası ile tıbbi cihaz tüzüğünün (MDR) ve Türkiye'de Tıbbi Cihaz Yönetmeliği'nin yaklaşımını, yalnızca kaynaklarla doğrulanabilen noktalarla özetliyor. Hukuki görüş ve tıbbi tavsiye değildir; ürün geliştiriyor ya da satın alıyorsanız mevzuat uzmanına danışın ve metinlerin güncel halini kontrol edin.

## Ne zaman cihaz sayılır

Ortak mantık şu: Yazılımın niteliğini kullanılan teknoloji değil, amaçlanan kullanım belirler. [Türkiye uygulamasını anlatan bir hukuk bürosu yazısına](https://hukukcularevi.com/tibbi-cihaz-yazilimlari-ne-zaman-tibbi-cihaz-sayilir/) göre kullanım amacı etiket, kullanım talimatı, tanıtım ve satış materyalleri ve klinik değerlendirmeden anlaşılıyor; tıbbi amaç tanı ve tedavinin yanında tahmin ve prognozu da kapsıyor. Yani yalnızca risk skoru üreten bir model de kapsam dışında kalmayabilir. Randevu, faturalama ya da salt depolama gibi işlevler ise kural olarak kapsam dışı. Bu yazı resmî metin değil, yorum niteliğinde; ayrıntı için ilgili yönetmelik ve kılavuzlar esas alınmalı.

## ABD: FDA ve değişiklik kontrol planı

Yapay zeka destekli yazılımların özelliği, piyasaya çıktıktan sonra güncellenmeleri. FDA'nın [PCCP rehberi](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/marketing-submission-recommendations-predetermined-change-control-plan-artificial) bu soruna yanıt veriyor. Sayfada 18 Ağustos 2025 itibarıyla güncel gösterilen nihai rehbere göre PCCP, pazarlama başvurusuna eklenen bir plan. Planlanan cihaz değişikliklerini, bu değişikliklerin geliştirilme, doğrulanma ve uygulanma yöntemini ve etkilerinin değerlendirmesini anlatıyor. FDA planı başvurunun parçası olarak inceliyor; onaylanan planın kapsamındaki değişiklikler her seferinde ayrı bir başvuru gerektirmeden yapılabiliyor. Rehber 510(k), De Novo ve PMA yollarıyla incelenen yapay zeka destekli cihazları kapsıyor.

Kamuya açık veri ise sınırlı kalabiliyor. [JAMA Network Open'da 2025'te yayımlanan bir çalışma](https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2833324), FDA'nın listesinde 31 Ağustos 2024 itibarıyla yer alan 903 yapay zeka destekli cihazı inceledi. Cihazların yüzde 76,6'sı radyoloji alanındaydı. Yaklaşık yüzde 56'sında klinik performans çalışması bildirilmişti; yüzde 24,1'i çalışma yapılmadığını belirtiyor, yüzde 19,9'u ise bu konuda bilgi vermiyordu. Cinsiyete özgü veri bildiren çalışmaların oranı yüzde 28,7, yaş alt grubu verenlerin oranı yüzde 23,2'ydi. Yazarlar herkese açık bilgilerin klinik genellenebilirliği tam değerlendirmeye çoğu zaman yetmediğini ve piyasa sonrası izlemenin önemini vurguluyor. Önyargı boyutu için [sağlıkta yapay zeka önyargısı ve eşitlik](/rehber/saglikta-yapay-zeka-onyargi-ve-esitlik/) rehberine bakın.

## AB: Yapay Zeka Yasası ve MDR birlikte

AB'de tıbbi cihazlar zaten MDR ve in vitro tanı tüzüğü (IVDR) kapsamında. Yapay zeka eklendiğinde ikinci bir katman devreye giriyor. Komisyonun yayımladığı MDCG 2025-6 sıkça sorulan sorular belgesini [RAPS'ın aktardığına göre](https://www.raps.org/resource/mdcg-guidance-clarifies-requirements-for-ai-produc.html) (belge 19 Haziran 2025 tarihli):

- Bir ürün, yapay zeka sistemi güvenlik bileşeniyse ya da kendisi tıbbi cihazsa ve MDR ya da IVDR kapsamında üçüncü taraf uygunluk değerlendirmesi gerekiyorsa Yapay Zeka Yasası'nda yüksek riskli sayılıyor.
- Yapay Zeka Yasası'nda yüksek riskli olmak, MDR ya da IVDR'de otomatik olarak yüksek riskli sınıfta olmak demek değil; belirleyici olan MDR/IVDR sınıflandırması.
- Üç düzenleme de ürün yaşam döngüsü boyunca sürekli risk yönetimi istiyor. Yapay Zeka Yasası ek olarak temel haklara yönelik riskleri, veri önyargısını ve sağlamlığı değerlendirmeyi ve performans izlemeyi getiriyor.
- Esaslı değiştirilen yüksek riskli ürün yeni uygunluk değerlendirmesi gerektiriyor; ilk değerlendirmede önceden belirlenip teknik dokümanda tanımlanan değişiklikler ise esaslı değişiklik sayılmıyor.

Bu son madde, FDA'nın PCCP yaklaşımına benzer bir mantık taşıyor. [Taylor Wessing'in değerlendirmesine](https://www.taylorwessing.com/en/international-life-sciences-newsletter/life-sciences-legal-lens-vol-2/update-ai-enabled-medical-devices-and-ivds-confirmed-as-high-risk) göre yapay zeka destekli tıbbi cihaz ve IVD'lerin yüksek riskli rejime girdiği artık netleşti, çünkü Omnibus uzlaşmasında MDR ve IVDR, Ek I'in A bölümünden B bölümüne taşınmadı; üreticiler iki rejimi paralel yürütmek zorunda. Aynı kaynağa göre yalnızca kullanıcıya yardım, kolaylık ya da kalite kontrol gibi güvenlik dışı işlevler için kullanılan yapay zeka, tehlikeye yol açmadıkça yalnızca düzenlenen bir cihazın içinde olduğu için yüksek riskli sayılmıyor.

Takvim değişti. [White & Case'e göre](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) Omnibus, 24 Temmuz 2026'da AB Resmî Jurnali'nde Tüzük (AB) 2026/1744 olarak yayımlandı ve 27 Temmuz 2026'da yürürlüğe girdi. Tek başına duran Ek III sistemleri için tarih 2 Aralık 2027, ürünlere gömülü Ek I sistemleri, yani tıbbi cihazlar için 2 Ağustos 2028. Taylor Wessing'e göre Komisyon, MDR/IVDR ile çakışan yükümlülükleri sınırlama yetkisi alabilir; böyle bir sınırlama kabul edilene kadar çifte uyum geçerli. Türkiye açısından AB çerçevesinin genel görünümü için [AB Yapay Zeka Yasası ve Türkiye](/rehber/ab-yapay-zeka-yasasi-ve-turkiye/) rehberine bakabilirsiniz.

## Türkiye: Tıbbi Cihaz Yönetmeliği ve TİTCK

Dokuz Eylül Üniversitesi Hukuk Fakültesi Dergisi'nde 2025'te yayımlanan [bir makaleye](https://dergipark.org.tr/tr/download/article-file/4392120) göre teşhis ve tedavide kullanılan yapay zeka sistemleri tıbbi cihaz niteliği taşıyor ve 2021'de yürürlüğe giren Tıbbi Cihaz Yönetmeliği ile İn Vitro Tanı Amaçlı Tıbbi Cihaz Yönetmeliği'ne tabi. Yönetmelikler teknolojiden bağımsız yazıldığı için yapay zeka tabanlı cihazlara da uygulanıyor. Makale iki önemli noktayı vurguluyor: Yönetmelikte yapay zekaya özgü bir kural yok ve yapay zekaya özel uyumlaştırılmış standart ya da ortak spesifikasyon da bulunmuyor.

Sınıflandırma tarafında hukuk bürosu yazısı ve makale aynı yöne işaret ediyor: Tanı ya da tedavi kararına bilgi sağlayan yazılım en az sınıf IIa; olası zararın ağırlığına göre IIb veya III olabiliyor ve IIa ile üzeri sınıflarda onaylanmış kuruluş değerlendirmesi gerekiyor. Makaleye göre piyasa öncesi uygunluk değerlendirmesinde onaylanmış kuruluşlar yetkili; piyasa sonrası denetim ve gözetimden ise Türkiye İlaç ve Tıbbi Cihaz Kurumu (TİTCK) sorumlu. Hukuk bürosu yazısına göre TİTCK hastane bünyesinde geliştirilen yazılımlar için de bilgi isteyebiliyor, denetleyebiliyor ve kullanımı kısıtlayabiliyor. Hastane içi yazılımın nasıl sınıflandırılacağı gibi ayrıntılarda resmî duyuruları ve TİTCK'yı esas alın.

Türkiye'deki genel tablo ve kamu çalışmaları için [Türkiye'de sağlıkta yapay zeka](/rehber/turkiyede-saglikta-yapay-zeka/) rehberine bakın.

## Hastane, hekim ve girişim için kontrol listesi

1. Ürünün kullanım amacı yazılı olarak ne? Tanı, izleme ya da tahmin içeriyorsa tıbbi cihaz statüsünü sorun.
2. Hangi ülkede, hangi sınıfta kayıtlı ve hangi kuruluş değerlendirmiş?
3. Hangi hasta gruplarında test edildi? Cinsiyet, yaş ve diğer alt gruplar için sonuçlar paylaşılıyor mu?
4. Model güncellendiğinde süreç nasıl işliyor? Önceden belgelenmiş bir değişiklik planı var mı?
5. Piyasa sonrası performans izleme ve olay bildirimi nasıl yapılıyor?
6. Hasta verisi nerede işleniyor? Bkz. [sağlık verisi ve yapay zeka gizlilik](/rehber/saglik-verisi-ve-yapay-zeka-gizlilik/).

Onay bir ürünün her hastanede iyi çalışacağını garanti etmez; ancak onay durumunu sormak, kanıtı istemek ve değişiklik yönetimini öğrenmek, alıcı kurumun elindeki en pratik denetim araçlarıdır.
