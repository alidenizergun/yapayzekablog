---
title: "Meta, reklam önerilerinde kullanıcının uzun geçmişini seçerek tarayan yeni yöntemi anlattı"
spot: "Meta, reklam sıralama modellerinin kullanıcının eski etkileşimlerinden ilgili olanları seçip kullanmasını sağlayan Long Memory Search yöntemini tanıttı. Şirket Facebook Feed ve Reels'te tıklama oranında yüzde 1 artış bildirdi."
category: arastirma
tags: ["Meta", "Reklam", "Öneri"]
date: 2026-12-04T22:03:54+03:00
image: pazarlama
popularity: 30
brand: meta
imageQuery: "server room data center"
whyItMatters: "Reklam sıralama modelleri uzun geçmişi her seferinde baştan işlemek yerine yalnızca ilgili kısmını çekerek daha az maliyetle iyileşme sağlayabiliyor."
keyPoints:
  - "Meta, reklam modellerine kullanıcı geçmişinden yalnızca ilgili kayıtları veriyor."
  - "Facebook Feed ve Reels'te tıklama oranı yüzde 1 arttı."
byNumbers:
  - value: "yüzde 1"
    label: "Tıklama oranındaki artış"
  - value: "yüzde 1,2"
    label: "Dönüşüm oranındaki artış"
  - value: "5-10 kat"
    label: "Doğrusal geçmiş genişletmeye göre verimlilik"
sources:
  - title: "Meta Long Memory Search Modeling: How Meta Is Scaling Extended History Context for Ads Recommendation Modeling"
    url: "https://engineering.fb.com/2026/12/04/ml-applications/meta-long-memory-search/"
    publisher: "Meta Engineering"
---

Meta, reklam öneri sistemlerinde kullanıcının uzun etkileşim geçmişinden yararlanmak için geliştirdiği Long Memory Search Modeling yöntemini 4 Aralık 2026'da mühendislik blogunda anlattı.

Mevcut yaklaşımda model yalnızca son N olayı ya da son birkaç günü görüyor. Geçmişi uzatmak ise hangi kayıtların önemli olduğunu bulmayı, depolama ve işlem maliyetini ve kayan eğitim pencerelerinde eski bilginin unutulmasını zorlaştırıyor.

Meta bu sorunu büyük dil modellerindeki geri getirmeyle zenginleştirilmiş üretim (RAG) fikrini uyarlayarak çözüyor. Etkileşim geçmişi aranabilir bir belge arşivi gibi düzenleniyor, her reklam isteği bir sorgu sayılıyor ve bir geri getirici, sıralama modeline yalnızca ilgili ve birbirini tekrar etmeyen geçmiş sinyallerini veriyor. Seçimde ilgi ile çeşitlilik arasında denge kuran Maximal Marginal Relevance (MMR) yöntemi kullanılıyor.

Geçmiş haftalık birimlere bölünüyor, sıkıştırılmış temsillerle saklanıyor ve yakın komşu araması ile bulunuyor; hazırlık işlemi gecikmeye duyarlı yolun dışında, eşzamansız yapılıyor. Yöntem hem çıkarımda, geçmiş gömmeleri ek özellik olarak sunarak, hem de eğitimde, eski eğitim örneklerini ikinci bir turda yeniden oynatarak kullanılıyor.

Meta, yöntemin Facebook Feed ve Reels reklamlarında tıklama oranını yüzde 1 artırdığını yazıyor. Özet maddelerinde dönüşüm oranında yüzde 1,2 artıştan da söz ediliyor. Şirket, yöntemin geçmişi doğrusal olarak uzatmaya göre hesaplama açısından 5-10 kat daha verimli olduğunu belirtiyor.
