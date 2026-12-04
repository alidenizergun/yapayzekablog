---
title: "Google, sağlık uygulamaları için araç çağırabilen açık ağırlıklı MedGemma 2'yi çıkardı"
spot: "Google, Gemma 4 tabanlı MedGemma 2'yi yayımladı. Model hasta kayıtlarını sorgulayabiliyor, klinik hesaplamalar yapabiliyor ve yanıtlarını verilen kaynaklara dayandırıyor."
category: modeller
tags: ["Google", "MedGemma", "Sağlık", "AçıkAğırlık"]
date: 2026-12-04T09:02:44+03:00
image: modeller
popularity: 45
brand: google
imageQuery: "hospital doctor tablet"
photo:
  id: "J5UTvRgse7Q"
  url: "https://images.unsplash.com/photo-1666886573531-48d2e3c2b684?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MXx8aG9zcGl0YWwlMjBkb2N0b3IlMjB0YWJsZXR8ZW58MXwwfHx8MTc5NjM2NDIwMXww&ixlib=rb-4.1.0"
  alt: "a doctor showing a patient something on the tablet"
  author: "Nappy"
  authorUrl: "https://unsplash.com/@nappystudio"
  link: "https://unsplash.com/photos/a-doctor-showing-a-patient-something-on-the-tablet-J5UTvRgse7Q"
photo2:
  id: "DK--4VWK1tw"
  url: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8Mnx8aG9zcGl0YWwlMjBkb2N0b3IlMjB0YWJsZXR8ZW58MXwwfHx8MTc5NjM2NDIwMXww&ixlib=rb-4.1.0"
  alt: "A doctor in a white coat talking to a patient in a hospital bed"
  author: "National Cancer Institute"
  authorUrl: "https://unsplash.com/@nci"
  link: "https://unsplash.com/photos/doctor-talking-to-hospital-patient-DK--4VWK1tw"
whyItMatters: "Hasta verisini dışarı çıkarmadan kendi altyapısında çalıştırılabilen, araç kullanabilen bir açık model, sağlık yazılımı geliştiricileri için kapalı API'lere bir seçenek sunuyor."
keyPoints:
  - "MedGemma 2, Gemma 4 ailesine dayanıyor ve araç çağırma özelliği ekliyor."
  - "26 milyarlık MoE ile iki ayrı E4B sürümü sunuluyor."
  - "Model Hugging Face, Ollama ve llama.cpp gibi platformlardan kullanılabiliyor."
byNumbers:
  - value: "26 milyar"
    label: "En büyük MoE sürümün parametre sayısı"
  - value: "4 milyar"
    label: "MoE sürümde token başına etkin parametre"
  - value: "4-5 GB"
    label: "Karma duyarlıklı E4B'nin bellek ihtiyacı"
  - value: "10 milyondan fazla"
    label: "Önceki MedGemma modellerinin indirme sayısı"
sources:
  - title: "Google Launches MedGemma 2 Healthcare AI With Native Tool Calling"
    url: "https://analyticsindiamag.com/ai-news/google-launches-medgemma-2-adds-tool-calling-capabilities-for-healthcare-ai-applications"
    publisher: "Analytics India Magazine"
---

Google, sağlık alanına yönelik açık ağırlıklı modeli MedGemma'nın ikinci sürümünü yayımladı. Gemma 4 ailesine dayanan MedGemma 2'ye yerel araç çağırma (tool calling) ve kaynağa dayandırma özellikleri eklendi. 2025'te tanıtılan ilk MedGemma yalnızca soru yanıtlamayla sınırlıydı.

Modelin üç sürümü var: etkin parametre sayısı token başına 4 milyar olan 26 milyarlık uzman karışımı (MoE) modeli, mobil ve uç cihazlara yönelik 4 milyar parametreli E4B ve Google'ın LiteRT-LM çatısıyla telefon ve masaüstünde çalışan karma duyarlıklı E4B. 26B modeli yaklaşık 58 GB çıkarım belleği isterken en az 80 GB'lık tek bir GPU gerektiriyor. E4B 16 bit duyarlıkta yaklaşık 18 GB, karma duyarlıklı sürüm ise 4-5 GB bellek kullanıyor.

Model, yapılandırılmış fonksiyon çağrıları yapabiliyor ve ek bilgiye ihtiyaç duyduğunu fark edebiliyor. Elektronik sağlık kayıtlarından veri çekmek için SQL ve FHIR sorguları üretebiliyor, klinik skorlar ve formüller için yalıtılmış ortamda çalışabilecek Python kodu yazabiliyor. Yanıtlarını kurum kılavuzları ya da biyomedikal literatür gibi verilen kaynaklara dayandırıp ilgili bölümleri gösteriyor.

MedGemma 2'ye Hugging Face Transformers, vLLM, Ollama, Unsloth, llama.cpp ve MLX üzerinden erişilebiliyor; Google Cloud Model Garden ise modeli müşterinin kendi sanal özel bulutunda değerlendirme ve ince ayar için sunuyor. Hastane sunucularında, özel bulutlarda, mobil cihazlarda ve çevrimdışı iş istasyonlarında çalıştırmak mümkün. Haberdeki bilgiye göre önceki MedGemma modellerinin 60.000'den fazla tekil kullanıcısı ve 10 milyonu aşkın indirmesi oldu. Modelle geliştirilen uygulamalarda klinik ve düzenleyici sorumluluk geliştiricilerde kalıyor.
