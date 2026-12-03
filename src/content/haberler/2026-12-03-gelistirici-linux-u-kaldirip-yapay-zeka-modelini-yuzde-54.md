---
title: "Geliştirici Linux'u kaldırıp yapay zeka modelini yüzde 54 hızlandırdı, kazancın çoğu Linux'ta da var"
spot: "Alexey Fateev'in yalnızca assembly ile yazdığı llm.asm çekirdeği, küçük bir dil modelini llama.cpp'den yüzde 54 hızlı çalıştırdı. TechRadar'a göre kazancın yaklaşık üçte ikisi Linux açıkken de elde ediliyor."
category: arastirma
tags: ["llmasm", "Qwen", "Çıkarım", "AçıkKaynak"]
date: 2026-12-03T03:02:49+03:00
image: kod
popularity: 28
imageQuery: "computer motherboard processor"
photo:
  id: "cMoE2tU_BbM"
  url: "https://images.unsplash.com/photo-1758549885423-819fd86e04f0?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTF8fGNvbXB1dGVyJTIwbW90aGVyYm9hcmQlMjBwcm9jZXNzb3J8ZW58MXwwfHx8MTc5NjI1NjE2NHww&ixlib=rb-4.1.0"
  alt: "Close-up of a computer processor chip on circuit board"
  author: "He Junhui"
  authorUrl: "https://unsplash.com/@he_junhui"
  link: "https://unsplash.com/photos/close-up-of-a-computer-processor-chip-on-circuit-board-cMoE2tU_BbM"
photo2:
  id: "8WFcelVBOoI"
  url: "https://images.unsplash.com/photo-1555617778-02518510b9fa?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8NXx8Y29tcHV0ZXIlMjBtb3RoZXJib2FyZCUyMHByb2Nlc3NvcnxlbnwxfDB8fHwxNzk2MjU2MTY0fDA&ixlib=rb-4.1.0"
  alt: "grey CPU chip at the center of black motherboard"
  author: "Christian Wiediger"
  authorUrl: "https://unsplash.com/@christianw"
  link: "https://unsplash.com/photos/grey-cpu-chip-at-the-center-of-black-motherboard-8WFcelVBOoI"
whyItMatters: "Sonuç, yerel çıkarım hızında işletim sistemini kaldırmaktan çok bellek yönetimi gibi ayarların belirleyici olabileceğini gösteriyor. Yine de proje tek bir küçük modelle ve tek bir işlemciyle sınırlı."
keyPoints:
  - "llm.asm, Qwen3-0.6B'yi saniyede 78,89 token ile çalıştırdı; llama.cpp 51,08 token'da kaldı."
  - "Linux üzerinde çalışan aynı motor 69,24 token/sn'ye ulaştı."
  - "İstem işlemede llm.asm, llama.cpp'nin gerisinde kaldı."
format: kisa
byNumbers:
  - value: "yüzde 54"
    label: "llama.cpp'ye göre en iyi hız artışı"
  - value: "78,89 token/sn"
    label: "Çekirdeğin üretim hızı"
  - value: "51,08 token/sn"
    label: "llama.cpp ortalaması"
sources:
  - title: "Developer 'deletes Linux' to make AI run up to 54% faster — but most of the speed boost never needed Linux gone"
    url: "https://www.techradar.com/pro/developer-deletes-linux-to-make-ai-run-up-to-54-percent-faster-but-most-of-the-speed-boost-never-needed-linux-gone"
    publisher: "TechRadar"
---

Geliştirici Alexey Fateev, 25 Kasım 2026'da X'te duyurduğu llm.asm adlı projesinde, yalnızca NASM assembly ile yazılmış, MIT lisanslı bir x86-64 çekirdeği üzerinde Alibaba'nın Qwen3-0.6B modelini çalıştırdı. Çekirdek ilk sürümde 24.252 bayt; model ağırlıkları ise yaklaşık 614 MiB.

Testler 48 çekirdekli AMD EPYC 7642 işlemcide, 4 iş parçacığıyla yapıldı. Çekirdek saniyede 78,89 token üretirken llama.cpp 51,08 token'da kaldı; yüzde 54'lük fark, çekirdeğin en iyi sonucu ile llama.cpp'nin üç çalıştırma ortalaması arasında. Aynı çıkarım motoru normal bir Linux programı olarak çalıştırıldığında 69,24 token/sn'ye ulaştı; yani kazancın yaklaşık üçte ikisi Linux varken de görüldü. Linux'u kaldırmanın katkısı iş parçacığı sayısına göre yüzde 7 ile 14 arasında.

Fateev, bare-metal kazancının büyük kısmını 2 MiB'lık bellek sayfalarına bağlıyor. Linux da bunları destekliyor, ancak llama.cpp bu ayarla denenmedi. Çekirdek ayrıca sanal makine (QEMU/KVM) içinde ölçüldü, gerçek donanımda değil.

İstem işleme tarafında ise llm.asm geride: 34 token'lık bir istemde 26,7 ile 160,8 token/sn, llama.cpp ise 56 ile 1.113 token/sn.
