---
title: "Muhasebe ve denetimde yapay zeka: örneklemeden tam veri analizine, denetçinin yeni rolü"
description: "Yapay zeka muhasebe kayıtlarının kontrolünde ve denetimde nasıl kullanılıyor? E-fatura ve e-defter bağlamı, tam veri analizi, PCAOB ile FRC yaklaşımı ve denetçinin sorumluluğu bu rehberde."
date: 2026-12-02
summary:
  - "Denetimde yapay zeka şimdilik daha çok idari işlerde, araştırmada ve kural tabanlı toplu testlerde kullanılıyor; denetçinin sorumluluğu değişmiyor."
  - "Tam veri analizi, örnek yerine tüm kayıtların test edilmesi demek; ancak veri hazırlığı ve araçların doğrulanması ciddi emek istiyor."
  - "Türkiye'de e-fatura ve e-defter kayıtların elektronik ortamda tutulmasını sağlıyor; Gelir İdaresi de bazı işlemlerde otomasyona geçti."
level: Başlangıç
topic: İş ve kariyer
terms: [uretken-yapay-zeka, halusinasyon, makine-ogrenmesi]
sector: finans
faq:
  - q: "Yapay zeka denetçinin yerini alıyor mu?"
    a: "Kaynaklara göre hayır. İngiltere'deki denetim düzenleyicisi FRC, yapay zeka araçları kullanılsa da denetim kalitesinden insanların, yani firmaların ve sorumlu denetçilerin sorumlu olduğunu vurguluyor."
  - q: "Tam veri analizi örneklemeyi tamamen ortadan kaldırır mı?"
    a: "Kaynaklar bunu iddia etmiyor. Tam veri analizinin yalnızca veri kalitesi yeterliyse çalıştığı ve araçların doğrulanması gerektiği belirtiliyor."
  - q: "Türkiye'de e-defter tutmak zorunlu mu?"
    a: "Belirli mükellefler için zorunlu. TÜRMOB'un açıklamasına göre e-Fatura kullanmak zorunda olanlar ve Türk Ticaret Kanunu'nun 397. maddesinin dördüncü fıkrası uyarınca bağımsız denetime tabi şirketler bunlar arasında. Eşikler değişebildiği için güncel durumu Gelir İdaresi Başkanlığı'ndan kontrol edin."
  - q: "Muhasebe verisini genel bir yapay zeka asistanına yükleyebilir miyim?"
    a: "PCAOB'un görüştüğü firmalar veri gizliliği ve güvenliğini yakın gözetim gerektiren riskler arasında sayıyor. Müşteri verisini yüklemeden önce şirket politikanızı, sözleşmeyi ve KVKK yükümlülüklerinizi kontrol edin."
sources:
  - title: "PCAOB: Staff shares observations from outreach on use of generative AI in audits and financial reporting (22 Temmuz 2024)"
    url: "https://pcaobus.org/news-events/news-releases/news-release-detail/pcaob-staff-shares-observations-from-outreach-on-use-of-generative-artificial-intelligence-in-audits-and-financial-reporting"
  - title: "FRC: Landmark guidance providing clarity to audit profession on the uses of AI (26 Haziran 2025)"
    url: "https://www.frc.org.uk/news-and-events/news/2025/06/frc-publishes-landmark-guidance-providing-clarity-to-audit-profession-on-the-uses-of-ai/"
  - title: "FRC: Innovative new guidance supports audit firm adoption of emerging AI technologies (30 Mart 2026)"
    url: "https://www.frc.org.uk/news-and-events/news/2026/03/innovative-new-guidance-supports-audit-firm-adoption-of-emerging-ai-technologies/"
  - title: "Accountancy Age: The end of sampling? Why UK audit can embrace full-population testing"
    url: "https://accountancyage.com/2025/11/12/the-end-of-sampling-why-uk-audit-can-embrace-full-population-testing/"
  - title: "Deloitte Hollanda: From sample to full population examination"
    url: "https://www.deloitte.com/nl/en/Industries/financial-services/perspectives/from-sample-to-full-population-examination.html"
  - title: "TÜRMOB: E-Dönüşüm sık sorulan sorular (e-Fatura ve e-Defter)"
    url: "https://www.turmob.org.tr/e-donusum/faq"
  - title: "Capital: Bakanlık duyurdu, vergi işlemlerinde yapay zeka dönemi (17 Ağustos 2025)"
    url: "https://www.capital.com.tr/haberler/tum-haberler/bakanlik-duyurdu-vergi-islemlerinde-yapay-zeka-donemi"
---

Muhasebe ve denetim, kural ve kayıtla çalışan işler olduğu için yapay zekanın en çok konuşulduğu alanlardan biri. Bu rehber, hangi işlerde kullanıldığını, Türkiye'deki e-fatura ve e-defter düzeninin bu tabloya nasıl bağlandığını, "örnekleme yerine tüm kayıtları test etme" fikrinin ne anlama geldiğini ve düzenleyicilerin denetçiden ne beklediğini kaynaklarıyla anlatıyor. Metin yatırım, vergi veya hukuk tavsiyesi değildir; kendi işinizdeki kararlar için meslek kurallarına ve güncel mevzuata bakın.

## Türkiye bağlamı: e-fatura, e-defter ve vergi idaresi

[TÜRMOB'un açıklamasına](https://www.turmob.org.tr/e-donusum/faq) göre e-Fatura yeni bir belge türü değil; kâğıt faturayla aynı hukuki niteliğe sahip. e-Defter ise yasal defterlerin elektronik karşılığı ve bütünlüğü elektronik imza ya da mali mühürle güvence altına alınıyor. Aynı kaynağa göre e-Fatura kullanmak zorunda olanlar ile Türk Ticaret Kanunu'nun 397. maddesinin dördüncü fıkrası uyarınca bağımsız denetime tabi şirketler e-Defter kullanmak zorunda; elektronik defterlerin saklama süresi 1 Ocak 2020'den itibaren en az 10 yıl. Zorunluluk eşikleri zamanla değiştiği için güncel koşulları Gelir İdaresi Başkanlığı'ndan (GİB) kontrol edin.

GİB tarafında da otomasyon artıyor. [Capital'in aktardığı duyuruya](https://www.capital.com.tr/haberler/tum-haberler/bakanlik-duyurdu-vergi-islemlerinde-yapay-zeka-donemi) göre Hazine ve Maliye Bakanlığı ile GİB, bazı düzeltme fişlerini ve vergi ceza ihbarnamelerini robotik süreç otomasyonuyla insan müdahalesi olmadan üretmeye başladı. Aynı haberde 2024'te 17,8 milyar elektronik belge düzenlendiği ve defter tutmak zorunda olan yaklaşık 4 milyon mükellefin e-Defter ile Defter Beyan Sistemi'ni kullandığı belirtiliyor. Bakan Mehmet Şimşek'in, mükelleflerin özelge taleplerini hızlı ve doğru yanıtlamak için yapay zekanın değerlendirildiğini söylediği de aktarılıyor. Bu, hazır bir uygulamadan çok bir çalışma yönü.

Bu tablonun muhasebeciler için pratik anlamı şu: belgeler elektronik ortamda ve belirli biçimlerde tutuldukça, kayıtlar üzerinde otomatik kontrol yapmanın önündeki en büyük engel olan veri hazırlığı kolaylaşabilir. Bu bir çıkarımdır; kaynaklar e-dönüşümün yapay zeka kullanımını doğrudan artırdığını söylemiyor.

## Hangi işlerde kullanılıyor

Kaynaklar, uygulamanın henüz geniş ve derin olmadığını gösteriyor. ABD'de denetim firmalarını denetleyen PCAOB'un [22 Temmuz 2024 tarihli yayınına](https://pcaobus.org/news-events/news-releases/news-release-detail/pcaob-staff-shares-observations-from-outreach-on-use-of-generative-artificial-intelligence-in-audits-and-financial-reporting) göre görüşülen denetim firmaları üretken yapay zekayı şimdilik ağırlıklı olarak idari işlerde ve araştırmada kullanıyor. Denetimin planlama ve uygulama aşamalarında da potansiyel görüyorlar. Halka açık şirketlerde ise muhasebe ve finansal raporlama kullanımı, operasyonel ve müşteriye dönük kullanımların gerisinde kalıyor.

İngiltere'de FRC'nin [Mart 2026 rehberi](https://www.frc.org.uk/news-and-events/news/2026/03/innovative-new-guidance-supports-audit-firm-adoption-of-emerging-ai-technologies/) somut örnekler veriyor: yönetim kurulu tutanaklarını özetlemek ve gelir kaydı testlerinde sözleşmeleri yapay zekayla incelemek gibi. Yani bugün öne çıkan kullanım, yapay zekanın belge okuyup özetlemesi ve kural tabanlı kontroller; kararın kendisi değil.

## Örneklemeden tam veri analizine

Geleneksel denetimde auditör genellikle kayıtların bir örneğini test eder. Tam veri analizinde ise veri setindeki her kayıt kurallara karşı kontrol edilir. [Accountancy Age'in](https://accountancyage.com/2025/11/12/the-end-of-sampling-why-uk-audit-can-embrace-full-population-testing/) verdiği örnekte tüm faturalar KDV işlemi, onay limitlerine uyum ve genel muhasebe hesap kodlaması tutarlılığı açısından taranıyor. Yazı bunun örneklemenin temsil edememe riskini azalttığını ve örnekte kaçacak örüntüleri yakalayabildiğini savunuyor. Sürekli izleme ile birleştirildiğinde, yeni eklenen bir banka hesabına yapılan yüksek tutarlı ödeme gibi anormallikler yıl sonunu beklemeden işaretlenebiliyor.

[Deloitte Hollanda'nın](https://www.deloitte.com/nl/en/Industries/financial-services/perspectives/from-sample-to-full-population-examination.html) değerlendirmesi de benzer yönde; ödemeler, yevmiye kayıtları ve işlemler gibi tüm popülasyonun tanımlı kurallara karşı test edilmesini anlatıyor. Aynı yazı sınırları da açıkça sıralıyor:

- Yöntem yalnızca veri kalitesi yeterliyse çalışıyor.
- Denetim, doğrulanmamış bir araca dayanamaz; aracın mantığı, sınırları ve hata biçimleri anlaşılmalı.
- Her sonucun nasıl çıktığı izlenebilir olmalı.
- Analizin işaretlediği her istisnayı denetçi incelemeli ve takip etmeli.

Accountancy Age ise asıl engelin, farklı müşteri sistemlerinden temiz ve standart veri almak olduğunu belirtiyor; yazıya göre bu, ilk denetim süresinin yüzde 30 ila 40'ını tüketebiliyor. Ayrıca denetçilerin Python veya SQL gibi veri hazırlama becerilerine ihtiyaç duyduğu söyleniyor. Bu rakam tek bir yazının tahmini olarak okunmalı.

## Düzenleyiciler ne bekliyor

PCAOB'un görüştüğü firmalar, üretken yapay zekanın sınırlılıklarını kabul ediyor ve veri gizliliği ile güvenliğini yakın gözetim gerektiren riskler arasında sayıyor. PCAOB yayını, kullanımın sıkı denetim altında olması gerektiğini de vurguluyor.

FRC, [26 Haziran 2025'te](https://www.frc.org.uk/news-and-events/news/2025/06/frc-publishes-landmark-guidance-providing-clarity-to-audit-profession-on-the-uses-of-ai/) denetimde yapay zeka kullanımına ilişkin ilk rehberini yayımladı. Rehber yeni bir zorunluluk getirmiyor; belgelendirmenin ölçülü olmasını, açıklanabilirlik düzeyinin bağlama uygun seçilmesini ve üçüncü taraf sağlayıcılardan alınan araçlara dair beklentileri ele alıyor. 30 Mart 2026'daki ikinci rehber üretken ve ajan tabanlı yapay zekaya odaklanıyor. FRC, bu rehberin kalite yönetimi yükümlülükleriyle birlikte düşünülmesini öneriyor ve sorumluluğun değişmediğini söylüyor: denetim kalitesinden araçlar değil, firmalar ve sorumlu bireyler hesap veriyor.

FRC'nin 2025 rehberine eşlik eden tematik incelemede, en büyük altı denetim firmasının denetimde kullandığı otomatik araç ve tekniklere nasıl onay verdiği ele alınıyor ve iyi uygulama örnekleri paylaşılıyor. Deloitte Hollanda ise yapay zekanın kanıtları düzenlemeye ve bulguların taslağını yazmaya yardımcı olabileceğini, rutin testleri ve belgelemeyi otomatikleştirerek deneyimli denetçilerin zamanını yargı ve soruşturmaya ayırabileceğini söylüyor. Aynı yazı, aracın mantığının ve sınırlarının anlaşılmasını ve her sonucun izlenebilir olmasını şart koşuyor.

Bu çerçeveler ABD ve İngiltere'ye ait; Türkiye'deki meslek mensupları için doğrudan bağlayıcı değil, ancak kendi iç kurallarını yazarken yol gösterici olabilir. Finans sektörünün genel düzenleme tablosu için [finans sektöründe yapay zeka düzenlemeleri](/rehber/finans-sektorunde-yapay-zeka-duzenlemeleri/) rehberine bakabilirsiniz.

## Riskler ve sınırlar

- **Uydurma ve hatalı çıktı:** Üretken modeller özetlerde ya da yorumlarda hata yapabilir. Önemli her bilgiyi kaynak belgeyle karşılaştırın. Ayrıntı için [halüsinasyon](/sozluk/halusinasyon/) maddesine bakın.
- **Araç doğrulama:** Deloitte'un vurguladığı gibi, test edilmemiş bir araca denetim dayanağı kurulamaz.
- **Bağımsızlık:** Aynı yazı, iç denetimin hem yapay zekayı denetlemesi hem de kullanması halinde çıkar çatışması doğabileceğini söylüyor.
- **Veri gizliliği:** Müşteri kayıtları kişisel veri içerir; [KVKK ve yapay zeka araçları](/rehber/kvkk-ve-yapay-zeka-araclari/) rehberindeki kontrol listesini uygulayın.

## Nasıl başlanır

1. **Küçük ve doğrulanabilir bir işle başlayın:** Örneğin bir ayın faturalarında KDV oranı ve hesap kodu tutarlılığını kural olarak yazıp tüm kayıtlarda deneyin; sonuçları elle kontrol edin.
2. **Veriyi hazırlayın:** Hangi sistemden hangi alanların alınacağını ve eksik verinin nasıl işleneceğini yazın.
3. **İstisnaları insan incelesin:** Aracın işaretlediği kayıtlara kimin, hangi sürede bakacağını belirleyin.
4. **Kayıt tutun:** Hangi aracın hangi sürümle, hangi veriye uygulandığını belgeleyin.
5. **Politika oluşturun:** [Şirket içi yapay zeka politikası](/rehber/sirket-ici-yapay-zeka-politikasi/) ile hangi verinin hangi araca girebileceğini netleştirin. Veri analizi tarafı için [yapay zeka ile Excel ve veri analizi](/rehber/yapay-zeka-ile-excel-ve-veri-analizi/) rehberi de yardımcı olabilir.

Ekip içi kullanım için ayrıca [finans ekipleri için yapay zeka](/rehber/finans-ekipleri-icin-yapay-zeka/) rehberine bakın. Özetle yapay zeka, kayıtları daha geniş ve hızlı taramaya yardım ediyor; kararı, imzayı ve sorumluluğu ise meslek mensubu taşıyor.
