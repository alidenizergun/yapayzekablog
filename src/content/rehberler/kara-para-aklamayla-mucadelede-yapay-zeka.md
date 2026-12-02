---
title: "Kara para aklamayla mücadelede yapay zeka: şüpheli işlem izleme, yanlış alarmlar ve düzenleyici yaklaşım"
description: "Bankalar ve MASAK gibi kurumlar KYC ve kara para aklamayla mücadelede (AML) yapay zekayı nasıl kullanıyor? Yanlış alarm iddiaları, FATF yaklaşımı, kimlik doğrulama ve riskler tek rehberde."
date: 2026-12-02
summary:
  - "FATF makine öğrenmesini AML için en çok fayda sağlayan teknoloji sayıyor; ancak veri kalitesi, açıklanabilirlik ve insan denetimi şart koşuluyor."
  - "HSBC yanlış alarmlarda yüzde 60 azalma bildiriyor; bu rakam kurumun kendi beyanı ve ölçüm yöntemi paylaşılmıyor."
  - "MASAK, 2024 faaliyet raporunda bildirim kalitesini kontrol eden ve ilişki analizi yapan yapay zeka destekli sistemler kullandığını belirtiyor."
level: Orta
topic: Güvenlik ve gizlilik
terms: [makine-ogrenmesi, dogal-dil-isleme, aciklanabilir-yapay-zeka, deepfake, yapay-zeka-onyargisi]
sector: finans
faq:
  - q: "Yapay zeka şüpheli işlem bildirimini kendisi mi yapıyor?"
    a: "Kaynaklardaki uygulamalarda yapay zeka analize destek veriyor. FATF, belirli uyarılar ve yüksek riskli alanlar için insan incelemesinin sürmesini öneriyor. MASAK ise yapay zekayı, bildirimlerin kalitesini kontrol etmek ve ilişkileri analiz etmek için kullandığını belirtiyor."
  - q: "Yapay zeka yanlış alarmları ne kadar azaltıyor?"
    a: "Kesin bir oran vermek mümkün değil. HSBC kendi sisteminde yüzde 60 daha az yanlış alarm bildiriyor, ancak ölçüm yöntemi paylaşılmıyor. FATF ise makine öğrenmesinin yanlış alarmları azaltabildiğini söylüyor."
  - q: "Kimlik doğrulamada yapay zeka kullanmak yasal mı?"
    a: "MASAK, Ağustos 2023'te Genel Tebliğ'de değişiklik yaparak uzaktan kimlik doğrulamada yapay zeka kullanımına dair kurallar ekledi. Kuruluşunuzun uygulaması için güncel tebliğe ve hukuk danışmanınıza bakın."
  - q: "Deepfake kara para aklamayı nasıl etkiliyor?"
    a: "FATF'ın Ekim 2025'te onayladığı bir değerlendirme, suçluların üretken yapay zekadan ve deepfake'lerden yararlanabildiğini, deepfake'lerin siber dolandırıcılığı kolaylaştıracak ölçekte üretilebildiğini belirtiyor."
sources:
  - title: "FATF: Opportunities and Challenges of New Technologies for AML/CFT"
    url: "https://fatf-gafi.org/en/publications/Digitaltransformation/Opportunities-challenges-new-technologies-for-aml-cft.html"
  - title: "FATF: Opportunities and Challenges of New Technologies for AML/CFT (özet broşür)"
    url: "https://www.fatf-gafi.org/content/dam/fatf-gafi/brochures/opportunities-and-challenges-of-new-technologies-handout.pdf"
  - title: "FATF: Outcomes FATF Plenary, 22-24 October 2025"
    url: "https://www.fatf-gafi.org/en/publications/Fatfgeneral/outcomes-FATF-plenary-october-2025.html"
  - title: "HSBC: Harnessing the power of AI to fight financial crime (10 Haziran 2024)"
    url: "https://hsbc.com/news-and-views/views/hsbc-views/harnessing-the-power-of-ai-to-fight-financial-crime"
  - title: "FinCEN: Joint statement encouraging innovative industry approaches to BSA/AML compliance (3 Aralık 2018)"
    url: "https://www.fincen.gov/news/news-releases/treasurys-fincen-and-federal-banking-agencies-issue-joint-statement-encouraging"
  - title: "MASAK: 2023 Faaliyet Raporu"
    url: "https://ms.hmb.gov.tr/uploads/sites/12/2024/04/Faaliyet-Raporu-2023.pdf"
  - title: "Endeks24: MASAK yapay zekayla şüpheli işlemleri analiz ediyor (9 Mayıs 2025)"
    url: "https://www.endeks24.com/masak-yapay-zekayla-supheli-islemleri-analiz-ediyor"
  - title: "EBA: Special topic, artificial intelligence"
    url: "https://www.eba.europa.eu/publications-and-media/publications/special-topic-artificial-intelligence"
---

Kara para aklama ve terörün finansmanıyla mücadele (AML/CFT), bankaların ve diğer yükümlü kuruluşların en çok veri işleyen uyum alanlarından biri. Müşteriyi tanıma (KYC), işlem izleme ve şüpheli işlem bildirimi gibi adımlarda yapay zeka hem fırsat hem de yeni bir risk. Bu rehber, kullanım alanlarını, "yanlış alarm" iddialarının ne kadar güvenilir olduğunu ve düzenleyicilerin yaklaşımını kaynaklarla anlatıyor. Metin yatırım, hukuk veya uyum tavsiyesi değildir; kuruluşunuzdaki uygulamalar için mevzuata ve uyum danışmanınıza başvurun.

## Yapay zeka AML'de nerede kullanılıyor

Uluslararası standart belirleyici kuruluş FATF, Temmuz 2021 tarihli [yeni teknolojiler raporunda](https://fatf-gafi.org/en/publications/Digitaltransformation/Opportunities-challenges-new-technologies-for-aml-cft.html) AML/CFT önlemlerinin hızını, kalitesini ve verimliliğini artırabilecek teknolojileri inceliyor. Raporun [özet broşürüne](https://www.fatf-gafi.org/content/dam/fatf-gafi/brochures/opportunities-and-challenges-of-new-technologies-handout.pdf) göre incelenen teknolojiler arasında en büyük faydayı makine öğrenmesi sağlıyor. Başlıca kullanım alanları şöyle sıralanıyor:

- **Kimlik doğrulama:** Biyometri ve canlılık testi gibi yapay zeka destekli yöntemler.
- **Davranış ve işlem analizi:** Benzer davranış gösteren müşterileri gruplayarak uyarıları şüpheli örüntülere odaklamak.
- **Mevzuat güncellemelerini taramak:** Düzenleme değişikliklerini taramak ve ayıklamak.
- **Otomatik raporlama:** Denetçilere ayrıntılı verinin toplu biçimde sunulması.

Avrupa Bankacılık Otoritesi'nin (EBA) [üretken yapay zeka verilerine](https://www.eba.europa.eu/publications-and-media/publications/special-topic-artificial-intelligence) göre bankaların yaklaşık yüzde 10'u üretken yapay zekayı AML/CFT ve müşteri profilleme ya da kümeleme için test ediyor. Bu veriler 2024 baharı anketine dayanıyor ve kullanım henüz deneme aşamasında.

## KYC ve kimlik doğrulama

Müşteriyi tanıma adımında yapay zeka en çok uzaktan kimlik doğrulamada görünüyor. FATF, biyometri ve canlılık testi gibi yapay zeka destekli yöntemleri anıyor ve daha sağlam bir müşteri tanımlaması için resmi kimliğin biyometriyle birlikte kullanıldığı karma yaklaşımları değerlendirmeyi öneriyor. Doğal dil işleme ve benzeri yöntemler eksik ya da belirsiz girdileri işleyebilse de FATF, belirli uyarılar ve yüksek riskli alanlar için bunların insan incelemesi içermesi gerektiğini söylüyor. Raporun bir başka tespiti de teknolojiyi benimseme hızının eşit olmaması: büyük kurumlar küçük paydaşlardan, bazı ülkeler de diğerlerinden hızlı ilerliyor.
## Yanlış alarm sorunu ve rakamların değeri

İşlem izlemenin klasik sorunu, kural tabanlı sistemlerin çok sayıda alarm üretmesi ve bunların çoğunun masum işlem çıkması. FATF, makine öğrenmesinin yanlış alarmları azaltıp karmaşık vakaları ayırt etmeye yardımcı olabileceğini, böylece personelin daha zor analizlere zaman ayırabileceğini söylüyor.

Kurum örneği olarak HSBC öne çıkıyor. Finansal suçlarla mücadele sorumlusu Jennifer Calvery'nin [10 Haziran 2024 tarihli yazısına](https://hsbc.com/news-and-views/views/hsbc-views/harnessing-the-power-of-ai-to-fight-financial-crime) göre banka ayda yaklaşık 980 milyon işlemi tarıyor. Google ile birlikte geliştirilen sistem 2021'de pilot olarak başlamış ve Google bunu 2023'te sektöre sunmuş. Banka, eski yönteme kıyasla 2 ila 4 kat daha fazla finansal suç tespit ettiğini ve yanlış alarmlarda yüzde 60 azalma sağladığını, milyonlarca hesaptaki milyarlarca işlemin analizinin haftalardan günlere indiğini bildiriyor.

Bu rakamları dikkatle okuyun: hepsi bankanın kendi beyanı. Yazıda karşılaştırma tabanı, dönem ya da ölçüm yöntemi verilmiyor ve alarm sayısındaki düşüş sayısal olarak belirtilmiyor. Dolayısıyla "yapay zeka yanlış alarmları yüzde 60 azaltır" gibi genelleme yapılamaz. Kendi kurumunuzda sonuç, verinizin kalitesine ve mevcut kurallarınıza bağlı olarak çok farklı çıkabilir.

## Düzenleyici yaklaşım

FATF yeni teknolojilerin sorumlu ve risk temelli kullanılmasını öneriyor. Raporun önerileri arasında şunlar var:

- Teknolojiyi orantılı ve risk temelli benimsemek, finansal kapsayıcılık, veri koruma ve mahremiyetle dengelemek.
- Araçların etkinliğini sürekli değerlendirmek ve amacına ulaşmayanları yeniden ayarlamak.
- İnsan denetimini sürdürmek ve kapasiteye yatırım yapmak.
- Teknoloji tarafsız, çıktı odaklı politikalar benimsemek.

FATF ayrıca denetim otoritelerine teknoloji denemeleri, hızlandırıcılar ve inovasyon merkezleri gibi araçlarla araçları test etmeyi öneriyor. Rapor engelleri de sıralıyor: doğru, yüksek kaliteli ve açıklanabilir veri olmadan teknoloji etkinliği artıramıyor; açıklanabilirlik konusunda uzmanlık sınırlı; finansal dışlanma, mahremiyet ve teknolojiye aşırı güven gibi istenmeyen sonuçlar ortaya çıkabiliyor. FATF belirli teknolojileri veya sağlayıcıları onaylamadığını da belirtiyor. Açıklanabilirliğin neden önemli olduğu için [açıklanabilir yapay zeka](/sozluk/aciklanabilir-yapay-zeka/) maddesine bakabilirsiniz.

ABD'de FinCEN ile federal bankacılık denetçileri, 3 Aralık 2018'de ortak bir açıklama yaptı. [Açıklamaya](https://www.fincen.gov/news/news-releases/treasurys-fincen-and-federal-banking-agencies-issue-joint-statement-encouraging) göre kurumlar yeni yaklaşımları değerlendirmeye teşvik ediliyor ve yenilikçi pilot programların tek başına denetim eleştirisine yol açmaması gerektiği belirtiliyor. Açıklama yapay zekadan ayrıca söz etmiyor; genel olarak yeni teknolojiler ve yöntemler için geçerli.

## Türkiye'de MASAK ve yükümlüler

Mali Suçları Araştırma Kurulu (MASAK), [2023 Faaliyet Raporu'na](https://ms.hmb.gov.tr/uploads/sites/12/2024/04/Faaliyet-Raporu-2023.pdf) göre Ağustos 2023'te 19 Sıra No'lu Genel Tebliğ'de değişiklik yaptı. Değişiklik uzaktan kimlik doğrulamayı tüzel kişilere genişletti, kişiler için asgari standartları belirledi ve bu süreçte yapay zeka kullanımına dair kurallar ekledi.

MASAK'ın kendi çalışmasına gelince, [Endeks24'ün](https://www.endeks24.com/masak-yapay-zekayla-supheli-islemleri-analiz-ediyor) aktardığına göre kurum 2024 faaliyet raporunda doğal dil işleme ve makine öğrenmesine dayalı, yapay zeka destekli analiz sistemlerini kullanmaya başladığını belirtti. Amaç, şüpheli işlem bildirimlerinin kalitesini artırmak ve analizleri hızlandırmak; ayrıca kişiler, şirketler, işlemler ve varlıklar arasındaki ilişkileri haritalamak için ağ analizine yapay zeka entegre edilmiş. Aynı haberde 2024'te 558.595 şüpheli işlem bildiriminin alındığı ve bunların yaklaşık yüzde 81'inin analiz edildiği yazıyor. En çok bildirimi bankalar yapıyor; onları ödeme ve elektronik para kuruluşları ile kripto varlık hizmet sağlayıcıları izliyor. Bu rakamların yapay zekayla ne kadar ilişkili olduğu kaynakta ayrıca gösterilmiyor; yani rakamları yapay zekanın başarısı olarak okumayın.

## Yeni risk: yapay zekanın suçlular tarafından kullanımı

Yapay zeka yalnızca savunma tarafında değil. FATF, [22-24 Ekim 2025 genel kurulunda](https://www.fatf-gafi.org/en/publications/Fatfgeneral/outcomes-FATF-plenary-october-2025.html) yapay zeka ve deepfake'lere ilişkin bir ufuk taramasını onayladı. Değerlendirmeye göre suçlular üretken yapay zekadan ve yapay zeka ajanlarından yararlanabiliyor; deepfake'ler siber dolandırıcılığı mümkün kılacak ölçekte geliştirilebiliyor. Çalışmanın amacı, kamu ve özel sektörü yapay zeka ve deepfake kaynaklı mevcut ve olası kara para riskleri konusunda uyarmak; ülke ve özel sektör vaka çalışmalarının da eklenmesi planlanıyor. Bu, kimlik doğrulama süreçlerini de zorlayan bir gelişme olarak okunabilir. Tüketici tarafı için [yapay zeka ile finansal dolandırıcılık](/rehber/yapay-zeka-ile-finansal-dolandiricilik/) rehberine bakabilirsiniz.

## Uygulamada dikkat edilecekler

1. **Veri kalitesinden başlayın:** FATF'ın vurguladığı gibi, kötü veriyle model etkinliği artıramaz.
2. **Alarmın nedenini kaydedin:** Analistin bir uyarıyı neden kapattığını ya da yükselttiğini açıklayabilmesi gerekir.
3. **İnsan incelemesini koruyun:** Özellikle yüksek riskli müşteri ve alarmlarda.
4. **Etkiyi ölçün ve ayarlayın:** Kurum kendi yanlış alarm ve yakalama oranlarını önce-sonra karşılaştırmalı.
5. **Dışlanma ve önyargıyı izleyin:** Belirli müşteri gruplarının orantısız biçimde işaretlenmesi riskine karşı [yapay zeka önyargısı](/sozluk/yapay-zeka-onyargisi/) kontrolleri koyun.

Genel bankacılık uygulamaları için [bankacılıkta yapay zeka](/rehber/bankacilikta-yapay-zeka/), düzenleme tablosu için [finans sektöründe yapay zeka düzenlemeleri](/rehber/finans-sektorunde-yapay-zeka-duzenlemeleri/) rehberlerine de göz atabilirsiniz.
