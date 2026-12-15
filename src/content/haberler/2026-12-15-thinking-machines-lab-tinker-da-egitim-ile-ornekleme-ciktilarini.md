---
title: "Thinking Machines Lab, Tinker'da eğitim ile örnekleme çıktılarını birebir eşitleyen KL0'ı açtı"
spot: "Thinking Machines Lab, model geliştirme platformu Tinker'a KL0 özelliğini ekledi. Eğitim ve örnekleme tarafı artık aynı girdilerde bit düzeyinde aynı sonucu üretiyor; desteklenen modellerin çoğunda ek ücret yok."
category: araclar
tags: ["ThinkingMachinesLab", "Tinker", "PekistirmeliOgrenme"]
date: 2026-12-15T05:02:49+03:00
image: kod
popularity: 22
imageQuery: "server room cables"
whyItMatters: "Pekiştirmeli öğrenmede eğitim ve örnekleme tarafının aynı sonucu üretmemesi, hata ayıklamayı zorlaştıran bir belirsizlik kaynağıydı. KL0 bu farkı kaldırdığı için ekiplerin sorunları daha net ayırt etmesini sağlıyor."
keyPoints:
  - "KL0, Tinker'da eğitim ve örnekleme çıktılarını bit düzeyinde eşitliyor."
  - "Desteklenen modellerin çoğunda ek ücret alınmıyor."
  - "MLA veya SWA gibi mimarilere sahip bazı modellerde özellik varsayılan olarak kapalı."
byNumbers:
  - value: "0,00112"
    label: "Qwen3.6-35B-A3B için KL0 kapalıyken ortalama sapma"
  - value: "0,00019"
    label: "Qwen3.8-27B için KL0 kapalıyken ortalama sapma"
  - value: "256"
    label: "Denemelerde adım başına örnekleme sayısı"
sources:
  - title: "Thinking Machines Lab Adds Zero-Mismatch RL Training to Tinker"
    url: "https://www.unite.ai/thinking-machines-lab-adds-zero-mismatch-rl-training-to-tinker/"
    publisher: "Unite.AI"
---

Thinking Machines Lab, model eğitim platformu Tinker'a KL0 adlı yeni bir özellik getirdiğini 14 Aralık 2026'da duyurdu. Özellik, eğitim (trainer) ve örnekleme (sampler) tarafındaki sayısal farkları ortadan kaldırıyor. Aynı girdi ve aynı ağırlıklar verildiğinde iki taraf her token için aynı olasılık değerlerini üretiyor.

Şirkete göre Tinker kullanıcıları, desteklenen modellerin çoğunda eğitim ile örnekleme arasındaki uyumsuzluğu sıfırlayabiliyor ve bunun için ek ücret ödemiyor. Şirket, özelliğin işlem hızına etkisinin ihmal edilebilir düzeyde olduğunu söylüyor.

KL0 her mimaride açık değil. Kullanılabilirlik, modele özel bir izin listesine bağlı; MLA veya SWA gibi mimari özellikler nedeniyle bazı modellerde varsayılan olarak yok. Thinking Machines, bu modellerde de KL0'ı çoğu zaman iç doğrulama amacıyla kendi tarafında uyguluyor.

## Ölçümler ve bulunan hatalar

Şirketin eşzamanlı pekiştirmeli öğrenme denemelerinde, KL0 kapalıyken ortalama sapma Qwen3.6-35B-A3B için 0,00112, Qwen3.8-27B için 0,00019 olarak ölçüldü. Denemeler DeepMath veri setinde, 32 dereceli LoRA ile 100 adım ve adım başına 256 örnekleme üzerinden yapıldı.

Birebir eşleşme şartı, ekibin birkaç gizli hatayı bulmasını da sağladı: SGLang'in Mamba radix önbelleği ile çakışmalı zamanlayıcısı arasındaki bir yarış durumu, FlashAttention'ın kayan pencere arayüzündeki bir birim kayması ve Inkling'in LM-head çıktılarındaki ve bir BF16 kontrol noktasındaki hassasiyet uyumsuzlukları.

KL0, politika gecikmesinin beklendiği eşzamansız pekiştirmeli öğrenmede sıfır sapma gerektirmiyor. Bu durum için Tinker, bilerek yapılan politika kaymasına yönelik StableReinforce seçeneğini sunuyor. Yeniden başlatmalar ve kademeli güncellemeler kısa süreli uyumsuzluğa yol açabiliyor; şirket bunun kısa sürede kendiliğinden düzeldiğini belirtiyor.
