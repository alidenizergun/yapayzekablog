---
title: "OpenAI, GPT-6.2 Astra'yı kriyo-elektron mikroskobu verisiyle yaptığı 100 görevlik testle ölçtü"
spot: "OpenAI, Ligo Biosciences ile hazırladığı CryoAnalysisBench testinin sonuçlarını açıkladı. GPT-6.2 Astra, kriyo-elektron mikroskobu verilerinden protein yapıları çıkarırken bazı örneklerde yayımlanmış yapılara 0,1 angstrom içinde yaklaştı."
category: arastirma
tags: ["OpenAI", "Biyoloji", "Benchmark"]
date: 2026-12-11T01:15:48+03:00
image: benchmark
popularity: 35
brand: openai
imageQuery: "microscope laboratory research"
photo:
  id: "_c70Nhh6p44"
  url: "https://images.unsplash.com/photo-1572884267966-02340ebc90ac?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8M3x8bWljcm9zY29wZSUyMGxhYm9yYXRvcnklMjByZXNlYXJjaHxlbnwxfDB8fHwxNzk2OTQxMTIzfDA&ixlib=rb-4.1.0"
  alt: "black microscope"
  author: "Yassine Khalfalli"
  authorUrl: "https://unsplash.com/@yassine_khalfalli"
  link: "https://unsplash.com/photos/black-microscope-_c70Nhh6p44"
photo2:
  id: "a_ldJ0EzbLI"
  url: "https://images.unsplash.com/photo-1698808342574-2dff997c9995?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTB8fG1pY3Jvc2NvcGUlMjBsYWJvcmF0b3J5JTIwcmVzZWFyY2h8ZW58MXwwfHx8MTc5Njk0MTEyM3ww&ixlib=rb-4.1.0"
  alt: "a microscope with a microscope attached to it"
  author: "Indra Projects"
  authorUrl: "https://unsplash.com/@indraprojects"
  link: "https://unsplash.com/photos/a-microscope-with-a-microscope-attached-to-it-a_ldJ0EzbLI"
whyItMatters: "Sonuçlar, yapay zeka ajanlarının deneysel biyoloji verisinde iş akışının büyük bölümünü otonom yürütebildiğini gösteriyor; ancak başarı şimdilik daha kolay örneklerle sınırlı."
keyPoints:
  - "CryoAnalysisBench, 100 görevle ajanları cryo-EM verisinde sınıyor."
  - "Astra üç standart örnekte yayımlanmış yapılara 0,1 angstrom içinde yaklaştı."
  - "OpenAI'a göre uzman düzeyi başarı ağırlıklı olarak daha kolay komplekslerde görüldü."
byNumbers:
  - value: "100"
    label: "Testteki görev sayısı"
  - value: "1,50 angstrom"
    label: "Apoferritin çözünürlüğü"
  - value: "yüzde 80'den fazla"
    label: "Omurgası eşleşen kompleks oranı"
sources:
  - title: "OpenAI Benchmarks GPT-6.2 Astra on Molecular Reconstruction"
    url: "https://www.unite.ai/openai-benchmarks-gpt-6-2-astra-on-molecular-reconstruction/"
    publisher: "Unite.AI"
---

OpenAI, Ligo Biosciences ile birlikte hazırladığı CryoAnalysisBench testinin sonuçlarını duyurdu. Unite.AI'ın aktardığına göre test, yapay zeka ajanlarını deneysel kriyo-elektron mikroskobu (cryo-EM) verileri üzerinde uzmanların ürettiği yapılarla karşılaştırıyor. Test 100 görevden oluşuyor: 50 harita yeniden oluşturma, 30 model kurma, 10 uçtan uca ve 10 yerel çözünürlük iyileştirme. Her görev internet erişimi olmayan yalıtılmış bir konteynerde çalışıyor.

GPT-6.2 Astra, apoferritin, β-galaktozidaz ve 20S proteazom örneklerinde yayımlanmış yapılara 0,1 angstrom içinde yaklaştı; çözünürlükler sırasıyla 1,50, 1,76 ve 2,03 angstrom oldu. Daha zor örneklerde 150 kDa'lık influenza hemaglutinin trimeri için 3,17, 110 kDa'lık nitrit redüktaz için 3,09 angstrom elde edildi.

Model kurma görevlerinde Astra, Coot gibi araçlar olmadan komplekslerin yüzde 80'inden fazlasında omurgayı yayımlanmış yapıyla yakından eşleştirdi. Ölçüt, Cα lDDT değerinin en az 0,85 olmasıydı. 30 harita yeniden oluşturma görevinde model, özel araç kullanmadan ortalama yaklaşık yarı sürede sonuç verdi; bu süre özel araçlarla yapılan çalışmanın yaklaşık yarısıydı. RELION gibi paketler olmadan hareket düzeltme, sınıflandırma ve yeniden oluşturma için kendi yazılımını yazdı.

OpenAI, Astra'nın uzman düzeyi performansı ağırlıklı olarak daha kolay komplekslerde gösterdiğini belirtiyor. Zayıf çalışmalarda erken verilen bir karar sonraki analizin tamamını bozdu.
