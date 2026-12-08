---
title: "MiniMax, yapay zeka modelinin uzun oturum belleğini SSD'ye taşıyan MFlashKV'yi açık kaynak yaptı"
spot: "MiniMax, M4 modelinin uzun konuşma geçmişini pahalı yüksek bant genişlikli bellek yerine SSD'lerde tutan MFlashKV bileşenini açık kaynak olarak yayımladı. Şirket, hız kaybının çok düşük kaldığını söylüyor."
category: donanim
tags: ["MiniMax", "AçıkKaynak", "Çıkarım"]
date: 2026-12-08T10:02:55+03:00
image: altyapi
popularity: 30
imageQuery: "server room SSD storage"
photo:
  id: "Boyd1zOMTK8"
  url: "https://images.unsplash.com/photo-1682948163895-95eef28e96b9?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTR8fHNlcnZlciUyMHJvb20lMjBTU0QlMjBzdG9yYWdlfGVufDF8MHx8fDE3OTY3MTMzNDJ8MA&ixlib=rb-4.1.0"
  alt: "a cell phone is next to a memory card"
  author: "Lc"
  authorUrl: "https://unsplash.com/@10k_resistor"
  link: "https://unsplash.com/photos/a-cell-phone-is-next-to-a-memory-card-Boyd1zOMTK8"
photo2:
  id: "uJMfXAdDMyE"
  url: "https://images.unsplash.com/photo-1597138804456-e7dca7f59d54?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MXx8c2VydmVyJTIwcm9vbSUyMFNTRCUyMHN0b3JhZ2V8ZW58MXwwfHx8MTc5NjcxMzM0Mnww&ixlib=rb-4.1.0"
  alt: "black and gray computer motherboard"
  author: "Marc PEZIN"
  authorUrl: "https://unsplash.com/@fennings"
  link: "https://unsplash.com/photos/black-and-gray-computer-motherboard-uJMfXAdDMyE"
whyItMatters: "HBM kıt ve pahalı olduğundan, önbelleği SSD'ye kaydırmak uzun ajan oturumlarının maliyetini düşürebilir. Rakamlar MiniMax'in kendi testlerine dayanıyor."
keyPoints:
  - "MiniMax, M4'te kullandığı MFlashKV'yi MIT lisansıyla açık kaynak yaptı."
  - "SSD'li kurulum, yalnızca HBM'li kurulumun hızının yüzde 99,3'üne ulaştı."
  - "Sistem Nvidia hızlandırıcılarını ve Huawei Ascend platformunu destekliyor."
byNumbers:
  - value: "yüzde 99,3"
    label: "HBM'li kurulumun hızına oranla veri işleme hızı"
  - value: "768"
    label: "Testteki eş zamanlı oturum sayısı"
  - value: "1,25 dolar"
    label: "SSD'nin tahmini gigabayt maliyeti"
  - value: "220 dolar"
    label: "HBM'nin tahmini gigabayt maliyeti"
sources:
  - title: "MiniMax open-sources MFlashKV, shifting AI inference cache from HBM to SSDs"
    url: "https://technode.com/2026/12/08/minimax-open-sources-mflashkv-shifting-ai-inference-cache-from-hbm-to-ssds/"
    publisher: "TechNode"
---

MiniMax, M4 modelinde kullandığı MFlashKV adlı altyapı bileşenini açık kaynak olarak yayımladı. Bileşen, uzun bağlamlı çıkarım (inference) verisini hızlandırıcıdaki pahalı yüksek bant genişlikli bellekte (HBM) tutmak yerine SSD'lerde saklıyor.

Yaklaşım özellikle uzun süren yapay zeka ajanı oturumlarını hedefliyor. Bu oturumlarda konuşma geçmişi hızlandırıcının belleğinin büyük kısmını kaplıyor ve aynı anda işlenebilecek istek sayısını sınırlıyor.

Sistem, modelin iki katman sonra ihtiyaç duyacağı önbellek bloklarını önceden seçip hesaplama sürerken SSD'den getiriyor. 768 eş zamanlı oturumla yapılan yeniden oynatma testinde SSD destekli kurulum, yalnızca HBM kullanan yapılandırmanın veri işleme hızının yüzde 99,3'üne ulaştı. İki kurulumda da token başına ortanca çıktı süresi 14,2 milisaniye oldu.

MiniMax, SSD depolamanın gigabayt başına maliyetini 1,25 dolar, HBM'ninkini ise 220 dolar olarak tahmin ediyor. Uygulama MIT lisanslı; Nvidia hızlandırıcılarının yanı sıra Huawei'nin Ascend platformunu da destekliyor. Şirket teknik raporu ve kodu paylaştı.
