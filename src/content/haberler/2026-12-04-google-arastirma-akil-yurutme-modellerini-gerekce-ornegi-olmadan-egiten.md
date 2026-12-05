---
title: "Google Araştırma, akıl yürütme modellerini gerekçe örneği olmadan eğiten yöntemi tanıttı"
spot: "Google Research, akıl yürütme modellerini yalnızca soru-cevap çiftleriyle eğitebilen \"commitment tuning\" yöntemini tanıttı. Yöntem, her zamanki ince ayar ön aşamasını atlıyor; sonuçlar yalnızca metin tabanlı soru yanıtlama testlerine dayanıyor."
category: arastirma
tags: ["GoogleResearch", "AkılYürütme", "PekiştirmeliÖğrenme"]
date: 2026-12-04T20:02:15+03:00
image: benchmark
popularity: 18
brand: google
imageQuery: "computer science research laboratory"
whyItMatters: "Gerekçe yazılı örnek toplamak pahalı; bu yöntem yalnızca soru-cevap verisiyle eğitimi mümkün kılmayı hedefliyor. Ancak bulgular küçük modeller ve üç metin testiyle sınırlı."
keyPoints:
  - "Yöntem, gerekçe örneği olmadan yalnızca soru-cevap çiftleriyle eğitim yapıyor."
  - "Standart GRPO'lu RLVR hiçbir modelde başlangıç tıkanıklığından çıkamadı."
  - "Sonuçlar yalnızca metin tabanlı üç soru yanıtlama testine dayanıyor."
byNumbers:
  - value: "1,5 ile 29,7 puan"
    label: "Çoğunluk oyunda GARL'ın üstünlüğü"
  - value: "3,6 ile 43,6 puan"
    label: "pass@16'da GARL'ın üstünlüğü"
  - value: "yüzde 20"
    label: "Cevapları bilerek karıştırılan eğitim verisi"
photo:
  id: "pixabay-385348"
  url: "/foto/px-385348"
  alt: "lab, laboratory, research, scientific, science"
  author: "felixioncool"
  authorUrl: "https://pixabay.com/users/felixioncool-324952/"
  link: "https://pixabay.com/photos/lab-laboratory-research-scientific-385348/"
  source: "pixabay"
photo2:
  id: "bK5t_WPETow"
  url: "https://images.unsplash.com/photo-1569653402334-2e98fbaa80ee?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MXx8Y29tcHV0ZXIlMjBzY2llbmNlJTIwcmVzZWFyY2glMjBsYWJvcmF0b3J5fGVufDF8MHx8fDE3OTY0Njg3MDV8MA&ixlib=rb-4.1.0"
  alt: "A group of people working at computers in a brightly lit university workspace"
  author: "sunrise University"
  authorUrl: "https://unsplash.com/@alwarsunrise"
  link: "https://unsplash.com/photos/people-working-at-university-computer-workspace-bK5t_WPETow"
sources:
  - title: "Google Research Uses Gradient Amplification to Skip Rationale Warmups"
    url: "https://www.unite.ai/google-research-uses-gradient-amplification-to-skip-rationale-warmups/"
    publisher: "Unite.AI"
---

Google Research, 4 Aralık 2026'da "commitment tuning" adını verdiği bir son eğitim yöntemini tanıttı. Yöntem, akıl yürütme modellerini gerekçesi elle yazılmış örnekler olmadan, yalnızca soru-cevap çiftleriyle eğitmeyi hedefliyor. Çalışma Google Cloud'dan Chu-Cheng Lin ve Eugene Ie'ye ait.

Yöntemin algoritması GARL (Gradient-Amplified RL). Alışılmış denetimli ince ayar ön aşamasının yerine, her örnek için gradyanı büyüten tek aşamalı bir pekiştirmeli öğrenme adımı kullanıyor. Model kendi akıl yürütme izlerini üretiyor, doğru cevabı veren örneklerin etkisi başarı olasılığına göre ayarlanıyor. 0 ile 1 arasındaki q parametresi bu ayarın şiddetini belirliyor: q=0 doğrulanabilir ödüllü standart pekiştirmeli öğrenmeye karşılık geliyor.

## Sonuçlar

Araştırmacılar yöntemi Qwen 3 (0,6 milyar ve 8 milyar parametre) ile Gemma 4 E4B üzerinde FinQA, HotPotQA ve MuSiQue testlerinde denedi. Standart GRPO'lu RLVR, hiçbir model ve testte başlangıç tıkanıklığından çıkamadı. q değeri doğrulama verisiyle seçildiğinde GARL, istemle yönlendirilmiş ve ödülü şekillendirilmiş GRPO'yu her model ve testte geride bıraktı: çoğunluk oyunda 1,5 ile 29,7 puan, pass@16'da 3,6 ile 43,6 puan fark var.

FinQA eğitim verisinin yüzde 20'sinde cevaplar bilerek karıştırıldığında, q=1 ayarında Qwen 3 0,6B'nin pass@1 değeri göreli olarak yüzde 29 düştü (21,9'dan 15,6'ya). q=0,75'te kayıp her ölçütte en fazla yüzde 3 kaldı.

Kanıtlar yalnızca metin tabanlı soru yanıtlamayla ve üç model yapılandırmasıyla sınırlı. Başlangıç tıkanıklığından çıkış için gereken q değeri modele ve teste göre değiştiği için evrensel bir değer bulunamadı. Robotik, çok kipli kontrol ve bilim hedef alan olarak anılıyor ama denenmedi.
