---
title: "Google DeepMind, kanser ilaç araştırmaları için açık ağırlıklı CellGemma modelini yayımladı"
spot: "Google DeepMind, hücrelerin ilaçlara ve gen düzenlemeye nasıl tepki vereceğini tahmin eden CellGemma'yı yayımladı. Model tek bir GPU'lu iş istasyonunda çalışabiliyor ve Apache 2.0 lisansıyla açık."
category: arastirma
tags: ["GoogleDeepMind", "CellGemma", "Kanser", "AçıkAğırlık"]
date: 2026-12-01T20:03:58+03:00
image: modeller
popularity: 48
brand: deepmind
imageQuery: "laboratory cancer cells microscope"
photo:
  id: "W2OVh2w2Kpo"
  url: "https://images.unsplash.com/photo-1576086476234-1103be98f096?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTF8fGxhYm9yYXRvcnklMjBjYW5jZXIlMjBjZWxscyUyMG1pY3Jvc2NvcGV8ZW58MXwwfHx8MTc5NjE0NDYwNHww&ixlib=rb-4.1.0"
  alt: "gree fur"
  author: "National Cancer Institute"
  authorUrl: "https://unsplash.com/@nci"
  link: "https://unsplash.com/photos/gree-fur-W2OVh2w2Kpo"
photo2:
  id: "1PpyUZceg_I"
  url: "https://images.unsplash.com/photo-1631556097152-c39479bbff93?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8M3x8bGFib3JhdG9yeSUyMGNhbmNlciUyMGNlbGxzJTIwbWljcm9zY29wZXxlbnwxfDB8fHwxNzk2MTQ0NjA0fDA&ixlib=rb-4.1.0"
  alt: "Fluorescent blue cells with irregular shapes against a dark background"
  author: "National Cancer Institute"
  authorUrl: "https://unsplash.com/@nci"
  link: "https://unsplash.com/photos/fluorescent-blue-cells-in-dark-background-1PpyUZceg_I"
whyItMatters: "Küçük ve açık bir modelin tek GPU'da çalışabilmesi, ilaç araştırması yapan küçük laboratuvarların da bu tür simülasyonlara erişmesini kolaylaştırıyor. Sonuçlar şimdilik DeepMind'ın kendi testlerine dayanıyor."
keyPoints:
  - "CellGemma, hücrelerin ilaç ve gen müdahalelerine tepkisini tahmin ediyor."
  - "Model tek GPU'lu bir iş istasyonunda çalışabiliyor."
  - "Ağırlıklar Apache 2.0 lisansıyla Hugging Face ve Google AI Studio'da."
byNumbers:
  - value: "564 milyondan fazla"
    label: "Eğitimde kullanılan hücre durumu"
  - value: "32"
    label: "Referansı geçtiği kıyaslama değerlendirmesi"
  - value: "1 milyondan fazla"
    label: "İlk testteki sanal simülasyon"
sources:
  - title: "Google DeepMind launches lightweight CellGemma model to accelerate cancer treatment research"
    url: "https://siliconangle.com/2026/12/01/google-deepmind-launches-lightweight-cellgemma-model-to-accelerate-cancer-treatment-research/"
    publisher: "SiliconANGLE"
---

Google DeepMind, insan hücrelerinin ilaçlara ve gen düzenleme gibi müdahalelere nasıl tepki vereceğini tahmin eden CellGemma modelini 1 Aralık'ta duyurdu. Amaç, araştırmacıların deneme yanılma yoluyla yaptığı deney sayısını azaltmak.

Model, Google'ın hafif Gemma 4 E4B mimarisi üzerine kurulu. SiliconANGLE'ın aktardığına göre tek bir grafik işlemcili standart bir iş istasyonunda çalışabiliyor; bu sayede laboratuvarlar bulut maliyetinden kaçınabiliyor ve hassas verilerini kendi bünyesinde tutabiliyor. CellGemma, DeepMind'ın bir yıl önce Yale araştırmacılarıyla geliştirdiği 27 milyar parametreli Cell2Sentence-Scale modelinin yaklaşık altıda biri büyüklüğünde.

Eğitimde küçük molekül ilaçlar, sitokinler, CRISPR gen müdahaleleri ve gerçek hasta tümör veri setlerini kapsayan 564 milyondan fazla hücre durumu kullanıldı. DeepMind, modelin nüfus ortalamasına dayalı standart bir istatistiksel referansa göre yaklaşık yüzde 50 daha fazla gerçek biyolojik sinyali yakaladığını söylüyor. CellGemma, 32 kıyaslama değerlendirmesinin tamamında bu referansı geçen tek model olarak anılıyor.

İlk testte araştırmacılar 20.000 gen ve 15.000 küçük molekül ilacı kapsayan 1 milyondan fazla sanal simülasyon çalıştırdı. Hedef, tümör hücrelerindeki GPNMB yüzey proteininin düzeyini artırarak CAR T hücrelerinin bu hücreleri hedef almasını sağlamaktı. Birkaç aday ilaç, dirençli tiroid kanseri hücre hatlarında GPNMB düzeyini yükseltti ve CAR T hücreleri immünoterapiye direnen tümör hücrelerini yok etti.

Modelin ağırlıkları Apache 2.0 lisansıyla Hugging Face ve Google AI Studio üzerinden indirilebiliyor.
