---
title: "Databricks, kurumsal verilerde arama yapan yeni modeli Instructed-Retriever-2'yi tanıttı"
spot: "Databricks, yapay zeka ajanlarının tablolar, belgeler ve Slack ile Jira gibi bağlı uygulamalarda kanıt bulmasını sağlayan tek bir arama modeli çıkardı. Şirket, modelin rakiplerden yarı gecikmeyle daha iyi sonuç verdiğini söylüyor."
category: ajanlar
tags: ["Databricks", "Ajanlar", "KurumsalArama"]
date: 2026-12-11T20:02:32+03:00
image: arama
popularity: 30
brand: databricks
imageQuery: "office data analytics screen"
whyItMatters: "Kurumsal ajanların başarısı büyük ölçüde doğru veriyi bulmasına bağlı; Databricks bu işi genel modellere bırakmak yerine özel bir modele veriyor."
keyPoints:
  - "Instructed-Retriever-2, çalışma alanı, belge ve bağlı uygulamalarda tek modelle arama yapıyor."
  - "Databricks'e göre model, GPT-6 Luna ve Claude Sonnet 5'ten yarı gecikmeyle daha iyi bulma kalitesi sağlıyor."
  - "Model Genie Agents ve Genie One'da zaten kullanılıyor; genel açılış tarihi verilmedi."
byNumbers:
  - value: "58,8"
    label: "İçerik arama puanı"
  - value: "4 kat"
    label: "Ağır yükte arama kütüphanesi verimi"
sources:
  - title: "Databricks Unifies Enterprise Search With Instructed-Retriever-2"
    url: "https://www.unite.ai/databricks-unifies-enterprise-search-with-instructed-retriever-2/"
    publisher: "Unite.AI"
---

Databricks, 11 Aralık'ta Instructed-Retriever-2 adlı arama modelini tanıttı. Model, Databricks üzerindeki yapay zeka ajanlarının çalışma alanındaki tablolar, panolar ve Genie Agents gibi varlıklarda, Unity Catalog'daki belgelerde ve Slack, Jira, Google Drive gibi bağlı uygulamalarda kanıt aramasını tek başına yapmasını sağlıyor.

Model sorguları kendisi kuruyor, adayları yeniden sıralıyor ve ana ajana yalnızca en üstteki kanıtları gönderiyor; böylece ham sonuç yığınları ajanın bağlamını doldurmuyor. "Wide" modu birden çok sorgu setini paralel çalıştırıyor, "Deep" modu önceki sonuçları kullanarak yeni bir sorgu turu başlatıyor.

Databricks'in kendi ölçümlerine göre bağımsız model, GPT-6 Luna, Claude Sonnet 5 ve Claude Haiku 5.5'i bulma kalitesinde, gecikmenin yaklaşık yarısında ya da daha azında geride bıraktı. İçerik arama puanı 58,8 oldu; bu, Claude Opus 5.5 ve GPT-6.2 Sol'a 0,2 puan, Gemini 4 Neon'a 1,1 puan yakın, ama Gemini 4 Neon'dan yaklaşık dört kat hızlı. Yeniden tasarlanan arama kütüphanesi ağır yükte dört kat verim sağlıyor.

Model şimdiden Genie Agents ve Genie One'daki birçok arama senaryosunu çalıştırıyor. Kendi verileriyle eğitilmiş özel arama modeli isteyen müşteriler Databricks AI Runtime'a ya da hesap ekibine yönlendiriliyor. Modelin genel kullanıma açılış tarihi belirtilmedi.
