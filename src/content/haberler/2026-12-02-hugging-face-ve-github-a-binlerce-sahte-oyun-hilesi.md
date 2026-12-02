---
title: "Hugging Face ve GitHub'a binlerce sahte oyun hilesi sayfası yüklendi, kullanıcılar zararlı yazılıma yönlendiriliyor"
spot: "JFrog araştırmacılarına göre saldırganlar iki platformda binlerce sahte sayfa açtı. Sayfalar, kullanıcıların tarayıcı şifrelerini ve oyun oturum bilgilerini çalan bir yazılıma yönlendiriyor."
category: guvenlik
tags: ["HuggingFace", "GitHub", "KötüAmaçlıYazılım"]
date: 2026-12-02T22:02:10+03:00
image: guvenlik
popularity: 42
brand: huggingface
imageQuery: "hacker laptop dark room"
photo:
  id: "pixabay-8003394"
  url: "/foto/px-8003394"
  alt: "hacker, safety, computer, the internet, network"
  author: "cliff1126"
  authorUrl: "https://pixabay.com/users/cliff1126-2330376/"
  link: "https://pixabay.com/photos/hacker-safety-computer-the-internet-8003394/"
  source: "pixabay"
photo2:
  id: "pixabay-4165613"
  url: "/foto/px-4165613"
  alt: "anonymous, collective, secret, hacker, espionage"
  author: "FotoArt-Treu"
  authorUrl: "https://pixabay.com/users/FotoArt-Treu-796002/"
  link: "https://pixabay.com/photos/anonymous-collective-secret-hacker-4165613/"
  source: "pixabay"
whyItMatters: "Güvenilir kabul edilen geliştirici platformları sahte sayfalar için barınak olarak kötüye kullanılıyor; bu nedenle platformda yer almak tek başına güvenlik göstergesi sayılamaz."
keyPoints:
  - "En az 3.501 Hugging Face Space'i, en az 1.559 GitHub deposuna bağlanıyor."
  - "Sayfalar kullanıcıları bilgi çalan bir zararlıya yönlendiriyor."
  - "Hugging Face ilgili Space'leri devre dışı bıraktı, GitHub inceliyor."
byNumbers:
  - value: "3.501"
    label: "Tespit edilen Hugging Face Space sayısı"
  - value: "1.559"
    label: "Bağlantılı GitHub deposu sayısı"
  - value: "340.000"
    label: "Hesapların kendi aralarında aldığı GitHub yıldızı"
sources:
  - title: "Attackers spam Hugging Face and GitHub with thousands of fake game-cheat pages steering users toward malware"
    url: "https://www.techradar.com/pro/security/attackers-spam-hugging-face-and-github-with-thousands-of-fake-game-cheat-pages-steering-users-toward-malware"
    publisher: "TechRadar"
---

JFrog Security Research, saldırganların Hugging Face ve GitHub'ı sahte oyun hilesi sayfalarıyla doldurduğunu bildirdi. Araştırmaya göre en az 3.501 Hugging Face Space'i, en az 1.559 GitHub deposuna bağlanıyor. Ayrıca en az 201 Hugging Face model deposu da sahte ya da boş sayfalar içeriyor. Sayfalar 175 Hugging Face hesabında barındırılıyor.

Etkinlik en az üç dalga halinde yürüdü. 29-30 Kasım'da yaklaşık 11 saat içinde 1.500'den fazla depo oluşturuldu. Hesaplar kendi aralarında yaklaşık 340.000 GitHub yıldızı alışverişi yaptı. Daha önceki bir dalgada yaklaşık 500 depo GitHub tarafından kaldırılmıştı.

## Saldırı nasıl işliyor?

Kurban önce bir araç ya da demo gibi görünen Hugging Face Space'ine ulaşıyor, oradan GitHub deposuna, ardından doğrulanmış bir yazılım sürümü sayfasını taklit eden harici bir siteye yönlendiriliyor. Sitede ClickFix yöntemi kullanılıyor: kullanıcıdan bir komutu kopyalayıp Windows Çalıştır penceresine yapıştırması isteniyor. Parola korumalı bir ZIP indirmesi de sunuluyor. Örneklerden birinde yem, Peroxide Script GUI adlı bir Roblox hilesiydi.

İndirilen yazılım, bir bilgi çalan zararlı olarak tanımlanıyor; bilinen bir yazılım ailesine ya da tehdit grubuna bağlanmadı. Tarayıcı parolaları, çerezler, geçmiş ve otomatik doldurma verileri, Roblox ve Steam oturum belirteçleri, panodaki içerik ve ekran görüntüleri çalınıyor. JFrog olayı iki platforma bildirdi; Hugging Face ilgili Space'leri devre dışı bıraktı, GitHub ise inceleme yaptığını söyledi.
