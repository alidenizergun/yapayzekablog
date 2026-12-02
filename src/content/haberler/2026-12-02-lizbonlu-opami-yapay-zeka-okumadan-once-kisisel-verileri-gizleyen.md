---
title: "Lizbonlu Opami, yapay zeka okumadan önce kişisel verileri gizleyen modelini çıkardı"
spot: "Opami Protect, metindeki kişisel bilgileri yapay zeka okumadan önce yer tutucularla değiştiriyor. Şirket kendi testinde bilgilerin yüzde 8,3'ünü kaçırdığını, Google Cloud DLP'nin ise yüzde 59,5'ini kaçırdığını söylüyor."
category: guvenlik
tags: ["Opami", "Gizlilik", "KişiselVeri"]
date: 2026-12-02T13:02:39+03:00
image: guvenlik
popularity: 30
imageQuery: "data privacy lock"
photo:
  id: "FnA5pAzqhMM"
  url: "https://images.unsplash.com/photo-1633265486064-086b219458ec?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MXx8ZGF0YSUyMHByaXZhY3klMjBsb2NrfGVufDF8MHx8fDE3OTYyMDU4MDJ8MA&ixlib=rb-4.1.0"
  alt: "a golden padlock sitting on top of a keyboard"
  author: "Towfiqu barbhuiya"
  authorUrl: "https://unsplash.com/@towfiqu999999"
  link: "https://unsplash.com/photos/a-golden-padlock-sitting-on-top-of-a-keyboard-FnA5pAzqhMM"
photo2:
  id: "2T4l02ZYj-k"
  url: "https://images.unsplash.com/photo-1654588831193-0285dab84d5a?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8Nnx8ZGF0YSUyMHByaXZhY3klMjBsb2NrfGVufDF8MHx8fDE3OTYyMDU4MDJ8MA&ixlib=rb-4.1.0"
  alt: "a computer keyboard with a padlock on top of it"
  author: "Sasun Bughdaryan"
  authorUrl: "https://unsplash.com/@sasun1990"
  link: "https://unsplash.com/photos/a-computer-keyboard-with-a-padlock-on-top-of-it-2T4l02ZYj-k"
whyItMatters: "Kişisel verilerin yapay zekaya gitmeden temizlenmesi kurumlar için önemli bir ihtiyaç; ancak sunulan başarı oranları şirketin kendi ölçümüne dayanıyor."
keyPoints:
  - "Opami Protect, kişisel bilgileri yapay zeka okumadan önce gizliyor."
  - "Şirketin kendi testinde bilgilerin yüzde 8,3'ü kaçtı; Google Cloud DLP'de oran yüzde 59,5."
  - "Fiyat aylık milyon karakter başına 2 euro ile başlıyor, kendi sunucuda çalıştırma da var."
byNumbers:
  - value: "yüzde 8,3"
    label: "Opami Protect'in kaçırdığı bilgi oranı"
  - value: "yüzde 59,5"
    label: "Google Cloud DLP'nin kaçırdığı bilgi oranı"
  - value: "52"
    label: "Desteklenen dil sayısı"
  - value: "159"
    label: "Kapsanan kişisel veri türü"
sources:
  - title: "Opami says its privacy model misses 8.3% of private data, Google 59.5%"
    url: "https://thenextweb.com/news/opami-protect-private-data-ai-benchmark-lisbon"
    publisher: "The Next Web"
---

Lizbon merkezli girişim Opami, 2 Aralık Çarşamba günü Opami Protect'i kullanıma sundu. Model, bir metindeki kişisel bilgileri yapay zeka okumadan önce gizliyor. Yapay zeka PERSON_1 gibi yer tutucularla çalışıyor, uygulama da yanıtta gerçek bilgileri geri koyuyor. Kurucu Greg Stoos.

Şirketin kendi testi OpamiBench Multi, 39 dilde 1.558 belge ve 36.595 etiketli kişisel bilgiden oluşuyor. Bu testte Opami Protect bilgilerin yüzde 8,3'ünü kaçırdı. Google Cloud DLP'de oran yüzde 59,5, OpenAI Privacy Filter'da yüzde 63,9, Microsoft Presidio'da yüzde 68,6 çıktı. Opami, bu rakamların kendisinden geldiğini belirtiyor; test verisi, puanlayıcı ve ham çıktılar lansmandan sonra herkese açık, ancak bağımsız bir sonuç henüz yok.

Stoos'a göre en çok kaçırma, uzun İngilizce hukuk metinlerinde oluyor. Model, İngilizce dışı belgelerde yüzde 96,3, İngilizce belgelerde yüzde 78,6, mahkeme kararlarında yüzde 78,3 başarı gösterdi. Japonca ve İbranice en düşük skorlu diller.

Ürün 52 dilde 159 kişisel veri türünü kapsıyor. Bulut işleme AB'de, İsveç'teki sunucularda yapılıyor; şirket metin ve tespitleri bulutta saklamadığını söylüyor. İsteyen kendi sunucusunda da çalıştırabiliyor. Python ve JavaScript için açık kaynak SDK'lar ile Claude Code, Cursor ve Codex gibi araçlar için MCP sunucusu var. Fiyat, aylık milyon karakter başına 2 euro ile başlıyor; bir trilyon karakterin üzerinde 0,20 euroya iniyor. Opami henüz yatırım turu kapatmadı.
