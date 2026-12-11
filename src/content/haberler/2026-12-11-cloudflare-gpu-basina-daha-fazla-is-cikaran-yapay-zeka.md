---
title: "Cloudflare, GPU başına daha fazla iş çıkaran yapay zeka motoru Infire'ı açık kaynak yaptı"
spot: "Cloudflare, Rust diliyle yazdığı çıkarım motoru Infire'ı Apache 2.0 lisansıyla yayımladı. Şirket, motorun kendi testlerinde SGLang'ı geride bıraktığını ama yeni modelleri desteklemekte geri kaldığını söylüyor."
category: araclar
tags: ["Cloudflare", "Infire", "Çıkarım", "AçıkKaynak"]
date: 2026-12-11T20:03:32+03:00
image: altyapi
popularity: 28
brand: cloudflare
imageQuery: "data center servers"
whyItMatters: "Büyük bir altyapı şirketi kendi motorunu bırakıp açık kaynak motorlara yöneliyor; yeni modellere ayak uydurmanın tek bir ekip için ne kadar zahmetli olduğunu gösteriyor."
keyPoints:
  - "Cloudflare, Rust ile yazdığı Infire çıkarım motorunu Apache 2.0 lisansıyla yayımladı."
  - "Şirket, Infire'ın SGLang'dan istem işlemede yüzde 44'e kadar daha hızlı olduğunu söylüyor."
  - "Yeni dağıtımlarda Infire yerine SGLang ve vLLM kullanılacak."
format: kisa
byNumbers:
  - value: "yüzde 44'e kadar"
    label: "SGLang'a göre daha hızlı istem işleme"
  - value: "yüzde 14'e kadar"
    label: "SGLang'a göre daha hızlı yanıt üretimi"
photo:
  id: "pixabay-2583383"
  url: "/foto/px-2583383"
  alt: "computer, keyboard, electronics, modern, technology"
  author: "StockSnap"
  authorUrl: "https://pixabay.com/users/StockSnap-894430/"
  link: "https://pixabay.com/photos/computer-keyboard-electronics-2583383/"
  source: "pixabay"
photo2:
  id: "pixabay-2788918"
  url: "/foto/px-2788918"
  alt: "computer, notebook, office, code, programming"
  author: "AlfredMuller"
  authorUrl: "https://pixabay.com/users/AlfredMuller-1793373/"
  link: "https://pixabay.com/photos/computer-notebook-office-code-2788918/"
  source: "pixabay"
sources:
  - title: "Cloudflare open-sources Infire, its AI engine, as new models outpace it"
    url: "https://thenextweb.com/news/cloudflare-open-sources-infire-rust-inference-engine"
    publisher: "The Next Web"
---

Cloudflare, yapay zeka modellerini çalıştırmak için geliştirdiği Rust tabanlı çıkarım (inference) motoru Infire'ı açık kaynak olarak yayımladı. Kod, Apache 2.0 lisansıyla ve üretimde kullanıma hazır bir ürün olarak değil, araştırma referansı olarak sunuluyor.

Şirket, Infire'ı her bir GPU'dan daha fazla verim almak ve böylece daha az GPU kullanmak için yazmıştı. Motoru ilk kez Ağustos 2025'te, Workers AI hizmetinde Meta'nın Llama 3.1 8B modelini çalıştırırken göstermişti.

Cloudflare'in verdiği sonuçlara göre Infire, Kimi K2.7 Code modelinde SGLang'a kıyasla istemleri en çok yüzde 44, yanıt üretimini en çok yüzde 14 daha hızlı işledi. Testlerde her biri sekiz Nvidia H200 çipli makineler ve çok sayıda eşzamanlı istek kullanıldı. Motor, istem işlemeyi ve yanıt üretmeyi ayrı sunucularda çalıştırabiliyor; Workers AI bu düzene geçince en yavaş yanıtlarda kelime başına süre yaklaşık üç kat azaldı.

Şirket motorun yeni modelleri desteklemekte bir nesil geride kaldığını kabul ediyor. Moonshot'ın Kimi K3.1 Pro ağırlıkları, Cloudflare yazısını hazırlarken yayımlandı ve Infire'ın desteklediği Kimi sürümünden çok daha büyük. Cloudflare yeni dağıtımlarda Infire'ı kullanmayacak; açık kaynak SGLang ve vLLM motorları üzerine kuracak ve ajanlara, onların destek araçlarına odaklanacak.
