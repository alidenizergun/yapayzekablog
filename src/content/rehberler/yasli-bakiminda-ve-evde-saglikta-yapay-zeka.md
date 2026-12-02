---
title: "Yaşlı bakımında ve evde sağlıkta yapay zeka: düşme tespiti, uzaktan izleme, sosyal robotlar ve mahremiyet"
description: "Evde yaşlı bakımında yapay zeka düşme tespiti, uzaktan izleme ve arkadaşlık robotlarıyla kullanılıyor. Kanıtların gücünü, laboratuvar ile gerçek hayat arasındaki farkı, mahremiyet ve etik risklerini kaynaklarla anlatan rehber."
date: 2026-12-02
summary:
  - "Düşme tespiti derlemelerinde ortalama doğruluk yüzde 90 civarında; ancak çalışmaların çoğu simüle düşmelerle yapılıyor ve gerçek düşmelerde başarı belirgin biçimde düşebiliyor."
  - "Sosyal robotlarla ilgili iddialar farklı güçte: New York'taki bir pilotta yüzde 95 yalnızlık azalması bildirildi ama yöntem paylaşılmadı; Japonya'daki randomize bir çalışmada ise 4 haftada küçük bir düşüş ölçüldü."
  - "Kamera ve sensörlerle izleme, mahremiyet, onur ve özerklik sorunları doğuruyor; aile ve bakım verenler bu araçları yaşlının bilgisi ve rızasıyla seçmeli."
level: Başlangıç
topic: Güvenlik ve gizlilik
terms: [yapay-zeka, bilgisayarli-goru, sohbet-botu, yapay-zeka-onyargisi]
sector: saglik
faq:
  - q: "Yapay zekalı düşme algılama sistemleri güvenilir mi?"
    a: "Bir derlemede 80 çalışmada ortalama doğruluk yaklaşık yüzde 90 bulundu; ancak yöntemlerin yüzde 63,5'i özel veri setlerinde test edilmişti ve çoğu simüle düşme kullanıyordu. Gerçek düşmelerle yeniden test edilen 13 yaklaşımda başarı belirgin biçimde düşmüştü."
  - q: "Sosyal robotlar yalnızlığı azaltıyor mu?"
    a: "Kanıt sınırlı. Japonya'da 68 kişilik randomize bir çalışmada robot grubunda yalnızlık puanı kontrole göre 3,1 puan daha fazla düştü; ancak çalışma 4 haftalık, küçük ve katılımcılar kör değildi. Depresyonda anlamlı fark bulunmadı."
  - q: "Evde kamera ile izleme yaşlının mahremiyetini zedeler mi?"
    a: "Zedeleyebilir. Düşme tespiti derlemesinin yazarları özellikle kamera tabanlı sistemlerde mahremiyet kaygılarının giderilmesi gerektiğini söylüyor. Klinisyenlerle yapılan çalışmalarda da izlenme hissi, onur ve damgalanma önemli endişeler arasında."
  - q: "Demanslı biri için robot arkadaşlık uygun mu?"
    a: "Bir etik derlemesi, özellikle insan ya da hayvan görünümlü robotlarda ve demansı olanlarda, var olmayan bir bağ konusunda yanıltma riskini işaret ediyor. Karar bakım ekibi ve aile ile birlikte verilmeli."
sources:
  - title: "Gorce, Jacquier-Bret: Fall Detection in Elderly People, a systematic review of AAL and smart-home technology performance (Sensors, 2025)"
    url: "https://mdpi.com/1424-8220/25/21/6540"
  - title: "Broadley ve ark.: Methods for the Real-World Evaluation of Fall Detection Technology, a Scoping Review (Sensors, 2018)"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6068511"
  - title: "NYSOFA: ElliQ rollout shows 95% reduction in loneliness (1 Ağustos 2023)"
    url: "https://aging.ny.gov/news/nysofas-rollout-ai-companion-robot-elliq-shows-95-reduction-loneliness"
  - title: "Murayama, Takase: Digital Social Robots and Loneliness Among Community-Dwelling Older Adults in Japan, randomized controlled trial (JMIR Aging, 2025)"
    url: "https://aging.jmir.org/2025/1/e74422/XML"
  - title: "Leineweber ve ark.: Ethical Aspects of the Use of Social Robots in Elderly Care, a Systematic Qualitative Review"
    url: "https://arxiv.org/pdf/2505.09224"
  - title: "Dermody ve ark.: Factors Affecting Clinician Readiness to Adopt Smart Home Technology for Remote Health Monitoring (JMIR Aging, 2024)"
    url: "https://aging.jmir.org/2024/1/e64367/XML"
  - title: "UNDP: Yaşlanan bir Toplumda Bakımın Dönüştürücü Gücü, Yaşlılar İçin Bakım Sistemlerinde ve Hizmetlerinde Dijitalleşme (Ocak 2026)"
    url: "https://www.undp.org/tr/node/565216"
---

Yaşlı bir yakınına evinde bakan aileler, ev bakımı hizmetleri ve bakım merkezleri için yapay zeka şu üç vaatle geliyor: Düştüğünde fark etsin, sağlık değişimini erken yakalasın, yalnızlığı hafifletsin. Bu rehber, her vaadin arkasındaki kanıtı, sınırlarını ve mahremiyet ile etik bedelini kaynaklarla özetliyor. Metin tıbbi tavsiye değildir; bir yakınınızın sağlığı ve bakımı için hekimine ve bakım ekibine danışın, acil durumlarda acil yardım hizmetlerini arayın.

## Düşme tespiti: laboratuvar ile gerçek hayat

Düşme tespiti en çok anılan uygulamalardan biri: giyilebilir cihazlar, ortam sensörleri ve kameralar kullanılıyor. [Sensors dergisinde 2025'te yayımlanan bir sistematik derleme](https://mdpi.com/1424-8220/25/21/6540) 80 çalışmada ortalama doğruluğun tüm sensör türlerinde yaklaşık yüzde 90 olduğunu bildirdi. Hibrit sistemler (giyilebilir ile ortam sensörü birlikte) yaklaşık yüzde 94,6, ortam sensörleri yüzde 92,6, giyilebilirler yüzde 91,1 doğruluğa ulaştı. Derin öğrenme yöntemleri ortalama yüzde 93,7 ile makine öğrenmesinin (yüzde 88,2) önündeydi.

Bu rakamlar kulağa iyi geliyor, ancak derlemenin kendi uyarıları var: Yöntemlerin yaklaşık yüzde 63,5'i özel veri setlerinde test edilmiş, birçok veri setinde düşmeler simüle edilmiş ve bunlar yaşlıların gerçek düşmelerini ve sağlık durumlarını yansıtmayabilir. Bazı çalışmalarda eğitim ve test verisinin örtüşmesi sonuçları şişirebilir. [2018 tarihli bir tarama](https://pmc.ncbi.nlm.nih.gov/articles/PMC6068511) benzer bir sorunu daha net gösteriyor: Sistemlerin çoğu genç ve sağlıklı yetişkinlerin simüle düşmeleriyle test ediliyordu; gerçek düşmelerle yeniden denenen 13 yaklaşımın performansı belirgin biçimde azaldı.

Pratik sonuç: Bir ürünün "yüzde 99 doğruluk" iddiasını, hangi veriyle ve kimlerle test edildiğini öğrenmeden değerlendirmeyin. Unutulan ya da şarjı biten bir giyilebilir cihaz ya da önü kapanan bir sensör, derlemeye göre kaçırılan düşme ve yanlış alarm sayısını artırabilir. Cihaz hiç alarm vermese bile yaşlının düzenli kontrol edilmesi ve acil durumda ulaşabileceği bir yöntemin bulunması gerekir. Giyilebilir cihazların genel sınırları için [giyilebilir cihazlar ve yapay zeka](/rehber/giyilebilir-cihazlar-ve-yapay-zeka/) rehberine bakabilirsiniz.

## Uzaktan izleme ve akıllı ev sensörleri

Akıllı ev sistemleri ilaç alımını, kapı kullanımını, gece hareketini, düşmeleri ve yataktan kalkmayı izleyebiliyor. JMIR Aging'de 2024'te yayımlanan, 27 çalışmayı kapsayan bir [sistematik derleme](https://aging.jmir.org/2024/1/e64367/XML) bunu klinisyenlerin gözünden inceledi. Klinisyenler daha erken sağlık değişimi tespiti, hastayla daha iyi ilişki, hasta ve ailesi için gönül rahatlığı ve bakım hizmetlerinde daha az yük gibi faydalar görüyordu. Endişeleri ise iş yükünün artması, yetersiz eğitim, sensör verisini kimin yorumlayacağının belirsizliği ve verilere dayalı kararlarda mesleki sorumlulukla ilgiliydi. Klinisyenler ayrıca izlemenin, hastada izleniyormuş hissi gibi sıkıntılara yol açabileceğinden ve teknolojinin kişi merkezli olmayabileceğinden çekiniyordu. Yazarlar, kanıt tabanının daha sağlam yöntem ve raporlamaya ihtiyaç duyduğunu belirtiyor.

Bu tablo ailelere de bir şey söylüyor: Sensör yalnızca veri üretir; birinin bu veriyi izlemesi, yorumlaması ve gerektiğinde harekete geçmesi gerekir. Alarmı kimin alacağı, gece yarısı ne olacağı ve kimin sorumlu olduğu baştan belirlenmeli.

## Sosyal robotlar ve arkadaşlık

Konuşan, hatırlatma yapan ve etkinlik öneren robotlar yalnızlığa çare olarak tanıtılıyor. Kanıt iki uçta:

- New York Eyalet Yaşlanma Ofisi (NYSOFA), ElliQ robotunun üreticisi Intuition Robotics ile birlikte yayımladığı [basın açıklamasında](https://aging.ny.gov/news/nysofas-rollout-ai-companion-robot-elliq-shows-95-reduction-loneliness) bir yıl içinde 800'den fazla kişiye ulaşan pilot için yalnızlıkta yüzde 95 azalma bildirdi. Açıklama bu oranın nasıl ölçüldüğünü, başlangıç düzeyini ya da karşılaştırma grubu olup olmadığını anlatmıyor. Üreticinin de ortak yayıncı olduğu bu tür veriler, bağımsız bir çalışma yerine geçmez.
- Murayama ve Takase'nin [JMIR Aging'deki randomize çalışmasında](https://aging.jmir.org/2025/1/e74422/XML) Japonya'da yalnız yaşayan, 65 yaş ve üzeri 73 kişi robotlu ve robotsuz gruba ayrıldı. Dört haftalık süreçte yalnızlık puanı (UCLA, 20 madde) robot grubunda 41,2'den 37,4'e, kontrol grubunda 39,3'ten 38,9'a düştü; gruplar arası fark 3,1 puandı. Depresyonda anlamlı fark yoktu. Yazarlar katılımcıların kör olmadığını, örneklemin küçük olduğunu, yüzde 94'ünün kadın olduğunu, robotun insan operatör yardımıyla çalıştığını ve çalışmanın SECOM tarafından finanse edildiğini belirtiyor.

Özetle: Robot bazı insanlara iyi gelebiliyor, ama "yalnızlığı çözüyor" demek için kanıt yetersiz. Robot, aile ziyaretinin, komşuluğun ve toplum etkinliklerinin yerine geçecek bir araç değil, onları tamamlayacak bir destek olarak görülmeli. Duygusal destek arayışında sohbet botlarının riskleri için [ruh sağlığında yapay zeka sohbet botları](/rehber/ruh-sagliginda-yapay-zeka-sohbet-botlari/) rehberine de göz atın.

## Mahremiyet, özerklik ve onur

Potsdam Üniversitesi'nden araştırmacıların 248 yayını inceleyen [sistematik niteliksel derlemesi](https://arxiv.org/pdf/2505.09224) yaşlı bakımında sosyal robotların etik boyutlarını ele alıyor. Başlıca temalar:

- **Mahremiyet:** Sağlık verisi toplama ve izleme temel kaygı; bazı kaynaklara göre robot, insan bakıcıdan daha az müdahaleci de olabilir.
- **Özerklik:** Robotlar bilgilendirilmiş karar vermeyi zorlaştırabilir ve bağımlılığı artırabilir.
- **Yanıltma:** Var olmayan bir ilişki ya da bağ izlenimi, özellikle insan ya da hayvan görünümlü robotlarda ve demansı olanlarda risk. Kazançlar için yanıltmanın kabul edilebilir olup olmadığı derlemede çözülmemiş bir soru.
- **Onur:** Damgalanma, çocuklaştırma ve utanç duygusu gibi kaygılar dolaylı olarak öne çıkıyor.

Veri tarafında kamera, ses ve sensör kayıtlarının nerede tutulduğu, kimlerin eriştiği ve ne kadar saklandığı önem taşır. Ayrıntılar için [sağlık verisi ve yapay zeka gizlilik](/rehber/saglik-verisi-ve-yapay-zeka-gizlilik/) rehberine bakın.

## Türkiye için not

UNDP'nin Ocak 2026'da yayımladığı [Yaşlanan bir Toplumda Bakımın Dönüştürücü Gücü](https://www.undp.org/tr/node/565216) raporu, Türkiye'de yaşlılar için bakım sistemlerinde dijitalleşmeyi, tele-bakım, yapay zeka destekli çözümler ve akıllı ev teknolojilerini karşılaştırmalı örneklerle ele alıyor ve hak temelli bir yaklaşım ile ulusal dijital bakım altyapısının güçlendirilmesini öneriyor. Bu rapor politika önerisi niteliğinde; Türkiye'deki yaygın bir yapay zeka bakım uygulamasının sonuçlarını göstermiyor. Daha geniş tablo için [Türkiye'de sağlıkta yapay zeka](/rehber/turkiyede-saglikta-yapay-zeka/) rehberine bakın.

## Aileler ve bakım verenler için kontrol listesi

1. **Rıza:** Yaşlı kişi izlemeyi biliyor ve kabul ediyor mu? Kamera ya da mikrofon hangi odalarda var?
2. **Alarm zinciri:** Uyarıyı kim alıyor, kaç dakikada yanıt veriliyor, yanıt veremezse yedek kim?
3. **Kanıt:** Ürün gerçek düşmelerle, yaşlı kullanıcılarla ve bağımsız olarak test edildi mi?
4. **Veri:** Kayıtlar nerede, ne kadar süre tutuluyor, kimlerle paylaşılıyor, istendiğinde silinebiliyor mu?
5. **İnsan teması:** Teknoloji ziyaretlerin ve konuşmaların yerini mi alıyor, yoksa onlara zaman mı açıyor?
6. **Çıkış:** Kişi rahatsız olursa sistem kapatılabiliyor mu?

Yapay zeka evde bakımda gerçek bir destek olabilir, ancak laboratuvardaki başarı ev ortamında aynen geçerli olmayabilir ve izleme, kişinin onurunu ve özerkliğini koruduğu ölçüde yararlıdır.
