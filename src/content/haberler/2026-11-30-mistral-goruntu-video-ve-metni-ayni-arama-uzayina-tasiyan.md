---
title: "Mistral, görüntü, video ve metni aynı arama uzayına taşıyan açık ağırlıklı modeli yayımladı"
spot: "Mistral AI, 1,24 milyar parametreli ve Apache 2.0 lisanslı Mistral Multimodal Embed modelini duyurdu. Model görüntü, video ve çok dilli metni tek bir gömme uzayında birleştiriyor."
category: modeller
tags: ["Mistral", "AçıkKaynak", "Gömme"]
date: 2026-11-30T21:30:15+03:00
image: modeller
popularity: 38
brand: mistral
imageQuery: "photo library archive search"
whyItMatters: "Görsel arşivlerini kendi sunucusunda aramak isteyen şirketler için ticari kullanıma izin veren, tek GPU'da çalışan açık bir seçenek ortaya çıktı."
keyPoints:
  - "Mistral Multimodal Embed görüntü, video ve metni tek bir gömme uzayında birleştiriyor."
  - "Model 1,24 milyar parametreli ve Apache 2.0 lisansıyla Hugging Face'te yayımlandı."
  - "Tek bir H100 veya H200 GPU'da çalışabiliyor."
sources:
  - title: "Introducing Mistral Multimodal Embed"
    url: "https://mistral.ai/news/mistral-multimodal-embed"
    publisher: "Mistral AI"
---

Mistral AI, Clipstral adıyla da anılan Mistral Multimodal Embed modelini 30 Kasım'da duyurdu. Model görüntüleri, video kliplerini ve metni ortak bir gömme (embedding) uzayına taşıyor; böylece metinle görsel veya video aramak mümkün oluyor.

Modelin toplam parametre sayısı 1,24 milyar. Bunun 409 milyonu görüntü, 50 milyonu uzay-zaman video kodlayıcısı, 783 milyonu metin kodlayıcısına ait. Model görüntüleri özgün çözünürlük ve en-boy oranında işliyor ve 36 dili kapsayan çok dilli bir ölçümde değerlendirilmiş.

Mistral'in paylaştığı sonuçlara göre model, 4 milyar parametreye kadar olan açık ağırlıklı çok modlu modeller arasında görüntü ve video aramada en güçlü performansı sunuyor. Görüntü sınıflandırmada ise PE-Core-G'nin modelin önünde yer aldığı belirtiliyor. Karşılaştırmalar 4 milyar parametreye kadar olan modeller arasında yapıldı.

Modelin ağırlıkları ve çıkarım kodu Hugging Face'te Apache 2.0 lisansıyla yayımlandı. Model hızlı çıkarım ve esnek dağıtım sunduğunu söylüyor. Kullanım alanları arasında metinle görsel ve video arama, sıfır örnekli sınıflandırma ve veri seti temizliği sayılıyor.
