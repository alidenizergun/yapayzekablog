---
title: "Ai2, bir sonraki Olmo modelinin 72,6 milyar parametreli önizlemesini paylaştı"
spot: "Allen Yapay Zeka Enstitüsü (Ai2), Google Cloud ile eğittiği yeni Olmo modelinin erken teknik önizlemesini yayımladı. Model 72,6 milyar parametreli ve Olmo 3 32B ile aynı düzeyde ya da daha iyi sonuç verirken yaklaşık yüzde 70 daha az eğitim hesaplaması kullanıyor."
category: modeller
tags: ["Ai2", "Olmo", "GoogleCloud"]
date: 2026-12-10T19:03:08+03:00
image: modeller
popularity: 40
brand: google
imageQuery: "computer chips circuit board"
whyItMatters: "Açık araştırma kuruluşlarının tamamen kendi verisiyle eğittiği büyük modeller, daha az hesaplamayla rekabetçi sonuçlar elde edilebildiğini gösteriyor."
keyPoints:
  - "Yeni Olmo toplam 72,6 milyar parametreli, uzmanlar karışımı bir model."
  - "Ön eğitim 3.072 TPU v4 çipiyle 17,8 günde tamamlandı."
  - "Ön sonuçlarda Olmo 3 32B ile aynı düzeyde, yüzde 70 daha az hesaplamayla."
byNumbers:
  - value: "72,6 milyar"
    label: "Toplam parametre sayısı"
  - value: "14 trilyon"
    label: "Ön eğitimde kullanılan token"
  - value: "17,8 gün"
    label: "Ön eğitim süresi"
sources:
  - title: "Training the next Olmo with Google Cloud TPUs"
    url: "https://huggingface.co/blog/allenai/google-cloud-neurips"
    publisher: "Hugging Face"
---

Allen Yapay Zeka Enstitüsü (Ai2), bir sonraki Olmo dil modelinin erken teknik önizlemesini paylaştı. Model, Google Cloud ile birlikte 3.072 Cloud TPU v4 çipinden oluşan tek bir dilim üzerinde eğitildi. Sonuçlar bu hafta NeurIPS konferansında paylaşıldı.

Model, uzmanlar karışımı (mixture-of-experts) yapısında: toplam 72,6 milyar parametresi var, her token için 4,1 milyar parametre devreye giriyor. Her katman her token'ı 256 uzmandan 8'ine yönlendiriyor ve her token'ı işleyen ortak bir uzman da bulunuyor. Yapı, Olmo Hybrid'e dayanıyor; her sekizinci katman tam dikkat, diğerleri doğrusal dikkat yöntemi Kimi Delta Attention kullanıyor.

Ön eğitim 14 trilyon token üzerinde 17,8 günde tamamlandı. 422 saatlik sürenin yüzde 96,3'ü eğitim adımlarına gitti, yüzde 2,0'si plansız yeniden başlatmalardan toparlanmaya harcandı. Ai2'ye göre ön sonuçlarda model, Olmo 3 32B ile aynı düzeyde ya da daha iyi performans gösterirken yaklaşık yüzde 70 daha az eğitim hesaplaması kullandı.

Ön eğitimin tamamı aynı TPU diliminde yapıldı; eğitim sonrası çalışmalar hâlâ sürüyor.
