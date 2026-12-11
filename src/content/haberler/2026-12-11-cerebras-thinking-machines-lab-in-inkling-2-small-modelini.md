---
title: "Cerebras, Thinking Machines Lab'ın Inkling 2 Small modelini sınırlı bulut önizlemesiyle sundu"
spot: "Cerebras, Thinking Machines Lab'ın metin ve görsel işleyen Inkling 2 Small modelini bulut hizmetinde OpenAI uyumlu API ile sunmaya başladı. Önizleme 13 Ocak 2027'ye kadar sürecek."
category: platformlar
tags: ["Cerebras", "ThinkingMachinesLab", "Inkling2", "Çıkarım"]
date: 2026-12-11T21:02:58+03:00
image: altyapi
popularity: 30
imageQuery: "server racks data center"
whyItMatters: "Açık ağırlıklı büyük bir modelin çok hızlı bir donanımda hazır API olarak sunulması, ajan uygulamaları geliştirenlere ek bir seçenek sağlıyor. Hız iddiaları şirketin kendi ölçümlerine dayandığı için bağımsız testler önem taşıyor."
keyPoints:
  - "Cerebras, Inkling 2 Small'u OpenAI uyumlu API ile sınırlı önizlemede sunuyor."
  - "Şirket saniyede 2.000 token'a kadar çıktı hızı iddia ediyor."
  - "Önizleme 13 Ocak 2027'ye kadar sürüyor ve ücretsiz deneme içeriyor."
whatsNext: "Sınırlı önizleme 13 Ocak 2027'ye kadar sürecek."
byNumbers:
  - value: "594 milyar"
    label: "Toplam parametre sayısı"
  - value: "17 milyar"
    label: "Etkin parametre sayısı"
  - value: "1 milyon token"
    label: "Bağlam penceresi"
  - value: "2.000"
    label: "Cerebras'ın iddia ettiği saniyedeki token"
sources:
  - title: "Cerebras Starts Limited Cloud Preview for Inkling 2 Small"
    url: "https://www.unite.ai/cerebras-starts-limited-cloud-preview-for-inkling-2-small/"
    publisher: "Unite.AI"
---

Yapay zeka çipi üreticisi Cerebras, 11 Aralık 2026'da Thinking Machines Lab'ın Inkling 2 Small modeli için sınırlı bir bulut önizlemesi başlattığını duyurdu. Model, Cerebras Cloud üzerinden OpenAI uyumlu bir API ile kullanılıyor; metin ve görsel girdi alıyor, çıktısı metin. Önizleme ücretsiz deneme içeriyor ve 13 Ocak 2027'ye kadar sürüyor. API'deki model kimliği `inkling-2-small`.

Cerebras, çıktı hızının saniyede 2.000 token'a kadar çıktığını söylüyor. Şirkete göre kendi ajan iş yükü, bir sonraki en hızlı sağlayıcıdan altı kata kadar hızlı çalışıyor. Haberi yazan Unite.AI, bu karşılaştırmaların üçüncü taraf ölçümlere ya da şirket içi testlere dayandığını ve sonuçların iş yüküne göre değişebileceğini not ediyor.

Modelin resmi deposundaki bilgilere göre Inkling 2 Small, toplam 594 milyar, etkin 17 milyar parametreli bir uzmanlar karışımı (mixture-of-experts) tasarımı kullanıyor. Her token 384 uzmandan 8'ine yönlendiriliyor ve bağlam penceresi 1 milyon token'a kadar uzanıyor. Thinking Machines Lab modeli 5 Kasım 2026'da önce kapalı ağırlıklı olarak Tinker platformunda sunmuştu; 12 Kasım'daki güncellemeyle ağırlıklar indirilebilir hale geldi ve depoda Apache 2.0 lisansı yazıyor.

Cerebras'ın fiyatı milyon giriş token'ı için 0,19 dolar, milyon çıkış token'ı için 1,50 dolar. Artificial Analysis'in izlediği diğer beş sağlayıcıda giriş 0,28-0,30 dolar, çıkış 0,95-1,00 dolar aralığında; yani Cerebras girişte daha ucuz, çıkışta daha pahalı.
