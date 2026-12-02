---
title: "Ai2, web sitelerini kullanan açık kaynaklı ajan modeli MolmoWeb 2'yi yayımladı"
spot: "Ai2, ekranı görüp tarayıcıda iş yapan MolmoWeb 2 ajanlarını 4, 9 ve 27 milyar parametreli üç boyutta yayımladı. Ağırlıklar, eğitim verisi, kod ve değerlendirme araçları da açık."
category: ajanlar
tags: ["Ai2", "MolmoWeb", "AçıkKaynak"]
date: 2026-12-02T20:00:29+03:00
image: kod
popularity: 34
imageQuery: "web browser on computer"
photo:
  id: "zG5eJiDIPdk"
  url: "https://images.unsplash.com/photo-1762330917439-78d1a00e3fe5?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8Nnx8d2ViJTIwYnJvd3NlciUyMG9uJTIwY29tcHV0ZXJ8ZW58MXwwfHx8MTc5NjIzMTA2M3ww&ixlib=rb-4.1.0"
  alt: "Browser logos displayed on a laptop screen"
  author: "Zulfugar Karimov"
  authorUrl: "https://unsplash.com/@zulfugarkarimov"
  link: "https://unsplash.com/photos/browser-logos-displayed-on-a-laptop-screen-zG5eJiDIPdk"
photo2:
  id: "GQOylIn892U"
  url: "https://images.unsplash.com/photo-1763568258367-1c52beb60be7?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTN8fHdlYiUyMGJyb3dzZXIlMjBvbiUyMGNvbXB1dGVyfGVufDF8MHx8fDE3OTYyMzEwNjN8MA&ixlib=rb-4.1.0"
  alt: "Laptop screen displaying code and data charts"
  author: "Daniil Komov"
  authorUrl: "https://unsplash.com/@dkomow"
  link: "https://unsplash.com/photos/laptop-screen-displaying-code-and-data-charts-GQOylIn892U"
whyItMatters: "Eğitim tarifinin ve verinin açık paylaşılması, araştırmacıların bu ajanları kendi başına yeniden üretmesine ve geliştirmesine imkan veriyor."
keyPoints:
  - "MolmoWeb 2, 4, 9 ve 27 milyar parametreli üç boyutta yayımlandı."
  - "Ağırlıklar, eğitim verisi, kod ve değerlendirme araçları açık."
  - "En büyük model Online-Mind2Web'de yüzde 75,3 başarı elde etti."
byNumbers:
  - value: "yüzde 75,3"
    label: "Online-Mind2Web başarısı (en büyük model)"
  - value: "yüzde 46,0"
    label: "Odysseys tam tamamlama oranı"
  - value: "34.000"
    label: "Eğitim verisindeki gezinme kaydı"
sources:
  - title: "Ai2 Releases MolmoWeb 2 With Open Training Recipe for Web Agents"
    url: "https://www.unite.ai/ai2-releases-molmoweb-2-with-open-training-recipe-for-web-agents/"
    publisher: "Unite.AI"
---

Ai2, 2 Aralık'ta ekran görüntülerini yorumlayarak web sitelerinde iş yapan MolmoWeb 2 ajanlarını duyurdu. Modeller 4, 9 ve 27 milyar parametreli; ağırlıkların yanında eğitim verisi, kod ve değerlendirme araçları da paylaşıldı. Hugging Face koleksiyonunda üç boyutun hem nihai hem ara kontrol noktaları bulunuyor.

Modeller Qwen3.5 tabanından başlıyor, iki aşamalı denetimli ince ayar ve ardından canlı web sitelerinde pekiştirmeli öğrenmeyle eğitiliyor. Eğitim verisi MolmoWebMix 2, yaklaşık 34.000 gezinme kaydı içeriyor. Pekiştirmeli öğrenmedeki ödülü, insan etiketleriyle 106 kayıtlık karşılaştırmada yüzde 76 oranında örtüşen bir model yargıç veriyor.

En büyük model Online-Mind2Web'de denetimli eğitimden sonra yüzde 64,8, pekiştirmeli öğrenmeden sonra yüzde 75,3 başarıya ulaştı. Odysseys testinde tam tamamlama oranı yüzde 37,8'den yüzde 46,0'a çıktı ve Claude Opus 4.6'nın yüzde 44,5'ini geçti. WebVoyager'da ise yüzde 94,2 ile GLM-5.3-Flash'ın yüzde 95,4'ünün gerisinde kaldı.

Ai2, en büyük modelin reddetme davranışının da geliştiğini bildiriyor: WebTailBench-Refusals puanı yüzde 61,9'dan yüzde 95,5'e çıktı. Depo Apache 2.0 lisanslıdır. Modeller vLLM ile sunulabiliyor; depoda ajanın düşüncelerini ve eylemlerini gösteren, gezintiyi izin verilen sitelerle sınırlayan bir Chrome yan paneli eklentisi de var.
