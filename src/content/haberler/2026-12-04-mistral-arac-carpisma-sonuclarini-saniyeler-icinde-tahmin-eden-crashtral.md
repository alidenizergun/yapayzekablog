---
title: "Mistral, araç çarpışma sonuçlarını saniyeler içinde tahmin eden Crashtral modelini tanıttı"
spot: "Mistral, otomobillerin ön çarpışmada nasıl şekil değiştireceğini saniyeler içinde tahmin eden Crashtral'ı duyurdu. Model 40.000'den fazla tam araç simülasyonuyla eğitildi; açık ağırlıklı ön sürüm Ocak 2027'de gelecek."
category: modeller
tags: ["Mistral", "Crashtral", "Otomotiv", "AçıkAğırlık"]
date: 2026-12-04T09:03:44+03:00
image: modeller
popularity: 38
brand: mistral
imageQuery: "car crash test dummy"
photo:
  id: "oKpcCClSQNA"
  url: "https://images.unsplash.com/photo-1582140161384-0018e4bb61a3?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8Mnx8Y2FyJTIwY3Jhc2glMjB0ZXN0JTIwZHVtbXl8ZW58MXwwfHx8MTc5NjM2NDE5NXww&ixlib=rb-4.1.0"
  alt: "grayscale photo of volkswagen beetle"
  author: "Boston Public Library"
  authorUrl: "https://unsplash.com/@bostonpubliclibrary"
  link: "https://unsplash.com/photos/grayscale-photo-of-volkswagen-beetle-oKpcCClSQNA"
photo2:
  id: "XcjVef6uvYA"
  url: "https://images.unsplash.com/photo-1713623311317-d3c43a4be4cf?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MXx8Y2FyJTIwY3Jhc2glMjB0ZXN0JTIwZHVtbXl8ZW58MXwwfHx8MTc5NjM2NDE5NXww&ixlib=rb-4.1.0"
  alt: "a car that has crashed into another car"
  author: "Anthony Maw"
  authorUrl: "https://unsplash.com/@anthonymaw"
  link: "https://unsplash.com/photos/a-car-that-has-crashed-into-another-car-XcjVef6uvYA"
whyItMatters: "Çarpışma simülasyonları araç geliştirmede zaman alan bir adım. Mistral'ın modeli doğrulanırsa, mühendisler tasarım değişikliklerini saatler yerine saniyelerde deneyebilecek."
keyPoints:
  - "Crashtral, 40.000'den fazla tam araç çarpışma simülasyonuyla eğitildi."
  - "Model ön çarpışmadaki deformasyonu saniyeler içinde tahmin ediyor."
  - "Açık ağırlıklı ön sürüm Ocak 2027'de Hugging Face'te yayımlanacak."
whatsNext: "Mistral, açık ağırlıklı ön sürümü Ocak 2027'de Hugging Face'te yayımlayacak; üreticiler sonrasında modeli Mistral Forge platformunda kendi verileriyle ince ayarlayabilecek."
byNumbers:
  - value: "40.000'den fazla"
    label: "Eğitimdeki tam araç simülasyonu"
  - value: "1,5 milyar"
    label: "En büyük sürümün parametre sayısı"
  - value: "44"
    label: "Görülmemiş kamyonda hedef doğruluk için gereken simülasyon"
sources:
  - title: "Mistral Launches Crashtral, an AI Model That Predicts Vehicle Crash Outcomes in Seconds"
    url: "https://analyticsindiamag.com/ai-news/mistral-launches-crashtral-an-ai-model-that-predicts-vehicle-crash-outcomes-in-seconds"
    publisher: "Analytics India Magazine"
---

Mistral, araçların çarpışma anındaki yapısal deformasyonunu tahmin eden fizik temelli yeni bir model olan Crashtral'ı (resmi adıyla Mistral Crash Dynamics) tanıttı. Model, şirketin sanayi için geliştirdiği Forged model ailesinin bir parçası.

Crashtral, sekiz farklı araç tasarımına ait 40.000'den fazla tam araç çarpışma simülasyonuyla eğitildi. Mistral'a göre model, yapısal deformasyonu milimetre ölçeğinde bir doğrulukla ve saniyeler içinde tahmin ediyor. En büyük sürümü 1,5 milyar parametreli. Geleneksel sonlu elemanlar analizi (FEA) simülasyonları ise yüzlerce ya da binlerce işlemci çekirdeğinde saatler, ayrıntılı modellerde 24 saate kadar sürebiliyor.

Şirketin paylaştığı sonuçlara göre model, daha önce görmediği bir kamyonda hedeflenen doğruluğa 44 simülasyonla ulaştı; tek bir araçla ön eğitilmiş en iyi model için bu sayı 108 oldu. Eğitimde kullanılan en ince ağdan beş kat daha ince bir ağda ölçüt doğruluğa ulaşmak için ise 18 kat daha az simülasyon gerekti.

Otomobil üreticisi Stellantis modeli kendi çarpışma referans verileriyle karşılaştırarak değerlendiriyor. Tata Consultancy Services (TCS) ile de endüstriyel çarpışma mühendisliği iş akışlarında fizibilite çalışmaları kapsamında bir işbirliği olasılığı araştırılıyor.

Şimdilik yalnızca ön çarpışmaları destekleyen modelin yan ve arkadan çarpışma sürümleri geliştiriliyor. Mistral ayrıca dış aerodinamik ve elektronik cihazların ısı yönetimi için de fizik temelli modeller araştırıyor.
