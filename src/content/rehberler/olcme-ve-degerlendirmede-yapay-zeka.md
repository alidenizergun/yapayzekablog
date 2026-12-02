---
title: "Ölçme ve değerlendirmede yapay zeka: otomatik not verme, geri bildirim ve soru hazırlama"
description: "Yapay zeka ile ödev notlandırma, yazılı geri bildirim ve sınav sorusu hazırlama nasıl çalışıyor? Araştırmaların gösterdiği tutarlılık sorunları, adalet ve önyargı riskleri ile öğretmen kontrolü için pratik öneriler."
date: 2026-12-02
summary:
  - "GPT-4 ile 60 yüksek lisans yazısı üzerinde yapılan bir çalışmada yapay zeka ile öğretmen notları arasındaki uyum düşük çıktı; yapay zeka notları dar bir orta aralıkta toplandı."
  - "Tutarlı not için net bir ölçüt tablosu, örnekler ve standart çıktı biçimi gerekiyor; yine de model güncellemesi aynı istemle farklı sonuç verebiliyor."
  - "Yapay zekanın hazırladığı sorularda hata oranı yüksek olabiliyor; notlandırma ve soru hazırlamada son söz ve sorumluluk öğretmende kalmalı."
level: Orta
topic: Eğitim ve öğrenme
terms: [halusinasyon, yapay-zeka-onyargisi, buyuk-dil-modeli, istem]
sector: egitim
faq:
  - q: "Yapay zeka yazılı ödevleri öğretmen kadar iyi notlandırabilir mi?"
    a: "Mevcut çalışmalar bunu desteklemiyor. GPT-4'ün 60 uzun denemeyi notlandırdığı bir çalışmada yapay zeka ile öğretmen notlarının uyumu düşük kaldı; tek bir model ve tek bir ders üzerinde yapılmış bir çalışma olduğunu da unutmayın."
  - q: "Aynı ödeve yapay zeka her seferinde aynı notu verir mi?"
    a: "Hayır. Şilili öğrencilerle yapılan bir çalışmada ölçüt tablosu olmadan notlar oynak çıktı; tutarlılık ölçüt tablosu, örnekler ve düşük sıcaklık ayarı birlikte kullanıldığında ortaya çıktı, model güncellendiğinde sonuçlar yine de değişti."
  - q: "Yapay zekayla sınav sorusu hazırlamak güvenli mi?"
    a: "Taslak için işe yarayabilir ama kontrolsüz kullanılmamalı. Bir çalışmada üretilen çoktan seçmeli soruların kabaca üçte ikisi araştırmacıların ölçütlerini karşılamadı; yazarlar insan doğrulamasının şart olduğunu vurguluyor."
  - q: "Türkiye'de açık uçlu sorular yapay zekayla değerlendiriliyor mu?"
    a: "MEB, Mart 2025 tarihli bir haberde bu konudaki projeyi o yıl tamamlamayı hedeflediğini, projenin o sırada LGS ve YKS'de kullanılamadığını belirtmişti. Güncel durumu MEB duyurularından kontrol edin."
sources:
  - title: "arXiv: Large Language Models in Student Assessment, Comparing ChatGPT and Human Graders"
    url: "https://arxiv.org/pdf/2406.16510"
  - title: "Education Sciences (MDPI): Prompt engineering for consistent AI grading with rubrics"
    url: "https://www.mdpi.com/2227-7102/15/8/946"
  - title: "arXiv: First-language bias in LLM-based automated essay scoring on TOEFL essays"
    url: "https://arxiv.org/pdf/2607.14605"
  - title: "arXiv: Enhancing Student Learning with LLM-Generated Retrieval Practice Questions"
    url: "https://arxiv.org/html/2507.05629v2"
  - title: "Jisc: AI detection and assessment, 2025 update"
    url: "https://nationalcentreforai.jiscinvolve.org/wp/2025/06/24/ai-detection-assessment-2025/"
  - title: "Milliyet: Eğitimde yapay zeka asistanı"
    url: "https://www.milliyet.com.tr/gundem/egitimde-yapay-zeka-asistani-7338459"
  - title: "MEB: Öğretmenler için yapay zeka destekli eğitim rehberi hazırlandı"
    url: "https://www.meb.gov.tr/ogretmenler-icin-yapay-zeka-destekli-egitim-rehberi-hazirlandi/haber/37690/tr"
---

Öğretmenler için en cazip yapay zeka vaatlerinden biri, not verme ve geri bildirim yükünü hafifletmesi. Ancak not, bir öğrencinin akademik yolunu etkileyen bir karar. Bu rehber, yapay zekanın ödev notlandırma, yazılı geri bildirim ve sınav sorusu hazırlama alanlarında araştırmalara göre ne yapabildiğini, nerede zorlandığını, adalet ve önyargı sorununu ve öğretmenin kontrolünü nasıl koruyabileceğini anlatıyor. Genel öğretmen kullanımı için [öğretmenler için yapay zeka](/rehber/ogretmenler-icin-yapay-zeka/) rehberine de bakabilirsiniz.

## Otomatik not verme: uyum düşük kalabiliyor

Gothenburg Üniversitesi'nden Magnus Lundgren'in [yaptığı bir çalışmada](https://arxiv.org/pdf/2406.16510) GPT-4, siyaset bilimi yüksek lisans dersinden alınan, her biri yaklaşık 3.500 kelimelik 60 anonim denemeyi 1 ile 7 arasında notlandırdı. İstem dört farklı biçimde (temel, notlandırma ölçütleriyle, örnek yazılarla ve hepsiyle) verildi. Yapay zeka notları ile öğretmen notlarının tam örtüşme oranı yüzde 25 ile yüzde 35 arasında kaldı; Cohen'in kappa katsayısı 0,08 ile 0,18 aralığında çıktı ve yazar bu düzeyi alışılmış ölçütlere göre düşük buluyor.

Çalışmanın ayrıntıları öğretici:

- Öğretmenlerin not ortalaması 4,95 iken, temel istemle GPT-4 daha cömert davrandı (5,60). Ölçüt ve örnek içeren istemlerde ortalamalar insan ortalamasına yaklaştı.
- GPT-4'ün notları öğretmen notlarına göre çok daha dar bir orta aralıkta toplandı; yazar bunu riskten kaçınan bir davranış olarak yorumluyor.
- İstemi zenginleştirmek uyumu belirgin biçimde artırmadı. Yazar, modelin daha çok dil ve üslup gibi genel niteliklere tepki verdiğini, bunun da güçlü ama alışılmadık çözümlemeleri yanlış değerlendirme riski taşıdığını söylüyor.

Çalışmanın sınırları da var: yalnızca tek model, tek ders ve tek üniversite, ayrıca öğretmenler arası uyum ölçülmediği için yapay zekanın uyumu insanlar arası olağan farkla karşılaştırılamıyor. Yazı sonuç olarak uzun denemelerde büyük dil modellerini olgunlaşmış bir not verme aracı saymıyor.

## Tutarlılık için ölçüt tablosu gerekiyor

Aynı yanıtı her seferinde aynı biçimde değerlendirmek, adil notun temel şartı. Şili'de iki pazarlama dersinde 40 öğrenciyle yapılan [bir çalışmada](https://www.mdpi.com/2227-7102/15/8/946) ChatGPT-4o, ölçüt verilmediğinde ya da çok az rehberlik edildiğinde oynak notlar üretti ve öğretmenin tanımlamadığı ölçütleri devreye soktu. Öğretmenin ölçüt tablosunu eklemek değişkenliği azalttı ama ortadan kaldırmadı. Tutarlı notlar, örnek içeren bir ölçüt tablosu, standart bir çıktı biçimi, düşük sıcaklık ayarı (0,1) ve karar tablolarının birlikte kullanılmasıyla elde edildi. 20 öğrenci üzerinde 11 yanıt tam tutarlı, 8'i orta düzeyde tutarlı ve 1'i tutarsız çıktı.

Aynı çalışma bir uyarı da içeriyor: Şubat 2025'teki bir ChatGPT-4o güncellemesinden sonra, aynı istem ve ölçüt tablosuyla bile notlar kaydı. Güncelleme öncesindeki sonuçlarda tutarlı yanıt sayısı 12, orta düzey 5, tutarsız 3'tü. Yani bir yapay zeka aracıyla bugün elde ettiğiniz tutarlılığın yarın aynı kalacağının garantisi yok. Çalışma küçük, tek kurumlu ve ağırlıklı olarak öğretmenin kendi hazırladığı ölçütlere dayanıyor; yazarlar "adalet"i öğrenci grupları arasında eşitlik olarak değil, standartların tutarlı uygulanması olarak tanımlıyor.

## Adalet ve önyargı

Yapay zekanın notu farklı öğrenci gruplarına eşit mi davranıyor? Bu soru ayrı bir inceleme gerektiriyor. Bir [arXiv ön baskısında](https://arxiv.org/pdf/2607.14605), ince ayarlı bir Gemma-3-27B modeli, TOEFL11 derlemindeki 12.100 yazıyı (11 ana dil grubundan 1.100'er yazı) puanladı. Model, her başarı bandında Avrupa dillerini ana dil olarak konuşanların (Almanca, Fransızca, İtalyanca, İspanyolca) yazılarına, Doğu Asya dillerini (Japonca, Korece, Çince) konuşanlarınkinden yüksek ham puan verdi; fark, bantlara göre 0,21 ile 0,33 puan arasındaydı. Yazar bunun gerçek bir yeterlik farkından mı yoksa model önyargısından mı kaynaklandığını söyleyemiyor, çünkü elde yalnızca bant düzeyinde etiketler var; ayrıca tek model denendi ve bazı gruplarda örnek sayısı çok küçük. Bu bulgu kesin bir önyargı kanıtı sayılmaz, ama grup farklarını ölçmeden notlandırma aracına güvenmemek için iyi bir gerekçe. Önyargı kavramı için [yapay zeka önyargısı](/sozluk/yapay-zeka-onyargisi/) sözlük maddesine bakabilirsiniz.

## Yazılı geri bildirim ve sınav sorusu hazırlama

Not vermek yerine yalnızca geri bildirim üretmek daha düşük riskli bir kullanım gibi görünüyor, ama burada da öğretmenin gözden geçirmesi gerekiyor. Sınav sorusu hazırlama konusunda bir [arXiv çalışmasında](https://arxiv.org/html/2507.05629v2) araştırmacılar, veri bilimi derslerinde ağırlıklı olarak Gemini ile ders notlarından çoktan seçmeli sorular üretti, öğretim üyeleri bu soruları gözden geçirdikten sonra derste kullandı. Yazarlar üretilen soruların kabaca üçte ikisinin kendi ölçütlerini karşılamadığını bildiriyor. Tekrarlayan 12 sorun türü arasında olgu hataları, uydurma içerik, soru kökünde ipucu verilmesi, tekrarlanan veya belirsiz şıklar ve çok kolay çeldiriciler var. Yazarların sonucu açık: insan doğrulaması vazgeçilmez. Bu çalışma yaklaşık 60 öğrencilik bir ders üzerinde ve düşük riskli tekrar çalışması için yapıldı; sınav sorusu olarak değerlendirilmesi başka bir iş. Uydurma bilgi riski için [halüsinasyon](/sozluk/halusinasyon/) maddesi yardımcı olur.

## Türkiye'de durum ve resmi çerçeve

MEB'in yayımladığı [öğretmenler için yapay zeka rehberi](https://www.meb.gov.tr/ogretmenler-icin-yapay-zeka-destekli-egitim-rehberi-hazirlandi/haber/37690/tr), araçları dört alanda sınıflandırıyor ve bunlardan biri ölçme-değerlendirme ile geri bildirim. Rehber, etik ilkeler arasında adalet ve eşitlik, mahremiyet ve veri güvenliği, şeffaflık ve hesap verebilirliği sayıyor. [Milliyet'in 27 Mart 2025 tarihli haberine](https://www.milliyet.com.tr/gundem/egitimde-yapay-zeka-asistani-7338459) göre MEB, Açık Uçlu Soruların Yapay Zekâ ile Değerlendirilmesi Projesi'ni o yıl tamamlamayı hedefliyor, ancak yetkililer projenin o sırada LGS ve YKS'de kullanılamadığını belirtiyor. Projenin güncel durumunu Bakanlığın duyurularından kontrol edin.

## Öğretmen kontrolü nasıl korunur

Yukarıdaki bulgulardan çıkan pratik ilkeler:

1. **Yüksek riskli notlarda son kararı siz verin.** Yapay zeka notu bir ikinci görüş olarak, örneğin kendi notunuzla karşılaştırmak için kullanılabilir; tek başına sonuç sayılmamalı.
2. **Ölçüt tablonuzu yazılı ve ayrıntılı hazırlayın.** Net ölçüt ve örnek yanıtlar, değişkenliği azaltan yaklaşımlar arasında.
3. **Aynı yanıtı birkaç kez notlandırtıp tutarlılığı deneyin.** Ayrıca bir model güncellemesinden sonra yeniden kontrol edin.
4. **Gruplar arası farkı izleyin.** Özellikle ana dili Türkçe olmayan veya yazım güçlüğü olan öğrencilerin notlarında sistematik fark var mı bakın.
5. **Üretilen soruları tek tek doğrulayın.** Cevap anahtarı, çeldiriciler ve olgusal içerik dahil.
6. **Öğrenci verisini koruyun.** Adı, numarası gibi bilgileri araca yazmadan çalışın; ayrıntı için [yapay zeka kullanırken kişisel verileri koruma](/rehber/yapay-zeka-kullanirken-kisisel-verileri-koruma/) rehberine bakın.

Değerlendirmeyi yapay zekaya karşı korumak da ayrı bir konu. [Jisc'in 2025 güncellemesine](https://nationalcentreforai.jiscinvolve.org/wp/2025/06/24/ai-detection-assessment-2025/) göre yapay zekayı tespit etmeye çalışmak yerine güvenli (denetimli) bileşenler içeren değerlendirmeler tasarlamak, birçok alan için tek uzun vadeli çözüm olabilir; ancak aynı yazı, yapay zekanın birçok özgün değerlendirmeyi de geçebildiğini, dolayısıyla yeniden tasarımın tek başına yeterli olmadığını belirtiyor.

Özetle yapay zeka, ölçme ve değerlendirmede zaman kazandıran bir taslak üreticisi olabilir; ama notun adil, tutarlı ve savunulabilir olması için öğretmenin ölçütü, kontrolü ve sorumluluğu devrede kalmalı.
