---
title: "Berkeley, yapay zeka ajanlarını makalelerin yazarlarıyla yarıştıran FrontierCS 2'yi tanıttı"
spot: "Berkeley'deki BAIR laboratuvarı, 48 bilgisayar bilimi makalesinin ana katkısını depolarından silip yapay zeka ajanlarından daha iyisini yazmasını isteyen yeni bir test yayımladı. En iyi sonucu Claude Opus 5.5 aldı."
category: arastirma
tags: ["FrontierCS", "Benchmark", "YapayZekaAjanları", "Berkeley"]
date: 2026-12-02T11:03:06+03:00
image: benchmark
popularity: 30
imageQuery: "computer science research laboratory"
photo:
  id: "SpOhbQkWAyE"
  url: "https://images.unsplash.com/photo-1701848055770-effbdb148e15?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8NXx8Y29tcHV0ZXIlMjBzY2llbmNlJTIwcmVzZWFyY2glMjBsYWJvcmF0b3J5fGVufDF8MHx8fDE3OTYxOTg1Njd8MA&ixlib=rb-4.1.0"
  alt: "a room with a lot of monitors on the wall"
  author: "铮 夏"
  authorUrl: "https://unsplash.com/@xiazheng1995"
  link: "https://unsplash.com/photos/a-room-with-a-lot-of-monitors-on-the-wall-SpOhbQkWAyE"
whyItMatters: "Test, ajanların yalnızca kod yazmayı değil, yayımlanmış bir araştırmanın ana fikrini yeniden kurup geçmeyi ne kadar başardığını ölçüyor. En iyi modelin bile görevlerin yarısından biraz fazlasını geçmesi, bu alanda hâlâ aşılacak mesafe olduğunu gösteriyor."
keyPoints:
  - "FrontierCS 2, 48 makalenin ana katkısını silip ajanlardan daha iyisini yazmasını istiyor."
  - "Claude Opus 5.5 48 görevin 28'ini geçerek en yüksek skoru aldı."
  - "İlk grupta deneme başına maliyet yaklaşık 17-40 dolar."
whatsNext: "Veri kirlenmesini önlemek için saklanan 100'den fazla özel görev daha sonra duyurulacak."
byNumbers:
  - value: "48"
    label: "Test edilen araştırma görevi"
  - value: "28"
    label: "Opus 5.5'in geçtiği görev sayısı"
  - value: "20"
    label: "Değerlendirilen model sayısı"
  - value: "5 saat"
    label: "Ajanlara verilen süre"
photo2:
  id: "x04SkKlZ8ho"
  url: "https://images.unsplash.com/photo-1659366647666-6a25b39d3a24?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8Nnx8Y29tcHV0ZXIlMjBzY2llbmNlJTIwcmVzZWFyY2glMjBsYWJvcmF0b3J5fGVufDF8MHx8fDE3OTYxOTg1Njd8MA&ixlib=rb-4.1.0"
  alt: "a room with computers and chairs"
  author: "AMMAR YASSER"
  authorUrl: "https://unsplash.com/@amyas"
  link: "https://unsplash.com/photos/a-room-with-computers-and-chairs-x04SkKlZ8ho"
sources:
  - title: "Delete the Paper, Beat the Authors: Introducing FrontierCS 2"
    url: "http://bair.berkeley.edu/blog/2026/12/02/fcs2/"
    publisher: "Berkeley BAIR"
---

Berkeley Yapay Zeka Araştırma Laboratuvarı (BAIR), 2 Aralık'ta yayımladığı blog yazısıyla FrontierCS 2 adlı yeni bir yapay zeka testini tanıttı. Test, 13 bilgisayar bilimi alanından 48 açık uçlu araştırma ve geliştirme görevinden oluşuyor; alanlar arasında makine öğrenmesi sistemleri, yüksek performanslı hesaplama, veritabanları, kriptografi ve robotik var.

Her görev, yayımlanmış bir makalenin kod deposundan makalenin ana katkısının silinmesiyle hazırlanıyor. Yazarların yayımladığı kod referans alınıyor ve makalenin kendi iş yükleri üzerinde çalıştırılıyor. Ajanlara beş saatlik süre veriliyor ve ajan istediği zaman yama gönderebiliyor. Seçtiği son yama, ayrı bir ortamda ve ajanın görmediği örneklerden oluşan gizli bir test setiyle değerlendiriliyor. Bir deneme ancak son yama her ölçütte ve her gizli iş yükünde referanstan iyi çıkarsa geçmiş sayılıyor; yazarlar bu ölçütü bilerek sıkı tuttuklarını söylüyor.

## Sonuçlar

Her biri kendi çalıştırma altyapısıyla eşleştirilen 20 model değerlendirildi. Claude Code içindeki Claude Opus 5.5, 48 görevin 28'ini (yüzde 58) geçerek en yüksek skoru aldı. Gemini 4 Carbon ve Gemini 4 Argon 26'şar görev, Claude Sonnet 5.5 24, GPT-6 Astra ise 22 görev geçti. İlk sekiz modelin dışında hiçbir model 11'den fazla görev geçemedi.

Yazarlar, modelleri tek bir puanda toplayan FrontierCS Yetenek Endeksi'ni (FCI) de kullanıyor. İlk üç model birbirine çok yakın: Opus 5.5 51,3, Gemini 4 Carbon 51,0, Sonnet 5.5 50,7 puan aldı; aradaki fark istatistiksel belirsizlik aralığı içinde kalıyor.

## Maliyet

İlk gruptaki modellerin deneme başına maliyeti yaklaşık 17-40 dolar. GPT-6.1 görevlerin yaklaşık yüzde 40'ını deneme başına yaklaşık 3 dolarla geçerken, DeepSeek V4.1 Flash deneme başına yaklaşık 0,10 dolarla her sekiz görevden birini geçti. Yazarlara göre dar bütçelerde DeepSeek V4.1 Flash, geniş bütçelerde Opus 5.5 öne çıkıyor.

Yazarlar, geçti-kaldı ölçütünün büyük bir iyileştirmeyle küçük bir iyileştirmeyi ayırt edemediğini kabul ediyor. Veri kirlenmesini önlemek için 100'den fazla özel görev ayrıca saklanıyor ve sonra duyurulacak. Testin kodu, değerlendiricileri ve hakem altyapısı GitHub'da, ajan kayıtları Hugging Face'te herkese açık.
