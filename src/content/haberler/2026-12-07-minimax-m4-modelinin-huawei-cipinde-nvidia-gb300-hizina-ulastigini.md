---
title: "MiniMax, M4 modelinin Huawei çipinde Nvidia GB300 hızına ulaştığını iddia etti"
spot: "MiniMax, 2,74 trilyon parametreli M4 modelinin Huawei Ascend 950DT çipinde çip başına saniyede 1.589 token ürettiğini söylüyor. Rakamlar bağımsız olarak doğrulanmadı."
category: donanim
tags: ["MiniMax", "Huawei", "Nvidia"]
date: 2026-12-07T19:02:02+03:00
image: altyapi
popularity: 40
brand: huawei
imageQuery: "semiconductor chip closeup"
photo:
  id: "pVva5ak22Cs"
  url: "https://images.unsplash.com/photo-1782330136047-e9bbeed68a10?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8OXx8c2VtaWNvbmR1Y3RvciUyMGNoaXAlMjBjbG9zZXVwfGVufDF8MHx8fDE3OTY2NTk0MzF8MA&ixlib=rb-4.1.0"
  alt: "A glowing microchip on a circuit board with light patterns"
  author: "Brecht Corbeel"
  authorUrl: "https://unsplash.com/@brechtcorbeel"
  link: "https://unsplash.com/photos/a-glowing-microchip-on-a-circuit-board-with-light-patterns-pVva5ak22Cs"
photo2:
  id: "pixabay-564784"
  url: "/foto/px-564784"
  alt: "cpu, processor, macro, pen, pin"
  author: "blickpixel"
  authorUrl: "https://pixabay.com/users/blickpixel-52945/"
  link: "https://pixabay.com/photos/cpu-processor-macro-pen-pin-564784/"
  source: "pixabay"
whyItMatters: "Rakamlar doğrulanırsa Çinli laboratuvarların Nvidia çiplerine erişim kısıtına rağmen yerli donanımla rekabetçi hızlara ulaşabildiğini gösterir. Ancak test koşulları açıklanmadığı için şimdilik şirketin iddiası olarak okunmalı."
keyPoints:
  - "MiniMax, M4'ün Ascend 950DT'de çip başına saniyede 1.589 token ürettiğini söylüyor."
  - "Rakamlar bağımsız olarak doğrulanmadı; test düzeneği ve çip sayısı açıklanmadı."
  - "MiniMax, model ağırlıklarını birkaç hafta içinde yayımlamayı umuyor."
whatsNext: "MiniMax, M4 ağırlıklarını birkaç hafta içinde yayımlamayı umuyor; bağımsız testler ancak bundan sonra başlayabilecek."
byNumbers:
  - value: "1.589"
    label: "Çip başına saniyedeki token (Ascend 950DT)"
  - value: "2,74 trilyon"
    label: "M4 parametre sayısı"
  - value: "1 milyon token"
    label: "Bağlam penceresi"
  - value: "3,10 dolar"
    label: "Milyon çıkış tokenı fiyatı"
sources:
  - title: "Huawei's Ascend 950DT reportedly matches Nvidia GB300 decode speeds on MiniMax M4"
    url: "https://www.tomshardware.com/tech-industry/artificial-intelligence/huaweis-ascend-950dt-reportedly-matches-nvidia-gb300-decode-speeds-on-minimax-m4-new-chinese-ai-model-offloads-kv-cache-to-ssds-to-overcome-hbm-limits"
    publisher: "Tom's Hardware"
---

Çinli yapay zeka laboratuvarı MiniMax, 2,74 trilyon parametreli M4 modelini yayımladı ve modelin Huawei'nin Ascend 950DT çipinde, Nvidia'nın GB300 çipindeki rakip modellerle aynı düzeyde çalıştığını öne sürdü. Tom's Hardware'e göre MiniMax, kullanıcı başına saniyede 100 token hızında çip başına saniyede 1.589 token ürettiğini bildiriyor. Bu rakamlar şirketin kendi beyanı; test düzeneği anlatılmıyor ve çip sayısı belirtilmiyor.

Karşılaştırma için kullanılan GB300 değerleri SemiAnalysis'in herkese açık InferenceX ölçütünden geliyor: DeepSeek V4-Pro 1.626, GLM-5.3 1.191, Kimi K3.1 Pro 517 token/saniye. Tom's Hardware, M4 için ön doldurma ve kod çözme ayrımının verilmediğini, bunun 950DT lehine sonuç verebileceğini not ediyor. Ayrıca çip başına verim, kullanıcı başına hız arttıkça hızla düşüyor: MiniMax'ın grafiğine göre 125 token/saniyede yaklaşık üçte ikisine iniyor.

MiniMax, bellek sınırını aşmak için token başına KV önbelleğini dört kat azalttığını ve büyük kısmını SSD'lere taşıdığını söylüyor. SSD performansına dair ayrıntı paylaşılmadı. Donanım tarafında 950DT'nin en üst sürümü 144 GB HBM ve 4 TB/s bant genişliği sunarken GB300'de bu değerler 288 GB ve 8 TB/s.

M4, 66 milyar etkin parametreli uzman karışımı (mixture-of-experts) mimarisine ve 1 milyon token bağlam penceresine sahip. MiniMax modele açık ağırlıklı diyor ve ağırlıkları birkaç hafta içinde yayımlamayı umuyor. API fiyatı milyon giriş tokenı için 0,80 dolar, milyon çıkış tokenı için 3,10 dolar. Nvidia'nın Blackwell çiplerinin Çin'e satışı yasak olduğundan Çinli laboratuvarlar yurt dışında hesaplama gücü kiralıyor; MiniMax hem Çin'de hem yurt dışında kiralama yapıyor.
