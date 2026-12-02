---
title: "DeepSeek, Huawei Ascend çiplerinde kullandığı çıkarım kodunu açık kaynak yaptı"
spot: "DeepSeek, V4.1 Flash modelini Huawei'nin Ascend çiplerinde çalıştırmak için kullandığı üretim kodunu yayımladı. Kod Apache 2.0 lisansıyla DeepInfer deposunda açıldı."
category: donanim
tags: ["DeepSeek", "Huawei", "Ascend", "AçıkKaynak"]
date: 2026-12-02T09:03:54+03:00
image: altyapi
popularity: 38
brand: deepseek
imageQuery: "server rack data center"
photo:
  id: "hxzxtffcUY4"
  url: "https://images.unsplash.com/photo-1782338936873-f69a940b85bc?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTF8fHNlcnZlciUyMHJhY2slMjBkYXRhJTIwY2VudGVyfGVufDF8MHx8fDE3OTYxOTEzNzh8MA&ixlib=rb-4.1.0"
  alt: "Electronic circuit board with a prominent blue microchip"
  author: "Brecht Corbeel"
  authorUrl: "https://unsplash.com/@brechtcorbeel"
  link: "https://unsplash.com/photos/electronic-circuit-board-with-a-prominent-blue-microchip-hxzxtffcUY4"
whyItMatters: "Çin'li bir laboratuvarın, ürettiği modeli yerli çiplerde ticari ölçekte çalıştırdığını ve bunun kodunu paylaştığını gösteriyor; Ascend çipleri için hazır bir başlangıç noktası sunuyor."
keyPoints:
  - "DeepSeek, V4.1 Flash için Ascend çiplerinde kullandığı üretim çıkarım kodunu açtı."
  - "Kod, DeepInfer deposunda Apache 2.0 lisansıyla yayımlandı."
  - "Kod Nvidia Blackwell mimarisini de destekliyor."
byNumbers:
  - value: "yaklaşık 98.000"
    label: "Ortalama giriş token'ı"
  - value: "277 milisaniye"
    label: "İlk token'a kadar medyan süre"
  - value: "yaklaşık 138"
    label: "Akış başına saniyedeki token"
photo2:
  id: "pixabay-5015525"
  url: "/foto/px-5015525"
  alt: "switch, pc, computer, circuit, data processing"
  author: "ananitit"
  authorUrl: "https://pixabay.com/users/ananitit-15941811/"
  link: "https://pixabay.com/photos/switch-pc-computer-circuit-5015525/"
  source: "pixabay"
sources:
  - title: "DeepSeek opens production inference code for Huawei Ascend chips"
    url: "https://technode.com/2026/12/02/deepseek-opens-production-inference-code-for-huawei-ascend-chips/"
    publisher: "TechNode"
---

DeepSeek, V4.1 Flash modelini Huawei'nin Ascend çiplerinde çalıştırırken kullandığı üretim çıkarım (inference) kodunu açtı. Haberi 2 Aralık'ta TechNode duyurdu.

Kod; hesaplama çekirdekleri, iletişim, bellek yönetimi ve görev planlaması alanlarındaki optimizasyonları kapsıyor. Eşzamansız planlama ve JSON gibi biçimlerde yapılandırılmış çıktı üretme bileşenleri de, DeepSeek'in ticari çıkarım hizmetinde kullanılan parçalar arasında yer alıyor.

Kod, DeepInfer deposunda Apache 2.0 lisansıyla yayımlandı ve Nvidia'nın Blackwell mimarisini de destekliyor. Sistem, Ascend 950 donanımında zaten önemli miktarda üretim trafiğini karşılıyor.

DeepSeek'in 1 Aralık'ta paylaştığı iki saatlik çalışma özetine göre istekler ortalama yaklaşık 98.000 giriş token'ı içeriyor, ilk token'a kadar geçen medyan süre 277 milisaniye ve üretim hızı akış başına saniyede yaklaşık 138 token. Giriş token'larının çoğu önbellekten yararlandı. Rakamlar DeepSeek'in kendi kurulumuna ait.
