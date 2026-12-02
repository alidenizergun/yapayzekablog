---
title: "Yapay zeka ile e-posta pazarlaması: konu satırı, gönderim zamanı ve teslim edilebilirlik"
description: "E-posta pazarlamasında yapay zeka konu satırı, kişiselleştirme ve gönderim zamanında nasıl kullanılıyor? Gmail ve Yahoo gönderici kuralları, İYS onayı ve açılma oranı ölçümündeki tuzaklar bu rehberde."
date: 2026-12-02
summary:
  - "Yapay zeka konu satırı önerisi, kişiselleştirme ve gönderim zamanı seçiminde zaman kazandırır; ama bu araçlar genel verilere dayanır ve kendi kitlenizde test etmeniz gerekir."
  - "Gmail ve Yahoo, toplu gönderen için SPF, DKIM, DMARC, tek tıkla abonelikten çıkma ve düşük spam şikâyeti şartı koyuyor; yapay zekayla metin üretmek bu kuralları değiştirmiyor."
  - "Türkiye'de ticari e-posta için önceden onay ve İYS kaydı gerekiyor; yapay zeka aracına liste yüklemeden önce onay durumunu ve kişisel veri akışını kontrol edin."
level: Orta
topic: İş ve kariyer
terms: [uretken-yapay-zeka, istem, halusinasyon, makine-ogrenmesi]
sector: pazarlama
faq:
  - q: "Yapay zekayla yazılmış e-postalar spam klasörüne düşer mi?"
    a: "Gmail ve Yahoo'nun yayımladığı kurallar metnin nasıl üretildiğini değil; kimlik doğrulama, abonelikten çıkma kolaylığı ve spam şikâyet oranını esas alıyor. Önemli olan şikâyet oranını Google'a göre yüzde 0,30'un altında tutmak."
  - q: "Gönderim zamanı optimizasyonu her listede çalışır mı?"
    a: "Hayır. Mailchimp'in yardım sayfasına göre özellik Standard ve üstü planlarda, yeterli veri varsa ve otomatik olmayan e-postalarda çalışıyor. Klaviyo'nun keşif testleri için en az 12.000 alıcılık bir kitle gerekiyor."
  - q: "Türkiye'de e-posta listesine mesaj göndermek için onay gerekir mi?"
    a: "Ticari elektronik ileti yönetmeliğine göre kural olarak alıcıdan önceden onay alınır ve gönderici İYS'ye kayıtlı olmalıdır. Yönetmelikte onay gerektirmeyen bazı haller de sayılıyor; kendi durumunuz için Ticaret Bakanlığı kaynaklarına ve hukuk danışmanınıza bakın."
  - q: "Açılma oranına bakarak A/B testi kazananı seçmek doğru mu?"
    a: "Mailchimp'e göre Apple Mail önceden yüklemeyle açılmaları şişirebiliyor ve açılmaya dayalı A/B testleri yanıltıcı olabiliyor. Bunun yerine tıklama oranı ve dönüşüm gibi ölçütler öneriliyor."
sources:
  - title: "Google: Email sender guidelines"
    url: "https://support.google.com/a/answer/81126?hl=en-GB"
  - title: "Yahoo Sender Hub: Best practices"
    url: "https://senders.yahooinc.com/best-practices"
  - title: "Mailchimp: Subject Line Helper"
    url: "https://mailchimp.com/features/subject-line-helper/"
  - title: "Mailchimp: Use Send Time Optimization"
    url: "https://mailchimp.com/help/use-send-time-optimization/"
  - title: "Klaviyo: Smart Send Time"
    url: "https://help.klaviyo.com/hc/en-us/articles/360029794371"
  - title: "Mailchimp: Apple Mail Privacy Protection FAQ"
    url: "https://mailchimp.com/help/apple-privacy-faq"
  - title: "T.C. Ticaret Bakanlığı: İleti Yönetim Sistemi (İYS)"
    url: "https://ticaret.gov.tr/ic-ticaret/ticari-elektronik-iletiler/ileti-yonetim-sistemi-iys"
  - title: "Ticari İletişim ve Ticari Elektronik İletiler Hakkında Yönetmelik (Lexpera)"
    url: "https://www.lexpera.com.tr/mevzuat/yonetmelikler/ticari-iletisim-ve-ticari-elektronik-iletiler-hakkinda-yonetmelik"
---

E-posta, yapay zekanın pazarlamada en kolay yer bulduğu kanallardan biri: metin kısa, test etmek ucuz, sonuç hızlı ölçülüyor. Yine de bu kanalda iki sınır var. Birincisi posta kutusu sağlayıcılarının gönderici kuralları, ikincisi Türkiye'deki ticari elektronik ileti mevzuatı. Bu rehber yapay zekanın nerede işe yaradığını, nerede sınırlı kaldığını ve bu iki çerçevenin ne istediğini özetliyor. Metin hukuki görüş değildir; mevzuat konusunda belirsizlik varsa hukuk danışmanınıza başvurun. Genel e-posta yazımı için [yapay zeka ile e-posta yazma](/rehber/yapay-zeka-ile-e-posta-yazma/) rehberine de bakabilirsiniz.

## Konu satırı: öneri alın, sonucu kendi kitlenizde görün

Üretken yapay zeka bir konu satırı için on farklı açı önerebilir; bu, boş sayfayla başlamaktan hızlı. Pazarlama platformlarının kendi yardımcıları da var. Mailchimp'in [Subject Line Helper](https://mailchimp.com/features/subject-line-helper/) özelliği, yazarken uzunluk, noktalama, emoji kullanımı ve spam riski gibi beş alanı değerlendiriyor ve her hesapta ücretsiz sunuluyor.

Sınırı da aynı sayfa söylüyor: yardımcı genel verilere ve iyi uygulamalara dayanıyor, sizin kitlenizin davranışına değil. Sayfa, abonelerinizin gerçekte neye tepki verdiğini görmek için konu satırı testi yapmanızı öneriyor. Bu yüzden yapay zekanın ürettiği seçenekleri hipotez olarak görün: iki ya da üç aday seçin, listenizin bir bölümünde deneyin, sonucu kaydedin.

Pratik bir istem düzeni:

1. Hedefi ve kitleyi yazın (yeni üye, sepeti terk eden, eski müşteri gibi).
2. Marka sesini ve yasak ifadeleri (abartılı vaatler, kaynaksız indirim oranı) belirtin.
3. Karakter sınırı ve mobil görünüm gibi kısıtları ekleyin.
4. Çıktıdaki her iddiayı, örneğin "son 24 saat" ya da "ücretsiz kargo", gerçek kampanya koşullarıyla karşılaştırın.

İstem yazımı için [iyi istem nasıl yazılır](/rehber/iyi-istem-nasil-yazilir/) rehberi işinize yarar.

## Kişiselleştirme: ne kadarı yeterli?

Yapay zeka isim eklemenin ötesinde, segmente göre farklı açılış cümlesi ya da ürün vurgusu üretebilir. Ancak kişiselleştirme için müşteri verisini bir araca verdiğinizde bu veri bir kişisel veri işleme faaliyetine dönüşür. Hangi alanları (isim, satın alma geçmişi, konum) hangi araca aktardığınızı bilmeniz, aracın veriyi nerede işlediğini öğrenmeniz ve gerekirse alanları anonimleştirmeniz gerekir. Ayrıntı için [kişiselleştirme ve KVKK](/rehber/yapay-zeka-ile-kisisellestirme-ve-kvkk/) ile [KVKK ve yapay zeka araçları](/rehber/kvkk-ve-yapay-zeka-araclari/) rehberlerine bakın.

Bir de içerik doğruluğu sorunu var. Yapay zeka metni kampanyada olmayan bir indirim ya da yanlış bir tarih yazabilir (halüsinasyon). Gönderimden önce fiyat, tarih ve koşulları insan gözüyle kontrol edin; kaynaksız fiyat ya da oran yazmayın.

## Gönderim zamanı: veri varsa işe yarar

Gönderim zamanı optimizasyonu, her alıcı için en olası açma anını tahmin etmeye çalışır. Bu özelliğin koşulları platformdan platforma değişiyor:

- **Mailchimp:** [Yardım sayfasına](https://mailchimp.com/help/use-send-time-optimization/) göre Standard ve üstü planlarda var. Seçtiğiniz tarihten sonraki 24 saat içinde bir zaman seçiyor, gönderimin en az 48 saat önceden planlanması gerekiyor ve otomatik e-postalar için çalışmıyor. Yeterli veri yoksa başka bir gönderim seçeneğine geçmeniz gerekiyor.
- **Klaviyo:** [Smart Send Time](https://help.klaviyo.com/hc/en-us/articles/360029794371), her alıcıya kendi saat diliminde gönderiyor. Keşif ve odaklı testler için en az 12.000 alıcılık kitle gerekiyor; son dakika kampanyası, bayram ya da önemli marka günleri için önerilmiyor ve A/B testiyle birlikte kullanılamıyor.

Küçük bir listeniz varsa bu özellikler size açık olmayabilir. O durumda geçmiş gönderimlerinizin tıklama saatlerine bakmak ve birkaç hafta boyunca farklı saatleri denemek makul bir yoldur.

## Ölçüm tuzağı: açılma oranı

Gönderim zamanı ve konu satırı çoğunlukla "açılma" üzerinden değerlendirilir. Oysa Mailchimp'in [Apple gizlilik SSS'sine](https://mailchimp.com/help/apple-privacy-faq) göre Apple Mail, kişi e-postayı açmasa bile izleme pikselini önceden yüklüyor ve bu açılma sayılıyor. Sayfa bunun açılma oranını şişirdiğini, açılmaya dayalı A/B testlerinin yanıltıcı olabileceğini belirtiyor. Önerilen yaklaşım tıklama oranını karşılaştırmak, otomasyonları tıklama ya da satın almaya bağlamak ve tıklama, hemen çıkma, abonelikten çıkma, dönüşüm gibi göstergeleri birlikte izlemek.

Yani yapay zekayla üretilen on konu satırından hangisinin "kazandığını" yalnızca açılmaya bakarak söylemek riskli. Sonucu, e-postanın amacına bağlı bir davranışla (tıklama, satın alma) eşleştirin.

## Teslim edilebilirlik: Gmail ve Yahoo kuralları

Metni yapay zeka yazsa da insan yazsa da e-postanın gelen kutusuna ulaşması gönderici altyapısına bağlı. [Google'ın gönderici kurallarına](https://support.google.com/a/answer/81126?hl=en-GB) göre 1 Şubat 2024'ten itibaren Gmail'e gönderen herkes için şunlar gerekiyor:

- Her gönderim alan adı için SPF veya DKIM kurulumu.
- Geçerli ileri ve ters DNS kayıtları (PTR).
- E-posta iletiminde TLS kullanımı.
- Postmaster Tools'ta görünen spam oranının yüzde 0,3'ün altında tutulması.

Günde 5.000'den fazla ileti gönderenler için ek olarak SPF, DKIM ve DMARC kurulumu (DMARC politikası "none" olabilir), "From" alan adının SPF ya da DKIM alan adıyla uyumlu olması ve pazarlama iletilerinde tek tıkla abonelikten çıkma desteği ile gövdede görünür bir çıkış bağlantısı isteniyor. Google'ın iyi uygulama önerisi spam oranını yüzde 0,10'un altında tutmak.

[Yahoo'nun gönderici sayfası](https://senders.yahooinc.com/best-practices) benzer bir çerçeve çiziyor: toplu gönderenler için SPF ve DKIM, en az "p=none" DMARC politikası, çalışan bir List-Unsubscribe başlığı ve gövdede çıkış bağlantısı. Yahoo ayrıca abonelikten çıkma isteklerinin 2 gün içinde yerine getirilmesini bekliyor. Uygulamanın aşamalı yürütüldüğünü ve gereksinimlerin değişebileceğini de belirtiyor.

Bu kurallar metnin kim tarafından yazıldığına bakmıyor; şikâyet oranı, abonelikten çıkma kolaylığı ve kimlik doğrulama belirleyici. Metin üretmek kolaylaştı diye gönderim sıklığını artırmadan önce şikâyet oranınızı izleyin.

## Türkiye'de onay ve İYS

Türkiye'de ticari elektronik ileti, mevzuata göre alıcının önceden onayına bağlı. [Ticaret Bakanlığı](https://ticaret.gov.tr/ic-ticaret/ticari-elektronik-iletiler/ileti-yonetim-sistemi-iys), İleti Yönetim Sistemi'ni (İYS) ticari elektronik ileti onaylarının alınmasına ve ret hakkının kullanılmasına imkân tanıyan merkezi bir sistem olarak tanımlıyor. Yönetmelik metninin [Lexpera'daki özetine](https://www.lexpera.com.tr/mevzuat/yonetmelikler/ticari-iletisim-ve-ticari-elektronik-iletiler-hakkinda-yonetmelik) göre başlıca noktalar şunlar:

- Gönderici İYS'ye kayıtlı olmalı; İYS'de onayı olmayan alıcıya ileti gönderilemiyor.
- Onay kutusu önceden işaretli olamaz ve onay, bir mal ya da hizmetin sunulması için şart koşulamaz.
- Onayın ispatı hizmet sağlayıcıya ait.
- Alıcı gerekçe göstermeden reddedebilir; ret talebinden sonra 3 iş günü içinde gönderim durdurulmalı.
- Onay kayıtları 3 yıl saklanıyor.

Yönetmelikte onay gerektirmeyen bazı haller de sayılıyor (örneğin tacir ve esnaf alıcılar, ret hakkını kullanmadıkça). Kendi listenizin hangi kategoriye girdiğini yapay zekaya sormayın; Bakanlığın kaynaklarından ve bir hukukçudan doğrulayın.

## Nasıl başlamalı

1. Önce altyapıyı kontrol edin: SPF, DKIM, DMARC ve abonelikten çıkma başlıkları.
2. Listenizdeki onayların İYS ile uyumlu olduğundan emin olun.
3. Yapay zekayı konu satırı adayı, metin taslağı ve segment bazlı varyasyon için kullanın; gönderimden önce her iddiayı kontrol edin.
4. Testleri tıklama ve dönüşüm üzerinden okuyun, açılma oranını tek başına karar ölçütü yapmayın.
5. Müşteri verisini harici bir araca aktarmadan önce şirket içi kurallarınızı belirleyin; bunun için [şirket içi yapay zeka politikası](/rehber/sirket-ici-yapay-zeka-politikasi/) rehberi bir başlangıç noktası olabilir.

Özellik ve plan koşulları değişebilir; yukarıdaki bilgiler anılan sayfalara göredir.
