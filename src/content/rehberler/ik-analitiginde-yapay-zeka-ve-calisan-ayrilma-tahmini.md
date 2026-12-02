---
title: "İK analitiğinde yapay zeka ve çalışan ayrılma tahmini: ne işe yarar, nerede sınır çizilmeli?"
description: "Çalışan ayrılma (attrition) tahmini, bağlılık anketi analizi ve ücret analitiği ne sunuyor, hangi hataları yapıyor? Yanlış pozitifler, yanlılık, KVKK ve AB Yapay Zeka Yasası açısından sınırları ve tahminlerin yanlış kullanımını anlatan rehber."
date: 2026-12-02
summary:
  - "Ayrılma tahmini modelleri bir karar değil olasılık üretir; satıcıların yüzde 90 ve üzeri doğruluk iddiaları, SHRM'de aktarılan bir uzman görüşüne göre gerçekçi aralığın (yüzde 70-80) üzerinde."
  - "Adı belli çalışanlara etiket yapıştırmak yerine ekip düzeyinde, toplulaştırılmış sonuçlarla çalışmak hem yanlış pozitif zararını hem de hukuki riski azaltır."
  - "AB Yapay Zeka Yasası işyerinde duygu çıkarımını yasaklıyor ve istihdam sistemlerini yüksek riskli sayıyor; Türkiye'de KVKK'nın aydınlatma ve veri azaltma ilkeleri geçerli."
level: Orta
topic: Güvenlik ve gizlilik
terms: [makine-ogrenmesi, yapay-zeka-onyargisi, aciklanabilir-yapay-zeka, dogal-dil-isleme, egitim-verisi]
sector: insan-kaynaklari
faq:
  - q: "Yapay zeka kimin işten ayrılacağını doğru tahmin edebilir mi?"
    a: "Kısmen. Modeller geçmiş verideki örüntüleri yakalayabilir, ancak rakip hamleleri ve piyasa ücretleri gibi iç veride görünmeyen etkenleri kaçırır. SHRM'de Gartner uzmanına atfedilen görüşe göre gerçekçi doğruluk yüzde 70-80 aralığında; yüksek yanlış pozitif oranı da asıl tehlike."
  - q: "Ayrılma riski yüksek çıkan çalışanın adı yöneticiye verilmeli mi?"
    a: "Kaynaklardaki uzman görüşleri tersini öneriyor: yönetici bu bilgiyi bir kez öğrenince 'unutamaz' ve çalışanı etiketleyebilir. Toplulaştırılmış ve anonim raporlama, riskli ekip ve nedenlere odaklanmak daha güvenli."
  - q: "İşyerinde çalışanın duygusunu yapay zekayla ölçmek yasal mı?"
    a: "AB Yapay Zeka Yasası, tıbbi veya güvenlik gerekçeleri dışında işyerinde biyometrik veriden duygu çıkaran sistemleri yasaklıyor. Türkiye'de uygulama KVKK ilkeleri ve hukuk danışmanınızın değerlendirmesiyle belirlenir."
  - q: "Bağlılık anketi yorumlarını yapay zekayla analiz etmek gizliliği bozar mı?"
    a: "Risk var: SHRM'in aktardığına göre yazım tarzı kişiyi belli edebiliyor, bazı araçlar bu yüzden yorumları standart özetlere dönüştürüyor. Yine de anonimlik sözünü verirken küçük gruplarda sonuç göstermeyin ve analizin amacını çalışanlara açıkça söyleyin."
sources:
  - title: "SHRM: The Dangers of Using Predictive Analytics to Gauge Employee Flight Risk (2020)"
    url: "https://www.shrm.org/resourcesandtools/hr-topics/technology/pages/dangers-using-predictive-analytics-employee-flight-risk.aspx"
  - title: "Frontiers in Big Data: Explainable attrition risk scoring for managerial retention decisions in human resource analytics"
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12832383"
  - title: "SHRM: How Generative AI Is Transforming Engagement Surveys (2023)"
    url: "https://shrm.org/topics-tools/news/technology/how-generative-ai-is-transforming-engagement-surveys"
  - title: "SHRM: Employee Sentiment Analysis Shows HR How Employees Feel (2019)"
    url: "https://shrm.org/topics-tools/news/technology/employee-sentiment-analysis-shows-hr-feels"
  - title: "CDT Europe: EU AI Act Brief Pt. 4, AI at Work"
    url: "https://cdt.org/insights/eu-ai-act-brief-pt-4-ai-at-work/"
  - title: "Baker McKenzie: EU Pay Transparency Directive, Beyond the Deadline"
    url: "https://www.bakermckenzie.com/en/insight/publications/2026/06/european-union-pay-transparency-directive-beyond-the-deadline"
  - title: "FFK Partner Hukuk: İşveren için KVKK uyum süreci 2026"
    url: "https://www.ffkpartnerhukuk.com.tr/isveren-icin-kvkk-uyum-sureci-2026-calisan-verileri-aydinlatma-yukumlulugu-ve-is-hukuku-rehberi/"
  - title: "KVKK: İş Yerlerinde Üretken Yapay Zekâ Araçlarının Kullanımı"
    url: "https://www.kvkk.gov.tr/Icerik/8674/is-yerlerinde-uretken-yapay-zeka-araclarinin-kullanimi"
---

İK analitiği, çalışan verisinden iş kararlarına destek olacak örüntüler çıkarmayı hedefler: kim ayrılmaya yatkın, bağlılığı ne düşürüyor, ücret yapısında tutarsızlık var mı? Yapay zeka bu işi hızlandırıyor, ama konu insanların kariyeri olduğu için yanlış bir tahminin bedeli yüksek. Bu rehber, ayrılma (attrition) tahmininin, bağlılık anketi analizinin ve ücret ile yetenek analitiğinin ne sunduğunu, nerede yanıldığını ve etik ile KVKK açısından nerede sınır çizilmesi gerektiğini anlatıyor. Metin hukuki görüş değildir; uygulamaya geçmeden önce hukuk veya KVKK danışmanınızla çalışın.

## Ayrılma tahmini nasıl çalışıyor

Ayrılma tahmini, geçmişte işten ayrılan ve ayrılmayan çalışanların verisinden bir makine öğrenmesi modeli eğitir; model, bugünkü çalışanlar için "ayrılma olasılığı" üretir. Kullanılan veriler genellikle kıdem, ücret, iş memnuniyeti, ortam memnuniyeti ve fazla mesai gibi alanlardır.

[Frontiers in Big Data'da 2026 başında yayımlanan bir çalışma](https://pmc.ncbi.nlm.nih.gov/articles/PMC12832383), bu yaklaşımın tipik bir örneği. Yazarlar, Kaggle'daki IBM çalışan ayrılma veri setinde (1.470 kayıt, çalışanların yaklaşık yüzde 16,1'i ayrılmış) dokuz algoritmayı karşılaştırdı. En iyi sonucu rastgele orman (Random Forest) modeli verdi: yüzde 96,33 doğruluk, yüzde 83,97 duyarlılık (recall). Modelin açıklamaları, işte geçen yıl sayısının, ortam ve iş memnuniyetinin ve aylık gelirin tutarlı biçimde etkili olduğunu gösterdi.

Bu rakamlara şüpheyle bakmak gerekir; çünkü yazarların kendi sınırlılık notları var: veri seti küçük ve yazarlar tarafından sentetik olarak tanımlanıyor, tek bir zaman kesitini yansıtıyor, davranışsal veri içermiyor ve makalede ayrı bir adalet (fairness) değerlendirmesi yok. Kısacası, bir laboratuvar başarısı gerçek bir şirkette aynı sonucu vereceğini garanti etmiyor.

## Tahminler neden yanılır

SHRM'in 2020 tarihli [haberinde](https://www.shrm.org/resourcesandtools/hr-topics/technology/pages/dangers-using-predictive-analytics-employee-flight-risk.aspx) uzmanların dile getirdiği sorunlar bugün de geçerli:

- **Şişirilmiş doğruluk iddiaları:** Bazı satıcılar yüzde 90 ve üzeri doğruluk vaat ediyor. Gartner'dan Helen Poitevin, yüzde 70-80'in daha gerçekçi olduğunu ve çok sayıda yanlış pozitifin asıl tehlike olduğunu söylüyor.
- **Yanıltıcı değişkenler:** İşe gidiş süresi bir gösterge olabilir; ancak geçici bir taşınma yolu 30 dakika uzatıyorsa model yanlış okuyabilir.
- **Yalnızca iç veri:** Mercer'den Matthew Stevenson'ın belirttiği gibi, yalnızca şirket içi veriyle çalışan model rakiplerin hamlelerini, piyasa ücretlerini ve işgücü piyasasını göremez; oysa kalma ya da ayrılma kararlarını çoğu zaman bunlar etkiler.
- **Geçmişin yansıması:** Frontiers makalesi, geçmiş İK verisiyle eğitilen modellerin yaş, cinsiyet veya medeni durumla ilişkili örüntüleri öğrenip ayrımcılığa yol açabileceğini hatırlatıyor. Ayrıntı için [yapay zeka yanlılığı](/rehber/yapay-zeka-ile-ise-alim-ve-onyargi/) rehberine bakın.

Bu nedenle bir ayrılma skorunu "kaçınılmaz sonuç" değil, "bu ekibe bakmak gerekebilir" uyarısı olarak okuyun. Bir skor neden ayrılındığını da söylemez; gerekçe için ayrıca çıkış görüşmeleri, yönetici ve çalışan konuşmaları gerekir. Açıklanabilir yöntemler (LIME ve SHAP gibi) skorun hangi değişkenlerden etkilendiğini göstererek bu konuda yardımcı olabilir.

## Tahminin yanlış kullanımı

Asıl risk modelin kendisinden çok çıktının nasıl kullanıldığında. SHRM'in aktardığı uzman görüşlerine göre:

- **Etiketlenen çalışan:** Gartner'dan Poitevin, "bir yönetici bu bilgiyi bir daha unutamaz" diyerek adı belli çalışan listelerinin yöneticiyi önyargılı hale getirebileceğini söylüyor.
- **Destek yerine mahrum bırakma:** Lighthouse Research'ten Ben Eubanks, çıktıyı nihai hüküm saymanın riskine dikkat çekiyor: riskli görülen kişi eğitim ve gelişim fırsatlarından yoksun bırakılabilir, oysa bu fırsatlar kalıcılığı artıran şeylerdir. Bu durum tahmini kendini doğrulayan bir kehanete çevirebilir.
- **Eğitimsiz yöneticiler:** HRWins'ten George LaRocque, yöneticilerin zor konuşmaları yürütme konusunda çoğunlukla eğitilmediğini belirtiyor.

Aynı uzmanların önerileri şunlar: bireyler yerine toplulaştırılmış ve anonim ayrılma riski raporlayın, bulguları yönetim tarzı, gelişim fırsatları ve işgücü planlaması gibi genel kalıcılık stratejilerine bağlayın, dış piyasa verisini ekleyin ve tahminlerde hata payına yer bırakın. Pratikte bu, "Satış ekibinde ilk iki yıl içinde ayrılma yüksek, nedenlerine bakalım" demek; "Ayşe ayrılacak" demek değil.

## Bağlılık anketi analizi

Bağlılık anketlerinde sayısal puanları okumak kolaydır; zor olan açık uçlu yorumlardır. [SHRM'in 2023 tarihli yazısına](https://shrm.org/topics-tools/news/technology/how-generative-ai-is-transforming-engagement-surveys) göre üretken yapay zeka bu yorumları temalara ayırıp özetleyebiliyor; Qualtrics ve Quantum Workplace gibi sağlayıcılar yorum özeti araçları sunuyor. Altta yatan teknoloji doğal dil işleme.

Dikkat edilecek noktalar şunlar:

- **Anonimlik:** Aynı yazı, yazım tarzı yüzünden kişiyi belli edebilir; çalışanlar bunu düşünürse dürüst yazmayabilir. Yazıda Qualtrics'in yorumları kimliği gizleyen standart özetlere çevirdiği anlatılıyor.
- **Veri kalitesi:** SHRM'in 2019 tarihli [duygu analizi yazısı](https://shrm.org/topics-tools/news/technology/employee-sentiment-analysis-shows-hr-feels), analizin ancak yeterli sayıda çalışan yeterli metin yazarsa anlamlı olduğunu ve uzun ya da sık anketlerin çalışanları uzaklaştırabileceğini belirtiyor. Yazıdaki görüşlerin bir kısmı yazılım satıcılarının temsilcilerine ait; bağımsız bir doğruluk değerlendirmesi içermiyor.
- **Eylem:** Gartner'ın 3.500 çalışanla yaptığı bir ankete dayanan aktarıma göre katılımcıların yalnızca yaklaşık üçte biri şirketin geri bildirime göre harekete geçeceğinden emindi. Analiz bir rapora dönüşüp eyleme dönüşmezse bir sonraki ankette katılım düşer.
- **Küçük gruplar:** Beş kişilik bir ekibin yorumlarını ayrı göstermek anonimliği fiilen ortadan kaldırır; asgari grup büyüklüğü belirleyin. Bu bir öneridir; kaynaklarda belirli bir eşik verilmiyor.

## Ücret ve yetenek analitiği

Ücret analitiği, benzer işlerdeki ücret farklarını bulmaya ve ayarlamaya yarar. [Baker McKenzie'nin](https://www.bakermckenzie.com/en/insight/publications/2026/06/european-union-pay-transparency-directive-beyond-the-deadline) Haziran 2026 tarihli değerlendirmesine göre AB Ücret Şeffaflığı Direktifi için üye devletlerin iç hukuka aktarma süresi 7 Haziran 2026'da doldu; yazı, işverenlerin İK, bordro ve ücret sistemlerinin güvenilir ücret verisi üretip üretemediğini sınamasını ve küçük karşılaştırma gruplarında mahremiyet ile toplulaştırma ihtiyacını dengelemesini öneriyor. Bu direktif AB üyesi ülkeler için geçerli; AB'de faaliyet gösteren şirketler açısından gündem olabilir.

Bu alandaki tuzak, kirli veriyle güvenilir sonuç beklemektir: iş tanımı ve kademe yapısı tutarsızsa, yapay zeka bu tutarsızlığı daha hızlı ve kendinden emin biçimde büyütür. Yetenek analitiğinde de aynı mantık geçerli. Yüksek potansiyelli çalışan listeleri veya terfi önerileri çıkaran modeller, geçmiş terfi kararlarındaki yanlılığı öğrenebilir. Bu tür çıktıları yalnızca tartışma başlatan bir girdi olarak kullanın, karar kaynağı olarak değil. Performans tarafı için [performans yönetiminde yapay zeka](/rehber/performans-yonetiminde-yapay-zeka/) rehberine bakabilirsiniz.

## Etik ve hukuki sınırlar

**AB tarafı.** CDT Europe'un [AB Yapay Zeka Yasası özetine](https://cdt.org/insights/eu-ai-act-brief-pt-4-ai-at-work/) göre yasa, tıbbi ya da güvenlik amacı dışında işyerinde biyometrik veriden duygu çıkaran sistemleri yasaklıyor (madde 5/1/f); işe alım, terfi, fesih, görev dağıtımı, izleme ve performans değerlendirmesinde kullanılan istihdam sistemleri ise Ek III'te yüksek riskli listesinde. Yüksek riskli sistem kullanan işverenin çalışan temsilcilerini ve etkilenen çalışanları önceden bilgilendirmesi gerekiyor (madde 26/7) ve karardan etkilenen kişinin anlamlı bir açıklama hakkı var (madde 86). Uygulama takvimi için güncel mevzuata bakın.

**Türkiye tarafı.** Türkiye'de çalışan verisinin işlenmesi KVKK kapsamında değerlendiriliyor. [FFK Partner Hukuk'un 2026 değerlendirmesine](https://www.ffkpartnerhukuk.com.tr/isveren-icin-kvkk-uyum-sureci-2026-calisan-verileri-aydinlatma-yukumlulugu-ve-is-hukuku-rehberi/) göre işveren, verinin hangi amaçla işlendiğini çalışana bildirmeli, aydınlatma ile açık rıza ayrı ele alınmalı, gereksiz veri istenmemeli ve saklama süreleri belirlenmeli; aynı yazı, yapay zeka destekli performans takibini 2026'da hukuki riskin arttığı uygulamalar arasında sayıyor. Çalışan e-postası, mesaj içeriği veya kamera verisinden ayrılma sinyali çıkarmak bu risk kategorisine girebilir. KVKK'nın [iş yerlerinde üretken yapay zeka rehberi](https://www.kvkk.gov.tr/Icerik/8674/is-yerlerinde-uretken-yapay-zeka-araclarinin-kullanimi) ise yazılı politika, anonimleştirme ve çıktılarda insan denetimini öneriyor; analitik işlerinde de kullanılabilecek ilkeler. Gözetim boyutu için [çalışan izleme ve yapay zeka](/rehber/calisan-izleme-ve-yapay-zeka/), veri koruma için [KVKK ve yapay zeka araçları](/rehber/kvkk-ve-yapay-zeka-araclari/) rehberlerine göz atın.

## Pratik kontrol listesi

1. **Amacı yazın:** "Neden ayrılıyorlar?" sorusu "kim ayrılacak?" sorusundan daha güvenli ve çoğu zaman daha yararlıdır.
2. **Veriyi azaltın:** Yalnızca amaca gerekli alanları kullanın; yaş, medeni durum gibi vekil değişkenleri ve davranışsal gözetim verisini dışarıda tutmayı düşünün.
3. **Toplulaştırın:** Sonuçları ekip düzeyinde raporlayın, bireysel skorları yöneticilere vermeyin.
4. **Doğruluğu doğru ölçün:** Ayrılanlar azınlıktır (örnek veri setinde yüzde 16,1); tek bir doğruluk oranına değil, yanlış pozitif sayısına ve duyarlılığa da bakın, modeli kendi şirketinizin verisinde sınayın.
5. **Yanlılığı sınayın:** Model hatalarını yaş, cinsiyet gibi gruplar arasında karşılaştırın.
6. **Çalışanları bilgilendirin:** Hangi verinin, ne amaçla ve kimler tarafından görüldüğünü açıkça duyurun; ilgili hukuki dayanağı danışmanınızla doğrulayın.
7. **Kararı insana bırakın:** Skor hiçbir terfi, ücret veya işten çıkarma kararının tek dayanağı olmasın.

Yapay zeka İK'ya çalışanları daha iyi anlamak için yeni bir mercek verir; ancak bu mercekle bakılan insanlardır ve model yanılabilir. Güveni korumak, tahminin kendisinden daha değerli.
