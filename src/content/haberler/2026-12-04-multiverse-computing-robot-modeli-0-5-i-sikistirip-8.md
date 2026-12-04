---
title: "Multiverse Computing, robot modeli π0.5'i sıkıştırıp 8 GB'lık kartlarda çalışan Ash'i çıkardı"
spot: "Multiverse Computing, Physical Intelligence'ın π0.5 robot modelini yüzde 58 oranında küçülten iki yeni model yayımladı. Ash-Droid ve Ash-Libero, 8 GB'lık Jetson kartında çalışabiliyor."
category: modeller
tags: ["MultiverseComputing", "Robotik", "Ash", "KenarYapayZeka"]
date: 2026-12-04T19:02:57+03:00
image: modeller
popularity: 30
imageQuery: "robot arm laboratory"
photo:
  id: "pixabay-2791670"
  url: "/foto/px-2791670"
  alt: "robot, arm, technology, robot arm, robotics"
  author: "jarmoluk"
  authorUrl: "https://pixabay.com/users/jarmoluk-143740/"
  link: "https://pixabay.com/photos/robot-arm-technology-robot-arm-2791670/"
  source: "pixabay"
photo2:
  id: "pixabay-4904908"
  url: "/foto/px-4904908"
  alt: "engineer, engineering, prosthetics, robotics, mechanical"
  author: "This_is_Engineering"
  authorUrl: "https://pixabay.com/users/This_is_Engineering-11384528/"
  link: "https://pixabay.com/photos/engineer-engineering-prosthetics-4904908/"
  source: "pixabay"
whyItMatters: "Robot modellerinin tek bir geliştirici kartında yerel olarak çalışabilecek boyuta inmesi, bulut bağlantısı olmadan çalışan robotlar için eşiği düşürüyor; ancak sonuçlar şimdilik yalnızca simülasyona dayanıyor."
keyPoints:
  - "Modeller 8 GB'lık Jetson Orin Nano Super kartında karar başına yaklaşık 230 milisaniyede çalışıyor."
  - "Başarı oranları yalnızca simülasyonda, şirketin kendi testlerinde ölçüldü."
byNumbers:
  - value: "3,62 milyar → 1,51 milyar"
    label: "Ash-Droid parametre sayısı"
  - value: "230 milisaniye"
    label: "Jetson Orin Nano Super'de Ash-Droid karar süresi"
  - value: "yüzde 41,8"
    label: "Ash-Droid'in RoboLab başarı oranı"
  - value: "20 milyon dolar"
    label: "Ticari kullanım için yıllık gelir eşiği"
sources:
  - title: "Ash: a leading Physical AI model built for the edge"
    url: "https://huggingface.co/blog/MultiverseComputingCAI/ash-a-compact-robot-model"
    publisher: "Hugging Face"
  - title: "Multiverse Computing Releases Compact Ash Models for 8 GB Edge Boards"
    url: "https://www.unite.ai/multiverse-computing-releases-compact-ash-models-for-8-gb-edge-boards/"
    publisher: "Unite.AI"
---

Multiverse Computing, 4 Aralık'ta Physical Intelligence'ın açık kaynak robot modeli π0.5'ten türettiği iki küçük model duyurdu: Ash-Droid ve Ash-Libero. Şirket, kendi CompactifAI sıkıştırma yöntemini ilk kez bir robot modeline uyguladığını söylüyor. Görüntü, dil ve eylemi birlikte işleyen bu modellerin parametre sayısı 3,62 milyardan 1,51 milyara (Ash-Droid) ve 1,46 milyara (Ash-Libero) indi; ağırlık dosyaları da 7,47 GB'tan yaklaşık 3 GB'a düştü.

Sıkıştırma dört adımda yapıldı: tensör ağı analizi, bileşen bazında sıkıştırma, tam boyutlu modelin öğretmen olarak kullanıldığı yeniden eğitim ve orijinalin zayıf kaldığı noktalara yönelik ince ayar. Ash-Droid gerçek robot verisi DROID ile eğitilen genel amaçlı varyanttan, Ash-Libero ise simüle masa üstü ortamı LIBERO için uzmanlaşmış varyanttan türetildi.

## Donanım ve benchmark sonuçları

Multiverse'ün kendi testlerine göre 8 GB'lık Nvidia Jetson Orin Nano Super kartında Ash-Droid karar başına 230 milisaniyede, Ash-Libero 221 milisaniyede çalışıyor; kartın toplam gücü yaklaşık 21 watt. Orijinal π0.5 aynı koşullarda bellek yetersizliğine düştü. 8 GB'lık Raspberry Pi 5'te, her iki modele INT8 ve SmoothQuant uygulanarak, Ash-Droid karar başına 7,1 saniye sürdü; orijinal 16,9 saniye sürüyordu. Haberin yazarına göre bu süre çoğu kapalı çevrim kontrol için fazla yavaş.

Simülasyon testlerinde Ash-Droid, MolmoSpaces'te yüzde 30,8 başarı oranına ulaştı (orijinal yüzde 20,5), RoboLab'de yüzde 41,8 aldı (orijinal yüzde 30,6). Ash-Libero ise LIBERO-PRO'da yüzde 58,1 aldı (orijinal yüzde 53,7). Sonuçlar şirketin kendi ölçümleri; fiziksel robotlarda başarı oranı ölçülmedi ve Multiverse, Ash-Droid'in mutlak başarı oranlarının gözetimsiz kullanım için düşük olduğunu söylüyor.

Modeller Hugging Face'te yayımlandı. Yıllık geliri 20 milyon doların altındaki kuruluşlar ticari ve ticari olmayan amaçlarla kullanabiliyor; bu eşiğin üzerindekiler için ticari olmayan kullanım serbest, ticari kullanım için lisans gerekiyor.
