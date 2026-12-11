---
title: "Google DeepMind, elektrik şebekesindeki sıkışıklığı milisaniyelerde gideren iki model tanıttı"
spot: "Google DeepMind, şebeke operatörlerine iletim hatlarındaki aşırı yüklenmeyi milisaniyeler içinde azaltmakta yardım eden CANOS-PST ve CANOS-Switch modellerini tanıttı. Modeller henüz canlı şebekede denenmedi."
category: arastirma
tags: ["GoogleDeepMind", "Enerji", "Şebeke"]
date: 2026-12-11T18:02:26+03:00
image: modeller
popularity: 35
brand: deepmind
imageQuery: "power transmission lines"
photo:
  id: "Z_dnvde5wxc"
  url: "https://images.unsplash.com/photo-1543489816-c87b0f5f7dd4?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8NHx8cG93ZXIlMjB0cmFuc21pc3Npb24lMjBsaW5lc3xlbnwxfDB8fHwxNzk3MDAxNDYwfDA&ixlib=rb-4.1.0"
  alt: "black electric pylon under orange clouds during daytime"
  author: "Nikola Johnny Mirkovic"
  authorUrl: "https://unsplash.com/@thejohnnyme"
  link: "https://unsplash.com/photos/black-electric-pylon-under-orange-clouds-during-daytime-Z_dnvde5wxc"
photo2:
  id: "08ai5EDtn9k"
  url: "https://images.unsplash.com/photo-1574173799345-e672ea143892?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8OHx8cG93ZXIlMjB0cmFuc21pc3Npb24lMjBsaW5lc3xlbnwxfDB8fHwxNzk3MDAxNDYwfDA&ixlib=rb-4.1.0"
  alt: "low angle photo of transmission post"
  author: "Jonathan Hanna"
  authorUrl: "https://unsplash.com/@funnelhead"
  link: "https://unsplash.com/photos/low-angle-photo-of-transmission-post-08ai5EDtn9k"
whyItMatters: "Sonuçlar sentetik ve yarışma verileri üzerinde elde edildi. Yöntemin gerçek şebekelerde işe yarayıp yaramayacağı operatörlerin yapacağı testlere bağlı."
keyPoints:
  - "CANOS-PST, hat aşırı yüklenmesini yüzde 31 azalttı ve geleneksel optimizatörden çok daha hızlı çalıştı."
  - "CANOS-Switch, 15 anahtarlı ağda aşırı yüklenmeyi yüzde 21 düşürdü."
  - "Modeller henüz canlı şebekede değil; önce çevrimdışı testler gerekiyor."
whatsNext: "DeepMind, iki ekipman türünü birlikte koordine etmeyi sonraki adım olarak belirtiyor; dağıtımdan önce uzmanların sıkı çevrimdışı testi şart."
byNumbers:
  - value: "yüzde 31"
    label: "CANOS-PST'nin hat aşırı yüklenmesindeki azalma"
  - value: "yüzde 21"
    label: "CANOS-Switch'in aşırı yüklenmedeki azalma"
  - value: "17 milyar doların üzerinde"
    label: "ABD'de 2025'te sıkışıklık maliyeti"
sources:
  - title: "Easing power grid congestion"
    url: "https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/"
    publisher: "Google DeepMind"
---

Google DeepMind, 11 Aralık'ta elektrik şebekelerindeki iletim sıkışıklığını azaltmaya yönelik iki makine öğrenmesi modeli duyurdu: CANOS-PST ve CANOS-Switch. Şirkete göre sıkışıklık, şebekede talebi karşılayacak güç olduğu hâlde bu gücü gereken yere taşıyacak iletim kapasitesinin bulunmaması anlamına geliyor. DeepMind, ABD'de sıkışıklık maliyetinin 2025'te 17 milyar doları aştığını, Avrupa'da sıkışıklık yönetiminin 2024'te tahmini 8,9 milyar avroya ulaştığını belirtiyor.

Operatörler sıkışıklığı genellikle santral çıkışlarını ayarlayarak gideriyor. Yeniden yönlendirme yöntemleri bu maliyetten kaçınıyor ama çoğu zaman pratikte kullanılamayacak kadar yavaş. CANOS-PST faz kaydırıcı transformatörleri, CANOS-Switch ise trafo merkezlerindeki bağlantıları açıp kapatan anahtarları yönetiyor. İkisi de şebekenin anlık görüntüsünü girdi alıyor ve fiziksel olarak geçerli ayarları tahmin ediyor.

Testlerde gerçekçi ABD iletim ağlarını örnekleyen sentetik veri kümeleri ve ARPA-E Şebeke Optimizasyonu Yarışması verileri kullanıldı. Binden fazla trafo merkezi ve 29 faz kaydırıcı transformatörü olan bir ağda CANOS-PST toplam hat aşırı yüklenmesini yüzde 31 azalttı; sonuç geleneksel bir optimizatörle aynı düzeyde, ancak 2-3 büyüklük mertebesi daha hızlı. 15 anahtarlı bir ağda CANOS-Switch aşırı yüklenmeyi yüzde 21 düşürdü.

DeepMind, modellerin iki ekipmanı ayrı ayrı yönettiğini, gerçek kontrol odalarının ise birden fazla ekipman türünü birlikte koordine ettiğini belirtiyor; ortak koordinasyon bir sonraki adım. Dağıtımdan önce alan uzmanlarının modelleri sıkı çevrimdışı testler ve canlı işletmeyle karşılaştırmalarla değerlendirmesi gerekiyor.
