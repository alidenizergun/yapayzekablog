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
photo:
  id: "kJb6IoKk7d8"
  url: "https://images.unsplash.com/photo-1613448701454-58603376c9d5?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTB8fHBob3RvJTIwbGlicmFyeSUyMGFyY2hpdmUlMjBzZWFyY2h8ZW58MXwwfHx8MTc5NjI0OTA5OHww&ixlib=rb-4.1.0"
  alt: "grayscale photo of books on shelves"
  author: "William Schilling"
  authorUrl: "https://unsplash.com/@wil119"
  link: "https://unsplash.com/photos/grayscale-photo-of-books-on-shelves-kJb6IoKk7d8"
photo2:
  id: "5utYi64hnJ0"
  url: "https://images.unsplash.com/photo-1762627105132-f6ed848a23bf?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTN8fHBob3RvJTIwbGlicmFyeSUyMGFyY2hpdmUlMjBzZWFyY2h8ZW58MXwwfHx8MTc5NjI4MTQ5OHww&ixlib=rb-4.1.0"
  alt: "Rows of white archive boxes on wooden shelves"
  author: "Luke Caunt"
  authorUrl: "https://unsplash.com/@lukec1778"
  link: "https://unsplash.com/photos/rows-of-white-archive-boxes-on-wooden-shelves-5utYi64hnJ0"
sources:
  - title: "Introducing Mistral Multimodal Embed"
    url: "https://mistral.ai/news/mistral-multimodal-embed"
    publisher: "Mistral AI"
---

Mistral AI, Clipstral adıyla da anılan Mistral Multimodal Embed modelini 30 Kasım'da duyurdu. Model görüntüleri, video kliplerini ve metni ortak bir gömme (embedding) uzayına taşıyor; böylece metinle görsel veya video aramak mümkün oluyor.

Modelin toplam parametre sayısı 1,24 milyar. Bunun 409 milyonu görüntü, 50 milyonu uzay-zaman video kodlayıcısı, 783 milyonu metin kodlayıcısına ait. Model görüntüleri özgün çözünürlük ve en-boy oranında işliyor ve 36 dili kapsayan çok dilli bir ölçümde değerlendirilmiş.

Mistral'in paylaştığı sonuçlara göre model, 4 milyar parametreye kadar olan açık ağırlıklı çok modlu modeller arasında görüntü ve video aramada en güçlü performansı sunuyor. Görüntü sınıflandırmada ise PE-Core-G'nin modelin önünde yer aldığı belirtiliyor. Karşılaştırmalar 4 milyar parametreye kadar olan modeller arasında yapıldı.

Modelin ağırlıkları ve çıkarım kodu Hugging Face'te Apache 2.0 lisansıyla yayımlandı. Model hızlı çıkarım ve esnek dağıtım sunduğunu söylüyor. Kullanım alanları arasında metinle görsel ve video arama, sıfır örnekli sınıflandırma ve veri seti temizliği sayılıyor.
