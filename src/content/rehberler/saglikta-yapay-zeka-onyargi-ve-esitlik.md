---
title: "Sağlıkta yapay zeka önyargısı ve eşitlik: farklı gruplarda performans farkları nasıl denetlenir?"
description: "Sağlıkta yapay zeka farklı hasta gruplarında farklı performans gösterebilir. Maliyeti hastalık yerine koyan algoritma, koyu ten rengi ve göğüs röntgeni örnekleri, FDA cihaz verilerindeki boşluklar ve hasta ile kurum için sorular."
date: 2026-12-02
summary:
  - "Yapay zeka sağlık algoritmaları, veri setindeki ya da seçilen hedef değişkendeki önyargıyı taşıyabiliyor; maliyeti sağlık ihtiyacının göstergesi sayan bir algoritmanın Siyah hastaların ek bakıma seçilmesini yarıdan fazla azalttığı tahmin ediliyor."
  - "Deri hastalıkları modelleri çeşitli ten renklerinden oluşan bir sette ROC-AUC değerinde yüzde 27-36 düşüş yaşadı; koyu ten rengi ve nadir hastalıklarda sonuçlar daha kötüydü."
  - "Onaylı cihazların bildirimlerinde ırk, yaş ve sosyoekonomik bilgi çoğu zaman eksik; kurumlar alt grup sonuçlarını, yerel doğrulamayı ve izleme planını talep etmeli."
level: Orta
topic: Güvenlik ve gizlilik
terms: [yapay-zeka-onyargisi, egitim-verisi, aciklanabilir-yapay-zeka, benchmark]
sector: saglik
faq:
  - q: "Yapay zeka önyargısı sağlıkta nasıl ortaya çıkar?"
    a: "Üç yol öne çıkıyor: eğitim verisinde bazı grupların az temsil edilmesi, etiketlerin yanlı olması (örneğin dermatologların koyu ten rengindeki lezyonlarda daha çok hata yapması) ve hedef değişkenin yanlış seçilmesi (örneğin hastalık ihtiyacı yerine harcanan maliyetin tahmin edilmesi)."
  - q: "Önyargı tespit edilirse düzeltilebilir mi?"
    a: "Bazı çalışmalarda düzeltildi: maliyet yerine başka bir hedef kullanılınca Siyah hastalara yönelik yanlılık ortadan kalktı, çeşitli ten renkleriyle ince ayar yapılınca koyu tende performans farkı kapandı. Düzeltme her durumda mümkün olmayabilir ve yeniden doğrulama gerektirir."
  - q: "FDA onaylı bir cihaz her hasta grubu için güvenli midir?"
    a: "Onay tek başına bunu garanti etmiyor. Bir taramada 692 cihazın yalnızca yüzde 3,6'sı ırk ve etnik köken bildirmişti. Alt grup performansı, ürünün belgelerinden ayrıca istenmeli."
  - q: "Hasta olarak ne sorabilirim?"
    a: "Kullanılan aracın karar mı verdiğini yoksa destek mi sağladığını, sizin yaş, cinsiyet ve etnik grubunuzdaki hastalarda test edilip edilmediğini ve sonucu hekimin nasıl değerlendirdiğini sorabilirsiniz."
sources:
  - title: "Berkeley CHMI: Dissecting racial bias in an algorithm used to manage the health of populations (Science, 2019)"
    url: "https://chmi.berkeley.edu/news/dissecting-racial-bias-in-an-algorithm-used-to-manage-the-health-of-populations"
  - title: "Daneshjou ve ark.: Disparities in Dermatology AI Performance on a Diverse, Curated Clinical Image Set (Science Advances)"
    url: "https://arxiv.org/abs/2203.08807v1"
  - title: "Bernhardt, Jones, Glocker: Potential sources of dataset bias complicate investigation of underdiagnosis by machine learning algorithms (Nature Medicine, 2022)"
    url: "https://www.nature.com/articles/s41591-022-01846-8.pdf"
  - title: "npj Digital Medicine: A scoping review of reporting gaps in FDA-approved AI medical devices (2024)"
    url: "https://doaj.org/article/243ac68a4348444db49d1cf5e67b63c8"
  - title: "JAMA Network Open: Generalizability of FDA-Approved AI-Enabled Medical Devices for Clinical Use (2025)"
    url: "https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2833324"
  - title: "Singhal ve ark.: Large language models encode clinical knowledge (Nature, 2023)"
    url: "https://www.nature.com/articles/s41586-023-06291-2.pdf"
  - title: "WHO: Ethics and governance of artificial intelligence for health, six guiding principles (2021)"
    url: "https://who.int/news/item/28-06-2021-who-issues-first-global-report-on-ai-in-health-and-six-guiding-principles-for-its-design-and-use"
---

Bir yapay zeka sağlık aracının "ortalama olarak iyi çalışması", her hasta grubunda iyi çalıştığı anlamına gelmiyor. Model, öğrendiği veriye benziyor; veride bazı gruplar az temsil ediliyorsa, etiketler yanlıysa ya da modele yanlış bir hedef verildiyse sonuç bazı hastalar için daha kötü olabiliyor. Bu rehber kaynaklı örnekleri, önyargının nereden geldiğini, nasıl denetlenebileceğini ve hasta ile kurumun hangi soruları sorabileceğini özetliyor. Metin tıbbi tavsiye değildir; kendi tanı ve tedaviniz için hekiminize başvurun.

## Örnek 1: Yanlış hedef değişken

Science'ta 2019'da yayımlanan bir çalışma, ABD sağlık sisteminde yaygın kullanılan ticari bir algoritmayı inceledi. [Berkeley'deki bir özete göre](https://chmi.berkeley.edu/news/dissecting-racial-bias-in-an-algorithm-used-to-manage-the-health-of-populations) algoritma, sağlık harcamasını sağlık ihtiyacının göstergesi sayıyordu. Siyah hastalara aynı ihtiyaç düzeyinde daha az harcama yapıldığı için algoritma onları olduğundan sağlıklı gösteriyordu. Aynı risk puanındaki Siyah hastalar Beyaz hastalardan daha hastaydı. Yazarlar, bu yanlılığın ek bakım için seçilen Siyah hasta sayısını yarıdan fazla azalttığını tahmin ediyor. Algoritma maliyeti ölçüt almayacak şekilde yeniden düzenlenince ırksal yanlılık ortadan kalktı.

Dersler şunlar: Önyargı her zaman "veride az sayıda hasta olması"ndan gelmiyor; seçilen ölçüt de sorunun kaynağı olabiliyor. Ayrıca düzeltme, algoritmanın ne tahmin ettiği sorusunun yeniden düşünülmesiyle mümkün olabiliyor.

## Örnek 2: Deri rengi

Deri hastalığı algoritmaları sıklıkla açık tenli hastaların görüntüleriyle eğitiliyor. Daneshjou ve arkadaşları, patolojiyle doğrulanmış ve çeşitli ten renklerini içeren 656 görüntülük Diverse Dermatology Images (DDI) veri setini oluşturdu. Science Advances'te yayımlanan çalışmanın [ön baskı özetine göre](https://arxiv.org/abs/2203.08807v1) en gelişmiş modellerin ROC-AUC değeri bu sette özgün test sonuçlarına göre yüzde 27-36 düştü. Tüm modeller koyu ten rengi ve nadir hastalıklarda daha kötü performans gösterdi. Görüntüleri çoğunlukla etiketleyen dermatologlar da biyopsi temelli gerçek sonuca göre koyu tende ve nadir hastalıklarda daha kötüydü. Modellerin DDI ile ince ayar yapılması açık ve koyu ten arasındaki farkı kapattı.

Bu örnek iki şeyi gösteriyor: Modelin ürettiği sonuç yalnızca modelin değil etiketleyen uzmanın da sınırlarını taşıyabilir; ve doğru veriyle yapılan ek eğitim farkı azaltabilir.

## Örnek 3: Göğüs röntgeninde eksik tanı

Seyyed-Kalantari ve arkadaşlarının 2021 tarihli Nature Medicine çalışması, göğüs röntgeni algoritmalarının tarihsel olarak yeterince hizmet alamayan alt gruplarda "bulgu yok" etiketinde daha yüksek yanlış pozitif oranı verdiğini ve eksik tanıyı sürdürebileceğini savundu. Bu bulguya itiraz da geldi. [Bernhardt ve arkadaşları](https://www.nature.com/articles/s41591-022-01846-8.pdf) 2022'de Nature Medicine'da, veri setindeki önyargının kaynağı ve boyutu bilinmeden model önyargısını değerlendirmenin zor olduğunu, rastgele bölmenin de test verisini eğitim verisiyle aynı yanlılıkta bıraktığını yazdı. Yani önyargı varlığı kadar ölçüm yöntemi de tartışmalı olabiliyor; bu yüzden tek bir çalışmadan kesin sonuç çıkarmak yerine, denetimin nasıl tasarlandığına bakmak gerekiyor.

## Dil modelleri ve genel amaçlı asistanlar

Önyargı yalnızca görüntü algoritmalarının sorunu değil. Nature'da 2023'te yayımlanan, dil modellerinin klinik bilgisini inceleyen [Singhal ve arkadaşlarının çalışmasında](https://www.nature.com/articles/s41586-023-06291-2.pdf) yazarlar, adalet, eşitlik ve önyargı değerlendirmesinin sınırlı kaldığını, ölçüt testlerinin yalnızca İngilizce olduğunu ve modellerin güncel değil geçmiş tıbbi uzlaşıyı yansıtabileceğini kendileri belirtiyor. Yani bir sohbet botunun tıp sınavında yüksek puan alması, farklı dil, yaş ve etnik gruplardaki kullanıcılara eşit kalitede yanıt verdiği anlamına gelmiyor. Genel amaçlı asistanlarla sağlık sorusu sormak için [sağlık sorularında yapay zeka kullanımı](/rehber/saglik-sorularinda-yapay-zeka-kullanimi/) rehberine bakabilirsiniz.

## Onaylı cihazlarda alt grup verisi eksik

Düzenleyici onay, önyargı sorununu kendiliğinden çözmüyor. [npj Digital Medicine'daki bir tarama](https://doaj.org/article/243ac68a4348444db49d1cf5e67b63c8), 1995-2023 arasında FDA onaylı 692 yapay zeka destekli cihazı inceledi. Yalnızca yüzde 3,6'sı ırk ve etnik köken bildirmişti; yüzde 99,1'inde sosyoekonomik veri yoktu, yüzde 81,6'sı çalışma katılımcılarının yaşını belirtmemişti. [JAMA Network Open'daki 2025 tarihli bir çalışma](https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2833324) FDA listesindeki 903 cihaz için benzer bir tablo çiziyor: Klinik çalışmaların yüzde 28,7'sinde cinsiyete, yüzde 23,2'sinde yaş alt gruplarına özgü veri vardı. Yazarlar kamuya açık bilginin klinik genellenebilirliği değerlendirmeye çoğu zaman yetmediğini söylüyor. Düzenleme tarafı için [sağlıkta yapay zeka düzenlemeleri ve cihaz onayı](/rehber/saglikta-yapay-zeka-duzenlemeleri-ve-cihaz-onayi/) rehberine bakın.

Bu, "onaylı cihazlar önyargılıdır" demek değil; "önyargı olup olmadığını dışarıdan anlamak zor" demek.

## Önyargı nasıl denetlenir

Kurum ya da geliştirici için kaynaklardaki örneklerden çıkan pratik adımlar:

1. **Ne tahmin edildiğine bakın.** Hedef değişken, gerçek klinik ihtiyacı mı yoksa harcama gibi bir vekili mi ölçüyor?
2. **Alt grup sonuçlarını isteyin.** Genel doğruluk yetmez; yaş, cinsiyet, etnik köken, ten rengi ve coğrafya gibi gruplar için ayrı duyarlılık, özgüllük ve hata oranlarını isteyin.
3. **Kendi hasta nüfusunuzda doğrulayın.** Dermatoloji örneğinde modeller çeşitli bir sette belirgin düştü; satın alınan bir araç, sizin hastalarınızda yeniden test edilmeden kullanıma alınmamalı.
4. **Etiketleri sorgulayın.** Referans standart biyopsi mi, uzman görüşü mü? Uzmanın kendisi de bazı gruplarda daha çok hata yapıyor olabilir.
5. **Ölçüm yöntemini de değerlendirin.** Veri bölme ve test düzeni yanlılığı gizleyebilir.
6. **Kullanımdan sonra izleyin.** Gruplara göre sonuçları periyodik raporlayın ve kayıpları düzeltmek için süreç belirleyin.

WHO'nun 2021 tarihli [yapay zeka etiği ve yönetişimi raporu](https://who.int/news/item/28-06-2021-who-issues-first-global-report-on-ai-in-health-and-six-guiding-principles-for-its-design-and-use), kapsayıcılık ve eşitliği altı temel ilkeden biri olarak sayıyor ve algoritmalara gömülü önyargıları bir risk olarak tanımlıyor. Rapor ayrıca ağırlıklı olarak yüksek gelirli ülkelerin verisiyle eğitilen sistemlerin düşük ve orta gelirli ortamlarda iyi çalışmayabileceğini belirtiyor. Türkiye'de kullanılacak bir yabancı sistemin yerel hasta nüfusunda doğrulanması bu nedenle önemli. Modelin neye dayanarak sonuç verdiğini görebilmek (açıklanabilirlik) de denetimi kolaylaştırır.

## Hasta ve yakınları için sorular

- Bu kararda yapay zeka kullanıldı mı? Hekim sonucu nasıl değerlendirdi?
- Araç benim yaş grubumdaki, cinsiyetimdeki ve ten rengimdeki hastalarda test edildi mi?
- Sonuç beklediğimden farklıysa ikinci görüş ya da insan değerlendirmesi isteyebilir miyim?
- Verilerim nasıl kullanılıyor? Bkz. [sağlık verisi ve yapay zeka gizlilik](/rehber/saglik-verisi-ve-yapay-zeka-gizlilik/).

## Kurum için kontrol listesi

- Tedarikçiden alt grup performans raporu ve doğrulama çalışmalarını yazılı alın.
- Kendi verinizle küçük bir pilot ve gruplara göre sonuç raporu planlayın.
- Önyargı şüphesi için bir bildirim kanalı ve sorumlu kişi belirleyin.
- Görüntüleme gibi alanlarda ayrıntı için [tıbbi görüntülemede yapay zeka](/rehber/tibbi-goruntulemede-yapay-zeka/) rehberine bakın.

Önyargı, yapay zekanın sağlıkta kullanılmaması için bir gerekçe değil; hangi soruların sorulması gerektiğini gösteren bir uyarı. İyi bir araç, hangi grupta ne kadar iyi çalıştığını söyleyebilen ve hata durumunda insan değerlendirmesine yer bırakan araçtır.
