---
title: "Yapay zeka ile reklam metni ve test: varyasyon üretimi, A/B testi ve otomatik özelliklere dikkat"
description: "Reklam metni varyasyonlarını yapay zekayla üretmek, Google Ads ve Meta'da test etmek ve platformların otomatik metin özelliklerini kontrol altında tutmak için pratik rehber: Ad Strength, deney süresi, sorumluluk."
date: 2026-12-02
summary:
  - "Yapay zeka çok sayıda başlık ve metin adayı üretmeyi kolaylaştırır; hangisinin işe yaradığını ise yalnızca iyi kurulmuş bir test gösterir."
  - "Google Ads'te Ad Strength reklamın varlık çeşitliliğini ölçer, performansı garanti etmez; deneylerde sonuçlar belirsizse en az 4-6 hafta beklenmesi öneriliyor."
  - "Google'ın metin özelleştirmesi ve Meta'nın metin üretimi gibi otomatik özelliklerde içerik doğruluğunun sorumluluğu reklam verende; yayından önce önizleyin ve raporlardan izleyin."
level: Orta
topic: Yazı ve içerik
terms: [uretken-yapay-zeka, istem, halusinasyon, makine-ogrenmesi]
sector: pazarlama
faq:
  - q: "Google Ads'te Ad Strength 'Excellent' olursa reklamım daha iyi performans gösterir mi?"
    a: "Garanti değil. Google'a göre Ad Strength Ad Rank, Kalite Puanı ya da açık artırma sonuçlarını hesaplamak için kullanılmıyor; reklamın potansiyel etkililiğini gösteriyor. Google kendi iç verisine dayanarak 'Poor'dan 'Excellent'a geçen reklamlarda ortalama yüzde 15 dönüşüm artışı bildiriyor."
  - q: "Google'ın otomatik oluşturduğu başlıkları kapatabilir miyim?"
    a: "Evet. Google'ın yardım sayfasına göre metin özelleştirmesini kampanya oluştururken ya da sonradan kapatabilirsiniz. Oluşturulan varlıkları 'Added by' sütunundan izleyebilirsiniz."
  - q: "Bir deneyi ne kadar süre çalıştırmalıyım?"
    a: "Google, sonuçlar 'In Progress', 'Undecided' ya da 'Unavailable' görünüyorsa deneyin en az 4 ila 6 hafta çalıştırılmasını öneriyor. Meta, daha geniş erişim, uzun süre ve yüksek bütçenin daha anlamlı sonuç verme eğiliminde olduğunu belirtiyor."
  - q: "Yapay zekanın ürettiği reklam metni yanlış bir iddia içerirse sorumlu kim?"
    a: "Google, içerik kalitesinin reklam verenin sorumluluğunda olduğunu belirtiyor. Meta ise üretilen metnin doğruluğuna dair garanti vermediğini ve yayından önce önizleme yapmanın reklam verene ait olduğunu söylüyor."
sources:
  - title: "Google Ads Yardım: About responsive search ads"
    url: "https://support.google.com/google-ads/answer/7684791"
  - title: "Google Ads Yardım: About Ad Strength for responsive search ads"
    url: "https://support.google.com/google-ads/answer/9921843"
  - title: "Google Ads Yardım: About text customization in Search campaigns"
    url: "https://support.google.com/google-ads/answer/11259373"
  - title: "Google Ads Yardım: About the Experiments page"
    url: "https://support.google.com/google-ads/answer/10682377"
  - title: "Meta for Developers: Generative AI features for ad creative"
    url: "https://developers.facebook.com/documentation/ads-commerce/marketing-api/creative/generative-ai-features"
  - title: "Meta for Developers: Split testing"
    url: "https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/split-testing"
---

Reklam metni yazmak, yapay zekanın en rahat yer bulduğu işlerden biri: kısa, kısıtlı ve çok sayıda varyasyon gerektiren bir metin türü. Ama asıl değer metin üretmekte değil, hangisinin işe yaradığını doğru testle anlamakta. Bu rehber, yapay zekayla reklam metni adayları üretmeyi, Google Ads ve Meta'nın test araçlarını ve platformların kendi otomatik metin özelliklerinde nelere dikkat edilmesi gerektiğini anlatıyor. Platformların genel otomasyon mantığı için [reklam platformlarında yapay zeka](/rehber/reklam-platformlarinda-yapay-zeka/) rehberine, görsel ve video tarafı için [yapay zeka ile reklam görseli ve video](/rehber/yapay-zeka-ile-reklam-gorseli-ve-video/) rehberine bakabilirsiniz.

## Varyasyon üretimi: sınırlar dahilinde çok aday

Platformun kuralları metin biçimini belirler. [Google Ads'in duyarlı arama reklamları](https://support.google.com/google-ads/answer/7684791) için kaynağa göre 3 ila 15 başlık (en fazla 30 karakter) ve 2 ila 4 açıklama (en fazla 90 karakter) girilebiliyor. Google bu varlıkları farklı sırayla ve kombinasyonlarla birleştiriyor; zamanla en umut verici kombinasyonları test edip hangilerinin hangi aramaya uyduğunu öğreniyor.

Bu yapı yapay zekayla iyi uyuşuyor, ama dikkat edilecekler var:

- **Karakter sınırını istemde belirtin.** Üretilen başlıklar çoğu zaman sınırı aşar; sayarak kontrol edin.
- **Her varlık tek başına anlamlı olmalı.** Google, varlıkların her sırada gösterilebileceğini ve bu yüzden her birinin hem tek başına hem diğerleriyle birlikte anlamlı olması gerektiğini söylüyor. Yapay zekaya "birbirinden bağımsız okunacak" diye yazın.
- **Çeşitlilik isteyin.** Aynı mesajın cümleyi değiştirilmiş hali yerine farklı fayda, farklı harekete çağrı (CTA) ve farklı itirazı karşılayan başlıklar isteyin. Google da farklı harekete çağrılar gibi mümkün olduğunca özgün başlıklar yazmayı öneriyor.
- **Anahtar kelime ve koşulları kontrol edin.** Yapay zeka var olmayan bir indirim ya da özellik yazabilir (halüsinasyon). Fiyat, tarih ve koşulların kaynağını kendiniz doğrulayın.
- **Zorunlu metni sabitleyin.** Her reklamda görünmesi gereken ifadeler (örneğin yasal uyarı) Google'a göre Headline 1, Headline 2 ya da Description 1 konumlarına sabitlenmeli. Ancak sabitleme, sistemin test edebileceği kombinasyonları azalttığı için çoğu reklam veren için önerilmiyor.

İstem yazımı konusunda [iyi istem nasıl yazılır](/rehber/iyi-istem-nasil-yazilir/) rehberi işe yarar.

## Ad Strength'i doğru okumak

Google Ads, duyarlı arama reklamları için "Ad Strength" derecesi gösteriyor. [Yardım sayfasına](https://support.google.com/google-ads/answer/9921843) göre bu araç, yeterli ve ilgili bir başlık, açıklama ve site bağlantısı karışımı sağlayıp sağlamadığınızı kontrol ediyor; dereceler Incomplete, Poor, Average, Good ve Excellent. Ölçtükleri anahtar kelime ilgisi, varlıkların sayısı ve çeşitliliği ile site bağlantıları.

Ölçmedikleri de açıkça yazılı: Ad Strength reklamın yayına uygunluğunu belirlemiyor, Ad Rank'in, Kalite Puanı'nın ya da açık artırma kazanımının hesabında kullanılmıyor ve açılış sayfası kalitesi gibi dış etkenleri değerlendirmiyor. Google, Ad Strength'i "potansiyel etkililik" olarak tanımlıyor. Aynı sayfa, Ağustos 2025'te alınan Google iç verisine göre, "Poor"dan "Excellent"a geçen duyarlı arama reklamları ve site bağlantıları olan reklam verenlerde ortalama yüzde 15 dönüşüm artışı gözlemlendiğini belirtiyor; bu bir ortalama, sizin için bir garanti değil.

Pratik sonuç: derece yükselsin diye yapay zekayla birbirine benzeyen onlarca başlık üretmek yerine, her biri farklı bir şey söyleyen başlıklar yazın ve gerçek performansa bakın. Google ayrıca, her reklam grubunda "Good" ya da "Excellent" dereceli en az iki duyarlı arama reklamı çalıştırmayı öneriyor.

## Google'ın kendi ürettiği metinler

Google'ın [metin özelleştirmesi](https://support.google.com/google-ads/answer/11259373), arama kampanyalarında alan adınıza, açılış sayfanıza, mevcut reklamlarınıza ve anahtar kelimelerinize dayanarak ek başlık ve açıklamalar üretiyor. Sayfaya göre üretken yapay zekayı, mevcut içerikten metin çıkaran yöntemlerle birleştiriyor, üretilen varlıklar sizin yazdıklarınızla birlikte gösteriliyor ve Google bunları en az 48 saatte bir gözden geçiriyor. Aynı sayfa, Eylül 2026'dan itibaren metin özelleştirmesi kullanan kampanyaların otomatik olarak AI Max'e yükseltileceğini belirtiyor; kendi hesabınızdaki güncel durumu kontrol edin.

Bu özellikte kontrolü elinizde tutmak için:

- Özelliğin açık olup olmadığını kampanya ayarlarından kontrol edin; Google kapatmanın mümkün olduğunu söylüyor.
- "Added by" sütunundan üretilen varlıkların performansını ve reklam düzeyi varlık raporundan doğruluğunu izleyin.
- Sorumluluk size ait: Google, site içeriğinizin doğru, yanıltıcı olmayan ve Google Ads politikalarına uygun olması gerektiğini, içerik kalitesinden reklam verenin sorumlu olduğunu belirtiyor.

Metin özelleştirmesi Alışveriş reklamlarında kullanılamıyor.

## Meta'da metin üretimi

Meta'nın [geliştirici belgelerine](https://developers.facebook.com/documentation/ads-commerce/marketing-api/creative/generative-ai-features) göre metin üretimi özelliği, orijinal metninizden, önceki reklamlarınızdan ya da sayfa içeriğinizden alternatif ana metin varyasyonları üretiyor. Katılım reklam ya da kreatif bazında yapılıyor. Belgeler, reklam verenin üretilen kreatifi yayından önce önizlemekten sorumlu olduğunu ve Meta'nın üretilen metnin eksiksizliği, güvenilirliği ve doğruluğu için garanti vermediğini söylüyor. Bazı üretken yapay zeka özellikleriyle oluşturulan ya da önemli ölçüde düzenlenen reklam görselleri, "Sponsored" yanında ya da üç nokta menüsünde "AI info" etiketiyle gösterilebiliyor.

## Test tasarımı: tek değişken, yeterli süre

Yapay zeka çok aday ürettiğinde en büyük risk, hepsini aynı anda denemek ve hangisinin neden kazandığını anlayamamak. Meta'nın [bölünmüş test belgeleri](https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/split-testing) şunları söylüyor:

- Kitle, çakışmayan gruplara bölünüyor.
- Neyin fark yarattığını anlamak için aynı anda tek bir değişken test edilmeli.
- Daha geniş erişim, uzun süre ya da yüksek bütçe daha anlamlı sonuçlara yol açma eğiliminde.
- Hedef güven düzeyini test kurulmadan önce belirleyin.
- Amacınıza uygun verimlilik ölçütünü seçin (dönüşüm hedefinde örneğin eylem başına en düşük maliyet) ve grup büyüklükleri karşılaştırılabilir olduğunda kıyaslayın.

Google'ın [Deneyler sayfası](https://support.google.com/google-ads/answer/10682377) ise bütçenin ya da trafiğin orijinal kampanya ile deney arasında bölündüğünü, AI Max deneylerinin mevcut kampanyayı kopyalamadan 50/50 böldüğünü anlatıyor. Sonuçlar "In Progress", "Undecided" ya da "Unavailable" görünüyorsa en az 4 ila 6 hafta çalıştırmayı öneriyor. Reklam varyasyonu, Performance Max, video ve talep yaratma deneyleri gibi farklı türler mevcut.

Pratik bir akış:

1. Tek bir hipotez yazın ("fayda odaklı başlık, fiyat odaklıdan daha çok tıklama alır").
2. Yapay zekayla bu hipotezi temsil eden iki ya da üç aday üretin; diğer her şeyi sabit tutun.
3. Başarı ölçütünü önceden belirleyin (tıklama değil, mümkünse dönüşüm).
4. Testi yeterli süre çalıştırın; erken bakıp kazanan ilan etmeyin.
5. Sonucu kaydedin; kazanan ifadeyi bir sonraki istemin girdisi yapın.

## Dikkat edilecekler

- **Platform etiketleri ve yasal çerçeve:** Reklamlarda yapay zeka etiketi ve yanıltıcı reklam kuralları platformdan platforma değişiyor; güncel politikalara bakın.
- **Küçük örneklem:** Az gösterimle kazanan seçmek yanıltıcı olur. Veri azsa testi uzatın ya da basitleştirin.
- **Otomatik birleştirme:** Duyarlı reklamlarda sistem kombinasyonu seçtiği için tek bir cümleyi "kazanan" ilan etmek zor; varlık düzeyindeki raporları yön gösterici olarak okuyun.
- **Her çıktıyı okuyun:** Yayına giden her cümleyi bir insan görmeli.

Ölçümün bir üst katmanı olan atıf ve pazarlama karması modellemesi için [pazarlama ölçümünde yapay zeka](/rehber/pazarlama-olcumunde-yapay-zeka/) rehberine bakabilirsiniz. Platform özellikleri ve adları değişebilir; yukarıdaki bilgiler anılan yardım sayfalarına göredir.
