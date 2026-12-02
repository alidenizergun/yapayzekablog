---
title: "Öğrenciler için yapay zeka ile çalışma rehberi: kopya değil, öğrenme"
description: "Yapay zekayı ödevi yaptırmak için değil öğrenmek için kullanmanın yolları: ipucu isteme, açıklatma, test sorusu üretme ve not çıkarma. Matematik, OECD ve ders çalışma deneylerinden bulgularla, sınırlarıyla birlikte."
date: 2026-12-02
summary:
  - "Yaklaşık 1.000 lise öğrencisiyle yapılan bir deneyde kısıtsız sohbet botu kullanan grup, yapay zeka yokken yapılan sınavda botu hiç kullanmayanlardan yüzde 17 daha kötü sonuç aldı."
  - "İpucu veren, cevabı doğrudan söylemeyen bir öğretmen tasarımlı araç bu zararı büyük oranda önledi; OECD de genel amaçlı araçların çıktıyı iyileştirip öğrenmeyi iyileştirmeyebileceğini belirtiyor."
  - "Güvenli yol: önce kendiniz deneyin, ipucu ve açıklama isteyin, üretilen soruları ve özetleri kaynaktan doğrulayın, ders kuralına uyun."
level: Başlangıç
topic: Eğitim ve öğrenme
terms: [halusinasyon, istem, sohbet-botu, uretken-yapay-zeka]
sector: egitim
faq:
  - q: "Yapay zeka ile çalışmak öğrenmeyi kötüleştirir mi?"
    a: "Nasıl kullandığınıza bağlı. PNAS'ta yayımlanan bir deneyde kısıtsız GPT-4 erişimi, erişim kalktığında yüzde 17 daha düşük sınav sonucuyla ilişkiliydi; ipucu veren korumalı sürümde bu etki büyük oranda görülmedi."
  - q: "Yapay zekadan test sorusu hazırlatmak işe yarar mı?"
    a: "Tekrar çalışması için faydalı olabilir ama sorular hatalı çıkabiliyor. Bir ders çalışmasında üretilen çoktan seçmeli soruların kabaca üçte ikisi araştırmacıların ölçütlerini karşılamadı; soruları ders notlarınızdan kontrol edin."
  - q: "Ödevde yapay zeka kullanabilir miyim?"
    a: "Bu dersin ve kurumun kuralına bağlı. Yönergede açık ifade yoksa kullanmadan önce öğretmeninize ya da öğretim üyenize sorun ve kullanımı belirtin."
  - q: "ChatGPT'nin çalışma modu öğrenmeyi artırıyor mu?"
    a: "OpenAI'ın aktardığı erken sonuçlara göre mikroekonomi sınavına hazırlananlarda çalışma modu bağıl olarak yaklaşık yüzde 15 daha yüksek puanla ilişkiliydi; nörobilimde fark net değildi. Bunlar şirketin kendi anlattığı, analizi sürmekte olan sonuçlar."
sources:
  - title: "PNAS: Generative AI without guardrails can harm learning, Evidence from high school mathematics"
    url: "https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html"
  - title: "Wharton Knowledge: Without Guardrails, Generative AI Can Harm Education"
    url: "https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education"
  - title: "OECD: Digital Education Outlook 2026"
    url: "https://www.oecd.org/en/publications/2026/01/oecd-digital-education-outlook-2026_940e0dd8.html"
  - title: "European Commission, Digital Skills and Jobs Platform: OECD Digital Education Outlook 2026, how generative AI can support learning when used well"
    url: "https://digital-skills-jobs.europa.eu/en/latest/news/oecd-digital-education-outlook-2026-how-generative-ai-can-support-learning-when-used"
  - title: "OpenAI: Understanding AI and learning outcomes"
    url: "https://openai.com/index/understanding-ai-and-learning-outcomes/"
  - title: "arXiv: Enhancing Student Learning with LLM-Generated Retrieval Practice Questions"
    url: "https://arxiv.org/html/2507.05629v2"
---

Yapay zeka ile ödev yapmak kolay; asıl soru, bunun öğrenmenize ne yaptığı. Araştırmalar iki şeyi ayırmamız gerektiğini gösteriyor: bir görevi başarıyla tamamlamak ile gerçekten öğrenmek aynı şey değil. Bu rehber, yapay zekayı öğrenmeyi destekleyecek biçimde kullanmanın yollarını ve bunu destekleyen deney bulgularını anlatıyor. Daha genel bir giriş için [öğrenciler için yapay zeka](/rehber/ogrenciler-icin-yapay-zeka/), sınav dönemi için [sınav hazırlığında yapay zeka](/rehber/sinav-hazirliginda-yapay-zeka/) rehberine de bakabilirsiniz.

## Araştırmalar ne gösteriyor

En çok anılan çalışma, Hamsa Bastani ve arkadaşlarının [PNAS'ta yayımlanan alan deneyi](https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html). Yaklaşık 1.000 lise matematik öğrencisi iki farklı yapay zeka öğretmenine eriştiler. Biri standart bir ChatGPT arayüzünü taklit eden "GPT Base", diğeri öğrenmeyi korumak için hazırlanmış istemlerle çalışan "GPT Tutor"du. [Wharton'ın anlatımına göre](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education) çalışma Türkiye'deki lise öğrencileriyle yapıldı ve üçüncü bir grup yalnızca ders kitabı ve notlarıyla çalıştı.

Sonuçlar iki aşamalıydı:

- **Pratik sırasında (yapay zeka açıkken):** GPT Base grubu yüzde 48, GPT Tutor grubu yüzde 127 daha iyi sonuç aldı.
- **Sınavda (yapay zeka yokken):** GPT Base grubu, yapay zekaya hiç erişmeyenlerden yüzde 17 daha kötü performans gösterdi. GPT Tutor grubu ise kontrol grubuyla hemen hemen aynı düzeydeydi.

Yazarlar, kısıtsız kullanan öğrencilerin yapay zekayı pratik sırasında bir "koltuk değneği" gibi kullandığını, sonra tek başlarına daha kötü performans gösterdiğini bildiriyor. Wharton'ın aktardığına göre yapay zeka kullanan öğrenciler kendi becerilerine fazla güveniyordu. Korumalı sürüm, cevabı doğrudan vermek yerine ipucu veriyor ve öğretmen girdisi içeriyordu; zararı büyük oranda önleyen bu tasarımdı.

[OECD'nin 2026 Dijital Eğitim Görünümü raporunun](https://www.oecd.org/en/publications/2026/01/oecd-digital-education-outlook-2026_940e0dd8.html) [bir özeti](https://digital-skills-jobs.europa.eu/en/latest/news/oecd-digital-education-outlook-2026-how-generative-ai-can-support-learning-when-used) benzer bir sonuca varıyor: genel amaçlı araçlar görev performansını artırabiliyor, ama yapay zeka çıkarıldığında, örneğin sınavda, bu kazançlar azalıyor ya da tersine dönebiliyor. Düşünmeyi sohbet botlarına devretmenin "üstbilişsel tembellik" yaratıp katılımı ve uzun vadeli beceri gelişimini azaltabileceği de belirtiliyor. Öğretim için tasarlanmış eğitim araçlarında ise daha kalıcı faydalar görülüyor.

## Genel sohbet botu mu, öğretim için tasarlanmış araç mı

OECD özetindeki ayrım pratikte önemli: öğretim amacıyla tasarlanmış yapay zeka araçları, diyalog yoluyla öğrenciye gerçek zamanlı uyum sağlayabiliyor ve daha kalıcı faydalarla ilişkilendiriliyor. Genel amaçlı bir sohbet botu ise varsayılan olarak sizi hızlı cevaba götürür. Okulunuz ya da öğretmeniniz öğrenme amaçlı bir araç öneriyorsa onu denemekte fayda var; genel bir botu kullanıyorsanız yukarıdaki ipucu yaklaşımını kendiniz istemle kurmanız gerekir. Yapay zeka destekli çalışmada kendinize fazla güvenmemek de önemli: Wharton'ın aktardığına göre deneydeki öğrenciler becerilerini olduğundan yüksek görüyordu; bu yüzden gerçekten öğrenip öğrenmediğinizi araç olmadan sınayın.

## Öğrenmeyi destekleyen kullanım biçimleri

Bulguların ortak çizgisi şu: yapay zeka çabanızı artırıyorsa işe yarıyor, çabanızın yerine geçiyorsa zarar verebiliyor. Bunu günlük çalışmaya şöyle çevirebilirsiniz:

1. **Önce kendiniz deneyin.** Bir soruyu yapay zekaya sormadan önce çözmeye çalışın; takıldığınız yeri yazın. Yapay zeka açıkken iyi giden pratik, sınavdaki performansı tek başına göstermiyor.
2. **Cevap değil ipucu isteyin.** Korumalı sürümün farkı ipucu vermesiydi. Benzer bir istemle ("Çözümü söyleme, bir sonraki adım için ipucu ver, sonra bana soru sor") aynı mantığı kendiniz uygulayabilirsiniz. [İyi istem yazma](/rehber/iyi-istem-nasil-yazilir/) rehberi bu konuda yardımcı olur. OpenAI'ın çalışma modu da benzer biçimde cevap yerine adım adım yönlendirme, anlama kontrolü ve rehberli alıştırmaya dayanıyor.
3. **Açıklatın, sonra kendiniz anlatın.** Bir kavramı yapay zekaya açıklattıktan sonra aynısını kendi cümlelerinizle yazın ve bota yanlışlarınızı sorun. Böylece tembellik değil, geri bildirim almış olursunuz.
4. **Yapay zeka olmadan kendinizi sınayın.** Sınavda araç olmayacaksa, tekrarın bir bölümünü de araçsız yapın. Deneyde sorun tam da araç kalkınca ortaya çıkıyordu.

## Test sorusu üretme ve not çıkarma

Kendi ders notunuzdan soru ürettirmek, tekrar çalışmasında yaygın bir kullanım. Bir [arXiv çalışmasında](https://arxiv.org/html/2507.05629v2) yaklaşık 60 lisans öğrencisi, veri bilimi derslerinde yapay zekanın ders içeriğinden ürettiği çoktan seçmeli sorularla tekrar yaptı; bu soruları öğretim üyeleri önceden gözden geçirmişti. Yapay zeka destekli tekrarın yapıldığı haftaların sınavında ortalama yüzde 89, tekrarın yapılmadığı haftaların sınavında yüzde 73 çıktı. Ancak çalışma yarı deneysel tasarımlı, küçük ve kısa süreli; iki bölüm farklı konuları kapsadığından fark yalnızca yöntemden kaynaklanmıyor olabilir.

Daha önemli bulgu kalite sorunu: yazarlar üretilen soruların kabaca üçte ikisinin kendi standartlarını karşılamadığını bildiriyor. Sorunlar arasında olgu hataları, uydurma içerik, soru kökünde ipucu verilmesi ve belirsiz şıklar var. Bu yüzden:

- Soruları kendi ders notlarınıza veya kitabınıza dayanarak üretin ve yanıtları kaynaktan doğrulayın.
- Yanlış çıkan cevap anahtarını ezberlemeyin; emin olmadığınızda öğretmeninize sorun. Uydurma bilgi riski için [halüsinasyon](/sozluk/halusinasyon/) maddesine bakabilirsiniz.
- Cevabı görmeden önce kendiniz hatırlamaya çalışın; çalışmada incelenen yöntem tam olarak bu tür tekrar (retrieval practice) idi.

Not çıkarma ve özetlemede de aynı mantık geçerli: Özeti kendi notunuzun yerine koymak, düşünme emeğini devretmek anlamına gelir; önce kendiniz özetleyip sonra aracın özetiyle karşılaştırmak daha sağlıklı bir yol. Aracın özetini ders kaynağıyla karşılaştırmayı ihmal etmeyin.

## Kopya ile öğrenme arasındaki çizgi

Kural kurumdan kuruma ve dersten derse değişiyor. Neyin serbest olduğu dersin yönergesinde yazıyor; ödevi yapay zekaya yazdırıp kendi emeğiniz gibi sunmak ile öğrenmek için yardım almak ayrı şeyler. Yönergede belirsizlik varsa kullanmadan önce öğretmeninize sorun, izin verilen kullanımı açıkça belirtin ve çalışma taslaklarınızı saklayın. Üniversite düzeyindeki kurallar için [üniversitelerde yapay zeka ve akademik dürüstlük](/rehber/universitelerde-yapay-zeka-ve-akademik-durustluk/) rehberi var. Kendi bilgilerinizi, okul belgelerinizi ya da kişisel verilerinizi araca yazarken de dikkatli olun: [yapay zeka kullanırken kişisel verileri koruma](/rehber/yapay-zeka-kullanirken-kisisel-verileri-koruma/) rehberi işinize yarar.

## Üretici araçların iddiaları

Şirketler de kendi araçlarının öğrenmeye etkisini ölçüyor. OpenAI, [4 Mart 2026 tarihli yazısında](https://openai.com/index/understanding-ai-and-learning-outcomes/) nörobilim ve mikroekonomi sınavlarına hazırlanan 300'den fazla üniversite öğrencisiyle yapılan rastgele atamalı bir çalışmayı özetliyor. Kontrol grubunda Google Arama, YouTube ve yapay zeka özetleri kapatılmıştı. Mikroekonomide çalışma modu sunulan öğrenciler kontrol grubundan bağıl olarak yaklaşık yüzde 15 daha yüksek puan aldı; nörobilimde sonuçlar olumlu yöndeydi ama kontrol grubundan net ayrışmıyordu. Şirket analizin sürdüğünü, etkinin kalıcılığının açık bir soru olduğunu ve kullanımın çok değişken olduğunu da belirtiyor. Bir ürün sahibinin kendi ürünü hakkındaki erken sonuçlarını bağımsız çalışmalarla birlikte okumak gerekir.

## Kısa kontrol listesi

- Soruyu önce kendim denedim mi?
- Cevap yerine ipucu veya açıklama mı istedim?
- Ürettirdiğim bilgiyi ders kaynağından doğruladım mı?
- Araç olmadan da yapabildiğimi sınadım mı?
- Dersin yapay zeka kuralına uyuyor muyum ve kullanımımı belirtiyor muyum?

Yapay zeka iyi kullanıldığında kişisel bir çalışma arkadaşı olabilir; kötü kullanıldığında, öğrendiğinizi sanıp öğrenemediğiniz bir yanılsamaya dönüşebilir.
