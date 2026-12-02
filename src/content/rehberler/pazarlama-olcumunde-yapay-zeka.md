---
title: "Pazarlama ölçümünde yapay zeka: atıf, pazarlama karması modellemesi, tahmin ve sınırları"
description: "Veri odaklı atıf, Meridian ve Robyn gibi açık kaynak pazarlama karması modelleri (MMM) ve GA4 tahmin metrikleri nasıl çalışıyor? Veri koşulları, deneylerle kalibrasyon ve yapay zekaya fazla güvenmemek için sınırlar."
date: 2026-12-02
summary:
  - "Veri odaklı atıf, dönüşüme giden yolları karşılaştırıp krediyi dağıtır; Google, iyi sonuç için 30 günde en az 200 dönüşüm ve 2.000 reklam etkileşimi öneriyor."
  - "Pazarlama karması modelleri (MMM) kanalların etkisini toplu veriyle tahmin eder; Google'ın Meridian'ı ve Meta'nın Robyn'i açık kaynak ama kurulum ve yorum uzmanlık istiyor."
  - "Tahmin ve otomatik rapor çıktıları veri koşullarına bağlı; model kalitesi düşerse tahminler durabilir ve rakamlar insan gözüyle doğrulanmadan karar girdisi olmamalı."
level: Orta
topic: Teknik
terms: [makine-ogrenmesi, uretken-yapay-zeka, halusinasyon]
sector: pazarlama
faq:
  - q: "Atıf ile pazarlama karması modellemesi arasındaki fark nedir?"
    a: "Atıf, tek tek kullanıcıların dönüşüm öncesi temas yollarını inceleyerek kredi dağıtır. Meridian gibi MMM araçları ise toplu veriyle kanalların artımlı etkisini tahmin etmeyi amaçlıyor; Google, Meridian'ı yalnızca atfedilen dönüşümlere dayanmak yerine gerçek artımlı etkiyi ölçen bir araç olarak tanıtıyor."
  - q: "Meridian ve Robyn ücretli mi?"
    a: "İkisi de açık kaynak. Robyn'in GitHub sayfasına göre MIT lisansıyla sunuluyor; Meridian'ın kodu Google'ın duyurusuna göre GitHub'da. Kurulum ve veri hazırlığı teknik beceri gerektiriyor; Google da uygulama için sertifikalı ölçüm ortakları programı başlattı."
  - q: "GA4'ün tahmin metrikleri her sitede çalışır mı?"
    a: "Hayır. Google'a göre son 28 gün içinde, yedi günlük bir dönemde en az 1.000 geri dönen kullanıcının alım ya da ayrılma koşulunu karşılaması ve en az 1.000'inin karşılamaması gerekiyor. Model kalitesi düşerse tahminler güncellenmeyebilir."
  - q: "Yapay zeka pazarlama raporlarını tamamen otomatik hazırlayabilir mi?"
    a: "Taslak ve özet için yardımcı olabilir; ancak dil modelleri rakamları yanlış aktarabilir (halüsinasyon). Rapordaki her sayıyı kaynak panelle karşılaştırın ve kararı insan verin."
sources:
  - title: "Google Ads Yardım: About data-driven attribution"
    url: "https://support.google.com/google-ads/answer/6394265?hl=en-IE"
  - title: "Google Analytics Yardım: Advertising and attribution"
    url: "https://support.google.com/analytics/answer/10596865?hl=en"
  - title: "Google: Meridian is now available to everyone"
    url: "https://blog.google/products/ads-commerce/meridian-marketing-mix-model-open-to-everyone/"
  - title: "Google for Developers: Meridian"
    url: "https://developers.google.com/meridian/mmm?hl=it"
  - title: "Meta Marketing Science: Robyn (GitHub)"
    url: "https://github.com/facebookexperimental/Robyn"
  - title: "Google Analytics Yardım: Predictive metrics in GA4"
    url: "https://support.google.com/analytics/answer/9846734?hl=en"
---

Pazarlamada "hangi harcama gerçekten satış getirdi?" sorusu eskiden beri zor bir soru. Yapay zeka ve makine öğrenmesi bu soruya üç farklı yönden yaklaşıyor: kullanıcı yolu düzeyinde atıf, toplu veriyle pazarlama karması modellemesi (MMM) ve geleceğe dönük tahmin. Bu rehber üçünü, kaynaklarda yazan koşullar ve sınırlarla anlatıyor. Teknik bir konu; bu yüzden basit tutmaya çalıştık ama modelin çıktısını yorumlamak için yine de bir analist ya da veri bilimci desteği gerekebilir. Kullanım alanlarının genel resmi için [pazarlamada yapay zeka kullanım alanları](/rehber/pazarlamada-yapay-zeka-kullanim-alanlari/) rehberine bakabilirsiniz.

## Atıf: krediyi kim hak etti?

Atıf modelleri, bir dönüşüme giden temas noktalarına kredi dağıtır. Son tıklamaya tüm krediyi vermek en basit yöntem; veri odaklı atıf ise daha ayrıntılı bir yol izliyor. [Google Ads'in yardım sayfasına](https://support.google.com/google-ads/answer/6394265?hl=en-IE) göre veri odaklı atıf, dönüşüm verinizi kullanarak yoldaki her reklam etkileşiminin ne kadar katkı yaptığını tahmin ediyor. Dönüşen müşterilerin yollarını dönüşmeyenlerle karşılaştırıyor, kalıpları arıyor ve dönüşüm olasılığını artırıyor göründüğü etkileşimlere daha fazla kredi veriyor. Her reklam veren için kendi hesap verisine dayalı bir model oluşuyor.

Bu yöntemin koşulları ve sınırları şöyle:

- Google, 30 gün içinde desteklenen ağlarda en az 200 dönüşüm ve 2.000 reklam etkileşimi öneriyor. Daha az veriyle de çalışıyor ama kredi dağılımı daha az hassas oluyor.
- Bazı durumlarda sonuçlar son tıklama atfıyla aynı çıkabiliyor.
- Veri odaklı atıf çoğu dönüşüm eylemi için varsayılan; sorun yaşarsanız başka bir atıf modeline geçebiliyorsunuz.

Google Analytics tarafında da görünüm farklı. [GA4 yardım sayfası](https://support.google.com/analytics/answer/10596865?hl=en), ilk tıklama, doğrusal, zaman aşımı ve konum tabanlı modellerin Kasım 2023 itibarıyla artık kullanılamadığını belirtiyor. Aynı sayfa Google Ads dönüşümlerinin Analytics'te son tıklamaya göre sayıldığını ve raporlarda "(not set)", "Unassigned", "Direct" gibi yer tutucu değerler çıkabileceğini söylüyor. Atıf modelleri farklı kurallarla çalıştığı için Google Ads ve Analytics'te aynı dönüşüm için farklı rakamlarla karşılaşabilirsiniz; hangi rakamı hangi karar için kullanacağınızı baştan belirleyin.

Atıfın genel sınırı şu: modelin yalnızca ölçülen temasları görebilmesi. Ölçülemeyen kanallar (örneğin açık hava ya da ağızdan ağıza) modelin dışında kalır. Bu yüzden atıf sonucunu tek başına bütçe kararına çevirmeyin.

## Pazarlama karması modellemesi (MMM)

MMM, kullanıcı düzeyinde izleme yerine toplu veriyle (örneğin günlük ya da haftalık harcama ve satış) kanalların satışa katkısını tahmin eder. Son yıllarda iki açık kaynak araç öne çıkıyor.

**Meridian (Google).** Google, [29 Ocak 2025'te](https://blog.google/products/ads-commerce/meridian-marketing-mix-model-open-to-everyone/) Meridian'ı tüm pazarlamacı ve veri bilimcilere açtığını duyurdu. Duyuruya göre araç Bayesçi nedensel çıkarım kullanıyor, artımlı etkiyi ölçmeyi hedefliyor, deney sonuçlarını model için ön bilgi olarak kullanabiliyor, video kampanyalarında gösterimin yanında erişim ve sıklığı da hesaba katıyor. Satış, ziyaret, kâr ve dönüşüm gibi farklı hedefleri ve fiyat ile promosyon gibi medya dışı değişkenleri destekliyor. Google ayrıca 20'den fazla sertifikalı ölçüm ortağıyla bir program başlattı. [Geliştirici sayfasına](https://developers.google.com/meridian/mmm?hl=it) göre 2.0 sürümü bir JAX arka ucu, coğrafi deney desteği (Meridian GeoX), deney sonuçlarına göre kalibrasyon ve marka etkilerinin tüm huni boyunca modellenmesini getirdi. Veri hazırlığı için sayfa ayrı bir "pre-modeling" rehberine yönlendiriyor.

**Robyn (Meta).** [Robyn'in GitHub sayfası](https://github.com/facebookexperimental/Robyn), aracı Meta Marketing Science'ın deneysel ve açık kaynaklı bir MMM paketi olarak tanımlıyor. Yöntem olarak ridge regresyon, hiperparametre eniyilemesi için çok amaçlı evrimsel algoritma, trend ve mevsimselliği ayırmak için zaman serisi ayrıştırması ve bütçe dağıtımı için gradyan tabanlı eniyileme kullanıyor. Ana paket R dilinde; Python sürümü beta aşamasında ve sayfa bu sürümün LLM ile çevrildiğini, hatalar içerebileceğini belirtiyor. Lisansı MIT.

İki aracın ortak noktası, açık kaynak olmaları ve kodun incelenebilmesi. Ortak sınır ise bunların "kur ve unut" araçlar olmaması: veri hazırlığı, model kontrolü ve sonucun yorumu uzmanlık istiyor. Küçük bir ekip için bu çoğu zaman danışman ya da ölçüm ortağı demek. Meridian deney sonuçlarıyla kalibrasyonu desteklediği için, MMM çıktısını mümkün olduğunda gerçek deneylerle birlikte okumak mantıklı.

## Tahmin: GA4 örneği

Yapay zeka tahmin tarafında bazı analitik araçlarda hazır geliyor. [GA4'ün tahmin metrikleri](https://support.google.com/analytics/answer/9846734?hl=en) satın alma olasılığı, ayrılma olasılığı, tahmini gelir ve uygulama içi satın alma olasılığı olarak dört tane. Satın alma olasılığı, son 28 günde aktif olan bir kullanıcının önümüzdeki 7 gün içinde bir anahtar olay gerçekleştirme ihtimalini gösteriyor.

Koşullar önemli:

- Son 28 gün içinde, yedi günlük bir dönemde en az 1.000 geri dönen kullanıcının koşulu karşılaması ve en az 1.000'inin karşılamaması gerekiyor.
- Mülkünüz `purchase` olaylarını `value` ve `currency` parametreleriyle göndermeli.
- Model kalitesi zamanla yeterli kalmalı; kalite eşiğin altına düşerse tahminler güncellenmeyebilir ya da kullanılamaz hale gelebilir.

Yani küçük bir e-ticaret sitesinde bu özellik çalışmayabilir; çalışsa bile tahmini bir kesinlik gibi okumayın. Tahminin değerli yanı segment oluşturmak ve kitle seçmek; bütçe planı için tek başına yeterli değil.

## Raporlama: özet hızlanır, doğruluk sizde

Dil modelleri haftalık rapor taslağı yazmak, tabloyu yorumlamak ya da bir panelden öne çıkanları özetlemek için kullanılıyor. Bu işte hız kazanılıyor ama risk de aynı yerde: model rakamı yanlış aktarabilir ya da bir korelasyonu nedensellik gibi anlatabilir. Pratik kurallar:

1. Rakamları panelden kendiniz alın; modele yalnızca yorumlatın.
2. Rapordaki her sayıyı kaynak tabloyla karşılaştırın.
3. "Neden arttı?" sorusuna modelin verdiği cevabı varsayım olarak okuyun, deneyle ya da ek veriyle sınayın.
4. Müşteri verisi içeren tabloları harici araca yüklemeden önce [KVKK ve yapay zeka araçları](/rehber/kvkk-ve-yapay-zeka-araclari/) rehberine bakın.

## Nasıl başlamalı

1. **Ölçüm temelini kurun:** Dönüşüm olayları doğru ve tutarlı mı? Yoksa hiçbir model iyi çıktı vermez.
2. **Kaynaklar arası farkı anlayın:** Google Ads, Analytics ve reklam platformları aynı dönüşüm için farklı sayı verebilir; hangi rakamın hangi karar için kullanılacağını belirleyin.
3. **Veri hacminize bakın:** Atıf ve tahmin için Google'ın verdiği eşikleri kontrol edin. Hacim yetersizse karmaşık modeller yerine basit, deneye dayalı ölçüm (örneğin bir bölgede reklamı kısıp farkı gözleme) daha sağlıklı olabilir.
4. **MMM için ekip belirleyin:** Meridian ya da Robyn'i kimin kuracağını, kimin yorumlayacağını netleştirin.
5. **Reklam testlerini ölçümle birleştirin:** Test tasarımı için [yapay zeka ile reklam metni ve test](/rehber/yapay-zeka-ile-reklam-metni-ve-test/) rehberine bakın.

Yapay zeka ölçümde sayıları daha hızlı üretir; bu sayıların neyi ölçtüğünü ve neyi ölçmediğini bilmek hâlâ insanın işi. Araç özellikleri ve sürümleri değişebilir; yukarıdaki bilgiler anılan sayfalara göredir.
