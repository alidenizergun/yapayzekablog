---
title: "Black Forest Labs, görsel üretim yöntemiyle çalışan ilk dil modeli Flung 8B'yi yayımladı"
spot: "Black Forest Labs, Flux görsel modellerindeki gürültüden üretim tekniğini metne uygulayan 8 milyar parametreli Flung 8B'yi yayımladı. Model kelimeleri tek tek yazmak yerine metin bloklarını bütün olarak şekillendiriyor."
category: modeller
tags: ["BlackForestLabs", "Flung", "DifüzyonModeli"]
date: 2026-12-10T23:03:14+03:00
image: modeller
popularity: 38
imageQuery: "abstract noise pattern texture"
whyItMatters: "Görsel üretimde yaygın olan difüzyon yöntemi dil modellerinde de denenmeye devam ediyor. Flung henüz otoregresif modellerin gerisinde ama hızla çalışan alternatif bir mimari sunuyor."
keyPoints:
  - "Flung 8B, Black Forest Labs'ın ilk dil modeli ve 8 milyar parametreli."
  - "Model metni 128 token'lık bloklar halinde gürültüden üretiyor."
  - "Model, Hugging Face'te araştırmacıların kullanımına sunuldu."
byNumbers:
  - value: "8 milyar"
    label: "Model parametre sayısı"
  - value: "6,5 token"
    label: "En hızlı ayarda geçiş başına üretim"
  - value: "yüzde 97'den yüzde 34'e"
    label: "Bilgi testinde yanlış cevap oranı"
sources:
  - title: "Black Forest Labs releases Flung 8B, its first language model built with its Flux image-generation technique"
    url: "https://the-decoder.com/black-forest-labs-releases-flung-8b-its-first-language-model-built-with-its-flux-image-generation-technique/"
    publisher: "The Decoder"
---

Black Forest Labs, ilk dil modeli Flung 8B'yi yayımladı. Adı Flux ve dil sözcüklerinden geliyor. Model, şirketin Flux görsel üreticilerindeki yaklaşımı metne uyguluyor: gürültüyle başlıyor ve adım adım temizleyerek metni ortaya çıkarıyor.

Geleneksel modeller soldan sağa tek tek kelime yazarken Flung birden fazla konumda aynı anda çalışıyor. Metni 128 token'lık bloklar halinde üretiyor ve daha önce yazdığı token'ları da düzeltebiliyor. En hızlı ayarında her geçişte ortalama 6,5 token üretiyor. Model yaklaşık bir trilyon token'lık açık veriyle sıfırdan eğitildi; yalnızca Qwen3'ün tokenizer'ı dışarıdan alındı.

Şirkete göre Flung, matematik, kodlama ve talimat izleme testlerinde LLaDA gibi benzer boyuttaki açık difüzyon modellerine eşit ya da onlardan iyi. Ancak OLMo 3 7B gibi otoregresif modeller hâlâ belirgin biçimde önde. Pekiştirmeli öğrenmeyle bilgi testinde yanlış cevap oranı yüzde 97'den yüzde 34'e düştü.

Model, Hugging Face'te araştırmacıların kullanımına sunuldu.
