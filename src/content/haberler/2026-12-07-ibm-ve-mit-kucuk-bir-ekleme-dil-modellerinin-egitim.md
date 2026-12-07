---
title: "IBM ve MIT: Küçük bir ekleme dil modellerinin eğitim hesaplamasını yüzde 37'ye kadar azaltabilir"
spot: "MIT ve MIT-IBM Watson AI Lab araştırmacıları, transformer modellerine eklenen \"dinamik kısa evrişim\" katmanının aynı kaliteye ulaşmak için yüzde 25 ila 37 daha az eğitim hesaplaması gerektirdiğini öne sürüyor."
category: arastirma
tags: ["IBM", "MIT", "Araştırma", "Transformer"]
date: 2026-12-07T21:01:30+03:00
image: modeller
popularity: 30
brand: ibm
imageQuery: "computer chip circuit"
whyItMatters: "Sonuçlar küçük modellere dayanıyor ve büyük ölçekte geçerli olup olmayacağı henüz bilinmiyor."
keyPoints:
  - "Dinamik kısa evrişim, ana kurulumda yaklaşık yüzde 25 daha az eğitim hesaplaması gerektiriyor."
  - "Daha ağır kurulumda tasarruf yüzde 37'ye çıkıyor ama eğitim yüzde 22-25 yavaşlıyor."
  - "Denemeler 150 milyon ile 2 milyar parametreli modellerle yapıldı; kod açık kaynak."
byNumbers:
  - value: "yüzde 25 ila 37"
    label: "Daha az eğitim hesaplaması"
  - value: "yaklaşık yüzde 3"
    label: "Model boyutuna eklenen artış"
  - value: "150 milyon ile 2 milyar"
    label: "Denenen model parametre aralığı"
photo:
  id: "pixabay-79578"
  url: "/foto/px-79578"
  alt: "titan 3, super computer, large, fast, computations"
  author: "12019"
  authorUrl: "https://pixabay.com/users/12019-12019/"
  link: "https://pixabay.com/photos/titan-3-super-computer-large-fast-79578/"
  source: "pixabay"
photo2:
  id: "pixabay-4941343"
  url: "/foto/px-4941343"
  alt: "engineer, engineering, electrical engineer, electrical engineering, anechoic chamber"
  author: "This_is_Engineering"
  authorUrl: "https://pixabay.com/users/This_is_Engineering-11384528/"
  link: "https://pixabay.com/photos/engineer-engineering-4941343/"
  source: "pixabay"
sources:
  - title: "IBM and MIT say a small tweak could cut AI training compute by up to 37%"
    url: "https://thenextweb.com/news/ibm-mit-dynamic-short-convolutions-transformers-training-compute"
    publisher: "The Next Web"
---

MIT ve MIT-IBM Watson AI Lab araştırmacıları, çoğu dil modelinin dayandığı transformer mimarisine eklenen "dinamik kısa evrişim" adlı küçük bir katmanın, aynı kaliteye ulaşmak için gereken eğitim hesaplamasını azalttığını bildirdi. IBM Research çalışmayı pazartesi günü, NeurIPS öncesinde duyurdu. 

Standart modeller bir kelimeyi yanındaki birkaç kelimeyle her yerde aynı biçimde birleştiriyor. Yeni yöntemde her kelime bu karışımı kendisi belirliyor. IBM'in örneğinde "the old can opener" ile "the old can swim" ifadelerinde ilk üç kelime, son kelimeye göre farklı gruplanıyor.

Ana kurulumda yöntem model boyutuna yaklaşık yüzde 3 ekliyor ve aynı kaliteye ulaşmak için yaklaşık yüzde 25 daha az eğitim hesaplaması gerektiriyor. Daha ağır kurulumda bu oran yüzde 37'ye çıkıyor. Bedeli ise eğitim hızı: ana kurulumda eğitim yaklaşık yüzde 8, ağır kurulumda yüzde 22 ila 25 yavaşlıyor.

Deneyler 150 milyon ile 2 milyar parametre arasındaki modellerle yapıldı ve tasarruflar bu denemelerden çıkarılan projeksiyonlara dayanıyor. Modeller bugünün öncü sistemlerinden çok daha küçük; yazarlar da testlerin tasarrufların o ölçekte süreceğini göstermediğini belirtiyor. Kod açık kaynak olarak paylaşıldı.
