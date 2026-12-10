---
title: "OpenAI, GPT-6.2 Astra'nın kriyo-elektron mikroskobu verilerini analiz etme becerisini ölçtü"
spot: "OpenAI, Ligo Biosciences ile hazırladığı 100 görevlik CryoAnalysisBench'i tanıttı. GPT-6.2 Astra, bazı örneklerde uzman sonuçlarına yakın çözünürlükte yapılar elde etti; şirket yine de başarının daha çok kolay komplekslerde görüldüğünü söyledi."
category: arastirma
tags: ["OpenAI", "GPT62Astra", "Biyoloji", "Benchmark"]
date: 2026-12-11T01:01:45+03:00
image: benchmark
popularity: 38
brand: openai
imageQuery: "laboratory electron microscope"
photo:
  id: "YDLlT9DNOI4"
  url: "https://images.unsplash.com/photo-1738778228323-f93bba079c7e?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTB8fGxhYm9yYXRvcnklMjBlbGVjdHJvbiUyMG1pY3Jvc2NvcGV8ZW58MXwwfHx8MTc5Njk0MDE2MHww&ixlib=rb-4.1.0"
  alt: "A microscope being used to examine a substance"
  author: "Dmytro Vynohradov"
  authorUrl: "https://unsplash.com/@v1d"
  link: "https://unsplash.com/photos/a-microscope-being-used-to-examine-a-substance-YDLlT9DNOI4"
photo2:
  id: "_c70Nhh6p44"
  url: "https://images.unsplash.com/photo-1572884267966-02340ebc90ac?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8M3x8bGFib3JhdG9yeSUyMGVsZWN0cm9uJTIwbWljcm9zY29wZXxlbnwxfDB8fHwxNzk2OTQwMTYwfDA&ixlib=rb-4.1.0"
  alt: "black microscope"
  author: "Yassine Khalfalli"
  authorUrl: "https://unsplash.com/@yassine_khalfalli"
  link: "https://unsplash.com/photos/black-microscope-_c70Nhh6p44"
whyItMatters: "Sonuçlar, yapay zeka ajanlarının laboratuvar verisi analizinde uzman sonuçlarına yaklaşabildiğini, ancak başarının örneğin zorluğuna ve erken kararlara bağlı olduğunu gösteriyor."
keyPoints:
  - "CryoAnalysisBench, kriyo-EM analizinde ajanları ölçen 100 görevlik bir test."
  - "Astra üç standart örnekte uzman çözünürlüğünün 0,1 Å yakınına ulaştı."
  - "OpenAI, başarının çoğunlukla kolay komplekslerde görüldüğünü söyledi."
byNumbers:
  - value: "100"
    label: "CryoAnalysisBench görev sayısı"
  - value: "yüzde 80'den fazla"
    label: "Omurgası kayıtlı yapıyla örtüşen kompleks oranı"
  - value: "1,50 Å"
    label: "Apoferritinde ulaşılan çözünürlük"
sources:
  - title: "OpenAI Benchmarks GPT-6.2 Astra on Molecular Reconstruction"
    url: "https://www.unite.ai/openai-benchmarks-gpt-6-2-astra-on-molecular-reconstruction/"
    publisher: "Unite.AI"
---

OpenAI, 10 Aralık 2026'da yapay zeka ajanlarının deneysel kriyo-elektron mikroskobu (cryo-EM) verilerini analiz etme becerisini ölçen CryoAnalysisBench'i duyurdu. Ligo Biosciences ile hazırlanan test 100 görevden oluşuyor ve ajanların çıktıları uzmanların ürettiği yapılarla karşılaştırılıyor.

Görevlerin 50'si harita yeniden oluşturma, 30'u model kurma, 10'u ham mikroskop görüntülerinden atomik modele uzanan uçtan uca analiz, 10'u ise yerel çözünürlüğü iyileştirme işi. Her görev internet erişimi olmayan yalıtılmış bir kapta, bilimsel araçlarla özerk biçimde çalışıyor. Test kümesi 40 kDa ile 3,4 MDa arasındaki kompleksleri ve bütün bir adenovirüs parçacığını kapsıyor.

Raporlanan sonuçlara göre GPT-6.2 Astra, apoferritin (1,50 Å), beta-galaktozidaz (1,76 Å) ve 20S proteazom (2,03 Å) örneklerinde, kayıtlı uzman çözünürlüğünün 0,1 Å yakınına ulaştı. Daha zor örneklerde influenza hemaglutinin trimeri için 3,17 Å, nitrit redüktaz için 3,09 Å elde etti. Model kurma görevlerinde omurga, kompleksların yüzde 80'inden fazlasında kayıtlı yapıyla yakından örtüştü.

Kriyo-EM yazılımı verilmediğinde Astra, hareket düzeltme, sınıflandırma ve yeniden oluşturma için kendi yazılımını yazdı. 30 harita görevinde bu durumda ortalama süre, özel araçlarla çalışmaya göre yaklaşık yarıya indi; GPU hızlandırmalı uygulamalar çoğu zaman uzman çözünürlüğüne birkaç saatte ulaştı.

## Sınırlar

OpenAI, Astra'nın uzman düzeyi performansı esas olarak daha kolay komplekslerde gösterdiğini belirtti. Başarısız denemelerde erken verilen bir karar, analizin geri kalanını bozdu. Bu nedenle ara sonuçların değerlendirilmesi ve önceki tercihlerin yeniden gözden geçirilmesi gerekiyor.
