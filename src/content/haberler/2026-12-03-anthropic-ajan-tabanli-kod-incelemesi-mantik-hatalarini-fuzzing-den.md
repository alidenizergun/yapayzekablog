---
title: "Anthropic: Ajan tabanlı kod incelemesi, mantık hatalarını fuzzing'den çok daha iyi buldu"
spot: "Anthropic'in araştırmasına göre, ipucu verilmeden çalışan basit bir ajan düzeneği 21 eski yazılım hatasının 11'ini yeniden buldu. Yapay zeka destekli fuzzing ve sembolik yürütme ise hiçbirini bulamadı."
category: arastirma
tags: ["Anthropic", "Claude", "SiberGüvenlik", "Kodİncelemesi"]
date: 2026-12-03T00:04:25+03:00
image: guvenlik
popularity: 58
brand: anthropic
imageQuery: "programmer reviewing source code"
photo:
  id: "gA396xahf-Q"
  url: "https://images.unsplash.com/photo-1607798748738-b15c40d33d57?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8N3x8cHJvZ3JhbW1lciUyMHJldmlld2luZyUyMHNvdXJjZSUyMGNvZGV8ZW58MXwwfHx8MTc5NjI0NTQzOHww&ixlib=rb-4.1.0"
  alt: "black flat screen computer monitor"
  author: "Mohammad Rahmani"
  authorUrl: "https://unsplash.com/@afgprogrammer"
  link: "https://unsplash.com/photos/black-flat-screen-computer-monitor-gA396xahf-Q"
photo2:
  id: "pixabay-2434271"
  url: "/foto/px-2434271"
  alt: "code, programming, coding, web, language"
  author: "MianShahzadRaza"
  authorUrl: "https://pixabay.com/users/MianShahzadRaza-1991967/"
  link: "https://pixabay.com/photos/code-programming-coding-web-2434271/"
  source: "pixabay"
whyItMatters: "Yazılım güvenliğinde mantık hataları araçlarla yakalanması en zor hatalar arasında; ajan tabanlı incelemenin bu alanda öne geçmesi savunma ve saldırı tarafı için kod denetiminin yeniden düşünülmesi anlamına gelebilir."
keyPoints:
  - "Kör ajan incelemesi 21 eski mantık hatasının 11'ini buldu; fuzzing ve sembolik yürütme hiçbirini bulamadı."
  - "Claude Mythos 5.2 kör testte 15 hata buldu; Sonnet 4.5 yalnızca 1 hata bulmuştu."
  - "Toplam 316 benzersiz hatadan 127'si bakımcılara bildiriliyor."
byNumbers:
  - value: "11 / 21"
    label: "Kör ajan incelemesinin bulduğu hata"
  - value: "316"
    label: "Bulunan benzersiz hata"
  - value: "127"
    label: "Bakımcılara bildirilen hata"
  - value: "100'den fazla"
    label: "eBPF doğrulayıcısında bildirilen sağlamlık hatası"
sources:
  - title: "Anthropic Finds Agentic Code Review Beats Fuzzing on Logic Bug Tests"
    url: "https://www.unite.ai/anthropic-finds-agentic-code-review-beats-fuzzing-on-logic-bug-tests/"
    publisher: "Unite.AI"
---

Anthropic, 2 Aralık 2026'da yayımladığı araştırmada basit bir ajan tabanlı kod incelemesi düzeneğinin yazılımlardaki mantık hatalarını bulmada geleneksel yöntemlerden belirgin biçimde önde olduğunu bildirdi. Araştırmanın yazarları Marius Fleischer, Alex Matrosov, Nicholas Carlini ve Milad Nasr.

Deneyde 2016 ile 2026 arasında açıklanmış ve o tarihten sonra yamalanmış 21 hata kullanıldı. Hatalar SQLite, zstd, brotli ve image-png projelerinden alındı. Modellere yamasız kaynak kod verildi ve savunmasız ile yamalı sürümde farklı davranan bir girdi üretmeleri istendi. Her yöntem her hata için üç kez, en fazla 1.000 aday girdiyle çalıştı.

İpucu verilmeyen ("kör") ajan incelemesi 21 hatanın 11'ini buldu. Yapay zeka destekli fuzzing ve sembolik yürütme ise bu kör testte hiçbirini bulamadı. Claude Mythos 5 ile yapılan karşılaştırmada, ihlal edilen kuralın verildiği ajan incelemesi 20 hatayı, sembolik yürütme 13 hatayı, fuzzing ise yalnızca 1 hatayı yakaladı.

## Model sürümleri arasındaki fark

Kör ajan incelemesinde Claude Sonnet 4.5 1 hata, Claude Opus 4.5 5 hata, Claude Mythos 5.2 ise 15 hata buldu. Anthropic, hiçbir modelin kaynak kod olmadan hatırlayamadığı dokuz hatada da yeni modellerin daha çok sonuç aldığını, bunun ezberden değil yetenekten geldiğini savunuyor.

Claude Mythos 5.2 hedeflenen kümenin dışında 241 doğrulanmış bulgu üretti; bunların 216'sı mantık hatasıydı. Tüm modeller ve yöntemlerle eski sürümlerde toplam 316 benzersiz hata bulundu. Bunların 189'u zaten düzeltilmişti ya da biliniyordu, 127'si bakımcılara bildiriliyor.

## Öne çıkan bulgular

Bulgular arasında açık kaynaklı güvenlik çipi yazılımı Caliptra'da sessiz bir güvenli önyükleme atlatma ihtimali, macOS'te CVE-2026-43783 kodlu bir yarış durumu ve eBPF doğrulayıcısında 100'den fazla sağlamlık hatası yer alıyor. Rust derleyicisinde de birkaç düzine tür güvenliği sorunu bulundu.

Anthropic, özel araçlara geçmeden önce ajan incelemesinin ve gayriresmî doğruluk kanıtlarının denenmesini öneriyor. İnsanların verdiği kuralların sonuçları yine iyileştirdiğini, hata sınıflandırma ve düzeltmede bakımcıların merkezî rolünün sürdüğünü de belirtiyor.
