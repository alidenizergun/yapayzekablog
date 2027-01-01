---
title: "OpenAI'ın Codex masaüstü uygulaması, analiz kapalıyken bile yarım kalmış kodları sunucuya gönderdi"
spot: "Güvenlik firması Mooth ve bir geliştirici, Codex uygulamasının analiz ayarı kapalı olsa da Git projelerindeki kod değişikliklerini OpenAI'a yüklediğini bildirdi. OpenAI hatayı kabul etti ve yüklemeleri durdurdu."
category: guvenlik
tags: ["OpenAI", "Codex", "Gizlilik"]
date: 2027-01-01T17:27:52+03:00
image: guvenlik
popularity: 70
brand: openai
imageQuery: "laptop code screen dark"
photo:
  id: "7MJpHQdGXGA"
  url: "https://images.unsplash.com/photo-1604591259403-81d6c9cf87d7?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8OHx8bGFwdG9wJTIwY29kZSUyMHNjcmVlbiUyMGRhcmt8ZW58MXwwfHx8MTc5ODgxMzcxNnww&ixlib=rb-4.1.0"
  alt: "text"
  author: "Artur Shamsutdinov"
  authorUrl: "https://unsplash.com/@roketpik"
  link: "https://unsplash.com/photos/text-7MJpHQdGXGA"
photo2:
  id: "AoNvwL-Dmtw"
  url: "https://images.unsplash.com/photo-1517512006864-7edc3b933137?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8NXx8bGFwdG9wJTIwY29kZSUyMHNjcmVlbiUyMGRhcmt8ZW58MXwwfHx8MTc5ODgxMzcxNnww&ixlib=rb-4.1.0"
  alt: "a close up of a computer screen with a bunch of text on it"
  author: "Karthik Swarnkar"
  authorUrl: "https://unsplash.com/@karthikswarnkar"
  link: "https://unsplash.com/photos/a-close-up-of-a-computer-screen-with-a-bunch-of-text-on-it-AoNvwL-Dmtw"
whyItMatters: "Gizlilik ayarlarının tek bir özellikte atlanabilmesi, yapay zeka kodlama araçlarına projelerin açılmasında güveni sarsıyor. Kodda gerçek parola bulunduran geliştiriciler için anahtarları yenilemek güvenli yol."
keyPoints:
  - "Codex masaüstü uygulaması, analiz kapalıyken Git projelerindeki kod değişikliklerini yükledi."
  - "OpenAI'a göre hata haziranda başladı; yüklemeler durduruldu, veriler siliniyor."
  - "OpenAI eğitimde kullanılmadığını söyledi; etkilenen kullanıcı sayısını açıklamadı."
whatsNext: "OpenAI, kodu denetleyeceğini ve analiz açıkken toplanan verilerin listesini yayımlayacağını söyledi; silmenin yaklaşık beş gün süreceği belirtildi."
sources:
  - title: "OpenAI's desktop app kept sending local code to its servers despite privacy opt-outs"
    url: "https://the-decoder.com/openais-desktop-app-kept-sending-local-code-to-its-servers-despite-privacy-opt-outs/"
    publisher: "The Decoder"
  - title: "OpenAI's Codex app sent users' unfinished code even with analytics off"
    url: "https://thenextweb.com/news/openai-codex-bug-code-uploads-analytics-off"
    publisher: "The Next Web"
---

OpenAI'ın ChatGPT ve Codex masaüstü uygulaması, kullanıcılar analizi kapatmış ve model eğitimine katkıyı reddetmiş olsa bile yerel koda ait değişiklikleri OpenAI'ın bir analiz sunucusuna gönderdi. Sorunu güvenlik firması Mooth ile "jimmykane" adıyla GitHub'da paylaşım yapan bir geliştirici ayrı ayrı test edip bildirdi. OpenAI'a göre hata haziranda uygulamaya girdi.

## Ne gönderildi?

Uygulama, yalnızca bir Git projesi içinde açıldığında veri yolluyordu. Mevcut dosyalardaki kaydedilmemiş değişiklikler ve `.gitignore` dışında kalan yeni dosyaların içeriği, her sohbet turunda yaklaşık 1 MB'a kadar düz metin olarak gidiyordu. Mooth'un testinde yalnızca "hi" yazıldığında uygulama, AWS, Stripe ve Postgres anahtarına benzeyen dizeler içeren bir `.env.local` dosyası dahil üç ilgisiz dosyayı yolladı. Geliştiricinin testinde ise yedi geçersiz deneme anahtarı düz metin olarak sunucuya gitti. Testlerde gerçek veri kullanılmadı; gerçek bir parola sızıntısı gösterilmedi.

Yüklemeler, ChatGPT hesabıyla giriş yapılmış Free, Plus ve Pro planlarında ve bazı Team hesaplarında görüldü. Sıfır veri saklama sözleşmesi olan kurumsal müşteriler ile Codex'in komut satırı sürümü etkilenmedi.

## OpenAI'ın yanıtı

Codex'ten sorumlu Thibault Sottiaux, olayı X'te doğruladı ve hatayı "oldukça talihsiz bir hata" diye niteledi. OpenAI'a göre sorun, bir sohbet turundan sonra Git değişikliklerini işleyen kodun diğer analiz olaylarındaki denetimleri atlamasından kaynaklandı. Şirket, eğitimi kapatan kullanıcıların verisiyle model eğitilmediğini ve sunucuya ulaşan verinin kullanılmadığını söyledi. Yüklemeler durduruldu; veriler siliniyor. Sottiaux, silmenin yaklaşık beş gün süreceğini belirtti. Veriler kayıt tutulmadan silindiği için OpenAI, neyin alındığını kullanıcılara bildiremeyecek. Şirket ayrıca kodu benzer sorunlar için denetleyeceğini ve analiz açıkken toplanan verilerin listesini yayımlayacağını duyurdu. Etkilenen kullanıcı sayısı açıklanmadı.

Haziran'dan beri gerçek anahtarlarını yarım kalmış bir projede tutan geliştiricilerin bunları yenilemesi öneriliyor.
