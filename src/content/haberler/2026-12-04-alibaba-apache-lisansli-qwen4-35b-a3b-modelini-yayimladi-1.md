---
title: "Alibaba, Apache lisanslı Qwen4-35B-A3B modelini yayımladı: 1 milyon token bağlam"
spot: "Alibaba'nın Qwen ekibi, metin, görüntü ve video alabilen Qwen4-35B-A3B modelini Apache-2.0 lisansıyla açtı. Model 1 milyon tokenlık bağlam penceresi sunuyor ve yerel makinelerde çalıştırılabiliyor."
category: modeller
tags: ["Alibaba", "Qwen4", "AçıkAğırlık"]
date: 2026-12-04T10:13:49+03:00
image: modeller
popularity: 45
brand: alibaba
imageQuery: "laptop computer neural network code"
whyItMatters: "Apache-2.0 lisansı ve gömme tablosunu diskten okuyan modda 32 GB'lık bir Mac için listelenen sürüm, 1 milyon tokenlık çok kipli bir modeli yerelde denemeyi geliştiriciler için kolaylaştırıyor."
keyPoints:
  - "Qwen4-35B-A3B, Apache-2.0 lisansıyla açık ağırlıklı yayımlandı."
  - "Model metin, görüntü ve video alıyor, 1 milyon tokenlık bağlam sunuyor."
  - "Q4_K_M sürümü 36,0 GB; gömme tablosunun diskten okunduğu modda 32 GB'lık bir Mac için listeleniyor."
byNumbers:
  - value: "1 milyon token"
    label: "Bağlam penceresi"
  - value: "yaklaşık 3,8 milyar"
    label: "Token başına etkin parametre"
  - value: "yaklaşık 56 milyar"
    label: "Toplam parametre"
  - value: "yüzde 22"
    label: "Çoklu token tahminiyle hız artışı"
photo:
  id: "3JTi3cg1s0Y"
  url: "https://images.unsplash.com/photo-1794851171501-9bac87f30d30?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTN8fGxhcHRvcCUyMGNvbXB1dGVyJTIwbmV1cmFsJTIwbmV0d29yayUyMGNvZGV8ZW58MXwwfHx8MTc5NjYxMzIwNXww&ixlib=rb-4.1.0"
  alt: "A laptop displaying code on a dark desk with a coffee mug and notebook"
  author: "Nat"
  authorUrl: "https://unsplash.com/@nattgw"
  link: "https://unsplash.com/photos/laptop-with-code-on-dark-desk-3JTi3cg1s0Y"
photo2:
  id: "pixabay-924920"
  url: "/foto/px-924920"
  alt: "coding, programming, working, macbook, laptop"
  author: "StockSnap"
  authorUrl: "https://pixabay.com/users/StockSnap-894430/"
  link: "https://pixabay.com/photos/coding-programming-working-macbook-924920/"
  source: "pixabay"
sources:
  - title: "Welcome Qwen 4: Cutting-edge intelligence on-device"
    url: "https://huggingface.co/blog/qwen4"
    publisher: "Hugging Face"
  - title: "Qwen4-35B-A3B Brings 1M-Token Multimodal AI to Local Machines"
    url: "https://www.unite.ai/qwen4-35b-a3b-brings-1m-token-multimodal-ai-to-local-machines/"
    publisher: "Unite.AI"
---

Alibaba'nın Qwen ekibi, Qwen4-35B-A3B'yi Apache-2.0 lisansıyla yayımladı. Hugging Face, modelin duyurusunu 4 Aralık 2026 tarihli blog yazısıyla yaptı.

Model, 256 uzman içeren uzman karışımı (MoE) mimarisine sahip ve doğal olarak çok kipli çalışıyor: metin, görüntü ve video girdisi alıyor, çıktıyı metin olarak veriyor. Yaklaşık 35 milyar ana parametresi var; her token için yaklaşık 3,8 milyarı devreye giriyor. Buna ek olarak yaklaşık 20,5 milyar parametrelik bir n-gram gömme tablosu bulunuyor ve toplam boyut yaklaşık 56 milyar parametre.

Bağlam penceresi 1 milyon token. Model, "xhigh", "high", "low" ve "off" olmak üzere dört akıl yürütme düzeyi sunuyor; varsayılan düzey "high".

## Yerelde çalıştırma

Checkpoint'ler BF16, FP8, oMLX ve GGUF biçimlerinde yayımlandı. GGUF'un Q4_K_M sürümü 36,0 GB; gömme tablosunun diskten okunduğu llama.cpp tembel modunda 32 GB'lık bir Mac için listelenmiş. Q6_K 51,0 GB, Q8_0 ise 59,4 GB yer kaplıyor.

İlk günden transformers, llama.cpp, vLLM, SGLang ve MLX gibi araçlarda destek var. Ayrı paketlenen çoklu token tahmin başlığı, Apple M5 üzerindeki Q4 testinde üç taslak tokenla üretim hızını yüzde 22 artırdı.
