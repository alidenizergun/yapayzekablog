---
title: "E-keşif ve dava yönetiminde yapay zeka: teknoloji destekli inceleme nasıl çalışıyor?"
description: "Milyonlarca belgeyi elemek için kullanılan teknoloji destekli inceleme (TAR) ve üretken yapay zeka, ABD ve İngiltere mahkemelerinde nasıl karşılandı? Türkiye'deki belge ibrazı çerçevesiyle birlikte pratik bir bakış."
date: 2026-12-02
summary:
  - "Teknoloji destekli inceleme (TAR), insanların etiketlediği örneklerden öğrenip belgeleri ilgililik sırasına dizer; ABD ve İngiltere mahkemeleri 2015 ve 2016 kararlarında bunu kabul etti."
  - "Mahkemeler sonucu ölçmeyi ister: örnekleme, anma (recall) ve kesinlik (precision) oranları ile doğrulama adımı yöntemin savunulabilirliğini belirler."
  - "Türkiye'de HMK'nın belge ibrazı hükümleri tarafların dayandığı belgelere ve ibrazına karar verilen belirli belgelere odaklanır; e-keşif hizmetleri dava hazırlığı için de sunuluyor."
level: Orta
topic: İş ve kariyer
terms: [makine-ogrenmesi, uretken-yapay-zeka, buyuk-dil-modeli, halusinasyon, yapay-zeka]
sector: hukuk
faq:
  - q: "Teknoloji destekli inceleme (TAR) nedir?"
    a: "Makine öğrenmesi araçlarının, avukatların etiketlediği belgelerden öğrenip diğer belgeleri ilgili olma ihtimaline göre sıraladığı bir inceleme yöntemidir. Torys'un anlatımında TAR 1.0 insanların seçtiği bir kontrol kümesine, sürekli aktif öğrenme (CAL) ise inceleme sürerken yapılan etiketlemelere dayanır."
  - q: "Mahkemeler yapay zekayla belge incelemeyi kabul ediyor mu?"
    a: "ABD'de Hâkim Peck 2015'te, bir tarafın TAR kullanmasının mahkemelerce kabul edildiğini yazdı. İngiltere'de Master Matthews 2016'da Pyrrho kararında öngörücü kodlamaya (predictive coding) izin verdi. Her iki karar da somut dosyanın koşullarına bağlıdır."
  - q: "Üretken yapay zeka, TAR'ın yerini alıyor mu?"
    a: "Torys'a göre üretken yapay zeka hız ve doğrulukta etkili olabilir, ancak belge başına maliyeti şimdilik TAR'dan yüksek olabilir ve insan denetimi gerekir. Kendi kendine inceleme yapan sistemlerde yanlışlık riski önemli sayılıyor."
  - q: "Türkiye'de e-keşif var mı?"
    a: "HMK m. 219 tarafların delil olarak dayandığı belgeleri mahkemeye sunmasını, m. 220 ise karşı tarafın elindeki belgenin ibrazına karar verilmesini düzenler. Büyük veri kümelerinde ise bazı hukuk büroları ve danışmanlık şirketleri e-keşif araçlarıyla dava ve soruşturma hazırlığı hizmeti sunuyor."
sources:
  - title: "Rio Tinto PLC v. Vale, S.A. (S.D.N.Y., 2 Mart 2015), Justia"
    url: "https://law.justia.com/cases/federal/district-courts/new-york/nysdce/1:2014cv03042/426347/207"
  - title: "Pyrrho Investments Ltd v MWB Property Ltd [2016] EWHC 256 (Ch), National Archives"
    url: "https://caselaw.nationalarchives.gov.uk/ewhc/ch/2016/256"
  - title: "Torys: I, Robot-Reviewer? Generative AI and the future of eDiscovery"
    url: "https://www.torys.com/our-latest-thinking/resources/forging-your-ai-path/generative-ai-and-the-future-of-ediscovery"
  - title: "KPMG Türkiye: Elektronik keşif süreçlerinde yapay zekanın kullanımı"
    url: "https://kpmg.com/tr/tr/services/advisory/usulsuzluk-onleme-inceleme-ticari-uyusmazlik-ve-uyum/elektronik-kesif-sureclerinde-yapay-zekanin-kullanimi.html"
  - title: "HMK madde 219: Tarafların belgeleri ibrazı zorunluluğu"
    url: "https://av-saimincekas.com/kanun/hukuk-muhakemeleri-kanunu/madde-219-hmk/"
  - title: "HMK madde 220: Tarafın belgeyi ibraz etmemesi"
    url: "https://av-saimincekas.com/kanun/hukuk-muhakemeleri-kanunu/madde-220-hmk/"
  - title: "Köksal Avukatlık: Digital Evidence and eDiscovery"
    url: "https://koksal.av.tr/en/services/digital-evidence-ediscovery/"
---

Büyük bir davada elektronik belge sayısı, insan gözüyle taranamayacak kadar artabiliyor. E-posta, mesajlaşma yazışması ve dosya yığınlarının dava için ayıklanıp incelenmesine e-keşif (eDiscovery) deniyor. Bu rehber, yapay zekanın bu işte nasıl kullanıldığını, ABD ve İngiltere mahkemelerinin yaklaşımını ve Türkiye'deki belge ibrazı çerçevesiyle farkı anlatıyor. Metin hukuki görüş değildir; hukuki durum ülkeden ülkeye değişir ve bu yazıdaki bilgiler 2 Aralık 2026 itibarıyla derlenmiştir.

## E-keşif süreci neyi kapsıyor

KPMG Türkiye'nin sayfasında e-keşif şu adımlarla tarif ediliyor: davayla ilgili olabilecek verilerin belirlenmesi, verilerin ve meta verilerin (tarih, yazar, alıcı gibi bilgiler) korunması, güvenli biçimde toplanıp tutanakla kayıt altına alınması, ilgisiz belgelerin ayrılması ve kalanların hukuki statüsüne göre incelenmesi. Yapay zeka asıl olarak son iki aşamada, yani ayıklama ve incelemede devreye giriyor. Aynı sayfa doğal dil işleme ve makine öğrenmesinin e-posta gibi yapılandırılmamış verilerde isim, tarih ve konum tespitinde, bir belge işaretlendiğinde benzerlerinin önerilmesinde kullanıldığını söylüyor.

## Teknoloji destekli inceleme (TAR) nedir

[Torys'un anlatımına](https://www.torys.com/our-latest-thinking/resources/forging-your-ai-path/generative-ai-and-the-future-of-ediscovery) göre TAR (Technology Assisted Review), makine öğrenmesi araçlarının belgeleri ilgili olma ihtimaline göre sıraladığı bir yöntem. İki ana biçimi var:

- **TAR 1.0:** İnsanların seçtiği bir kontrol kümesi ve kararlılık testi kullanılır.
- **Sürekli aktif öğrenme (CAL, yani TAR 2.0):** Sistem, inceleyiciler belgeleri etiketledikçe sıralamayı sürekli günceller; böylece inceleme daha erken başlayabilir.

Temel fikir şu: avukatlar belgelerin bir kısmını okuyup "ilgili" ya da "ilgisiz" diye işaretler, yazılım bu örneklerden öğrenir ve geri kalanı sıralar. Tüm belgeyi insanların okumasına gerek kalmaz; ancak sonucun doğruluğunu ölçmek zorunludur.

## ABD'de mahkeme yaklaşımı: Rio Tinto kararı

New York Güney Bölgesi'nde Hâkim Andrew Peck, [Rio Tinto v. Vale kararında](https://law.justia.com/cases/federal/district-courts/new-york/nysdce/1:2014cv03042/426347/207) (2 Mart 2015) tarafların kendi aralarında anlaştığı bir TAR protokolünü onayladı. Karar, aynı hâkimin üç yıl önceki Da Silva Moore kararına dönüyor ve bir tarafın TAR kullanmasının mahkemelerce kabul gördüğünü yazıyor. Hâkim ayrıca TAR'a anahtar kelime aramasından ya da elle incelemeden daha yüksek bir ölçüt uygulanmaması gerektiğini belirtiyor.

Kararın pratik açıdan öğretici yanları şunlar:

- **Şeffaflık tartışması:** Taraflar anlaşmazsa, örnek (seed) küme belgelerinin karşı tarafa açılıp açılmayacağı konusunda içtihat bölünmüş durumda. Hâkim bu soruyu karara bağlamadı, çünkü protokol zaten gizli olmayan tüm kontrol ve örnek küme belgelerinin açıklanmasını öngörüyordu. CAL kullanıldığında örnek kümenin önemi azalıyor; karşı taraf sonucu istatistiksel anma tahmini ve örnekleme ile denetleyebiliyor.
- **Ölçüm:** Protokolde anma (ilgili belgelerin ne kadarının bulunduğu) ve kesinlik (bulunanların ne kadarının gerçekten ilgili olduğu) tanımlanmış. İstatistiksel olarak geçerli örnek, yüzde 95 güven düzeyinde artı eksi yüzde 2 hata payı olarak belirlenmiş; milyon belgelik bir küme için bu 2.395 belgelik bir örnek demek.
- **Doğrulama:** Belge teslimi öncesinde, ilgisiz sayılan belgelerden alınan bir örnekle ima edilen anma oranı karşı tarafa bildirilecek. Yazılımın değerlendiremediği belgeler elle incelenecek.

Karar, protokolü mahkemenin dayattığı değil tarafların anlaştığı bir düzen olarak onaylıyor ve belirli bir araç ya da satıcıyı önermiyor.

## İngiltere'de Pyrrho kararı

İngiltere ve Galler Yüksek Mahkemesi'nde Master Matthews, 16 Şubat 2016 tarihli [Pyrrho Investments v MWB Property kararında](https://caselaw.nationalarchives.gov.uk/ewhc/ch/2016/256) öngörücü kodlamanın kullanımını onayladı. Yedekleme kasetlerinden geri yüklenen yaklaşık 17,6 milyon elektronik dosya, mükerrerlerin ayıklanmasıyla yaklaşık 3,1 milyona inmişti. Elle inceleme en az birkaç milyon sterline mal olacaktı; öngörücü kodlamanın tahmini maliyeti ise yaklaşık 181.988 ile 469.049 euro arasındaydı (aylık barındırma ücreti ayrıca).

Mahkemenin gerekçeleri arasında şunlar var: Yöntemin elle incelemeden ya da anahtar kelime artı elle incelemeden daha az doğru sonuç verdiğine dair bir kanıt yok, yazılım kıdemli bir avukatın yaklaşımını tüm belgelerde tutarlı biçimde uyguluyor, İngiliz usul kuralları yöntemi yasaklamıyor ve dava değeri maliyeti orantılı kılıyor. Taraflar yöntem üzerinde anlaşmıştı ve duruşma tarihi uzak olduğu için yöntem yetersiz kalırsa başka seçeneklere dönülebilecekti.

Bu iki karar, yöntemin hiçbir davada zorunlu ya da her davada uygun olduğunu söylemiyor. Belge sayısı, maliyet, dava değeri ve tarafların uzlaşması kararlarda belirleyici olmuş.

## Üretken yapay zeka e-keşfi nasıl değiştiriyor

Torys, üretken yapay zekanın belge incelemede üç yaklaşımla ortaya çıktığını anlatıyor: avukatların incelediği belgelerle eğitilen ve yoğun insan doğrulaması gerektiren yardımlı inceleme, sürekli doğrulama ve geri bildirim ekleyen yinelemeli yardımlı inceleme ve ağırlıklı olarak inceleme protokolüne ve modelin kendi kalite kontrolüne dayanan özerk inceleme. Aynı kaynak, özerk incelemede yanlışlık riskinin hatırı sayılır olduğunu ve belge başına maliyetin şimdilik TAR'dan yüksek olabildiğini belirtiyor. Ayrıcalıklı (avukat-müvekkil gizliliği kapsamındaki) belgelerin yanlışlıkla karşı tarafa verilmesi de başlıca risk olarak sayılıyor.

Büyük dil modellerinin uydurma bilgi üretmesi (halüsinasyon) bu bağlamda başka bir biçim alır: bir belgeyi yanlış sınıflandırmak. Bu nedenle çıktıyı örneklemeyle ölçmek ve avukat denetimi, hangi yöntem kullanılırsa kullanılsın temel şart. Torys ayrıca, öngörülen tasarrufun avukatın hukuki yargı ve savunulabilir araç kullanma yükümlülüğünü ortadan kaldırmadığını vurguluyor.

## Türkiye'de durum

Türkiye'de belge ibrazı Hukuk Muhakemeleri Kanunu'nun (HMK) hükümlerine dayanıyor. [HMK m. 219](https://av-saimincekas.com/kanun/hukuk-muhakemeleri-kanunu/madde-219-hmk/) her tarafın delil olarak dayandığı, elindeki belgeleri mahkemeye sunmasını öngörüyor; elektronik belgelerde çıktı verilir, talep edilirse incelenebilir bir elektronik kopya sunulur. [HMK m. 220](https://av-saimincekas.com/kanun/hukuk-muhakemeleri-kanunu/madde-220-hmk/) ise belgenin ispat için zorunlu olduğu ve talebin yerinde bulunduğu hâllerde mahkemenin ibraz için süre vermesini, süre içinde ibraz edilmemesinde karşı tarafın belgenin içeriğine ilişkin beyanının kabul edilebilmesini düzenliyor.

Maddelerin metni, delil olarak dayanılan ve ispat için zorunlu belgeler üzerine kuruludur.
Türkiye'de e-keşif hizmetleri de sunuluyor. [Bir hukuk bürosunun hizmet sayfasında](https://koksal.av.tr/en/services/digital-evidence-ediscovery/) e-posta, mesajlaşma uygulaması ve ERP kayıtlarının adli imajlama ve delil zinciri ile toplanması, tarih aralığı, kişi ve kavrama göre daraltılması, mükerrerlerin ayıklanması ve avukat incelemesine sunulması anlatılıyor. Çalışan verileri söz konusu olduğunda KVKK sınırlarına, yani belirli amaç, orantılılık ve çalışana önceden bildirime dikkat edilmesi gerektiği de aynı sayfada vurgulanıyor. Kişisel veri boyutu için [KVKK ve yapay zeka araçları](/rehber/kvkk-ve-yapay-zeka-araclari/) rehberine bakabilirsiniz.

## Avukat ve hukuk birimi için pratik adımlar

1. **Amacı netleştirin:** İç soruşturma, dava hazırlığı ya da yabancı bir mahkemenin talebi için farklı kurallar geçerli olabilir; önce hangi hukukun uygulandığını belirleyin.
2. **Ölçüm planı yapın:** Hangi örnekleme ve anma hedefinin kullanılacağını baştan yazın; Rio Tinto protokolü böyle bir çerçeve örneği sunuyor.
3. **Ayrıcalıklı belgeleri ayırın:** Üretken yapay zekayla incelemede gizli belgelerin karşı tarafa gitmemesi için ayrıca kontrol adımı koyun.
4. **Veriyi koruyun:** Sunucusu yurt dışında olan bir araca belge yüklemeden önce sözleşme ve veri aktarımı koşullarını kontrol edin.
5. **İnsan doğrulamasını bırakmayın:** Araç ne kadar gelişmiş olursa olsun, kararın sorumluluğu avukattadır.

Genel bakış için [avukatlar için yapay zeka](/rehber/avukatlar-icin-yapay-zeka/) ve [şirket hukuk birimlerinde yapay zeka](/rehber/sirket-hukuk-birimlerinde-yapay-zeka/) rehberleri de yardımcı olur. Uydurma bilgi riskinin mahkemedeki sonuçları için [uydurma içtihat riski](/rehber/hukukta-yapay-zeka-uydurma-ictihat-riski/) rehberine göz atabilirsiniz.
