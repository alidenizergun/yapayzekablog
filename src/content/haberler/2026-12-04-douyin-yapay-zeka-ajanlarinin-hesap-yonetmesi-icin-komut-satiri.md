---
title: "Douyin, yapay zeka ajanlarının hesap yönetmesi için komut satırı araçları yayımladı"
spot: "Douyin Open Platform, uyumlu yapay zeka ajanlarının yetkili kişisel hesapları analiz etmesini, yapay zeka avatarları oluşturmasını ve etkileşimli kart projeleri kurmasını sağlayan komut satırı araçlarını 4 Aralık'ta duyurdu."
category: ajanlar
tags: ["Douyin", "Ajanlar", "ByteDance"]
date: 2026-12-04T16:01:42+03:00
image: kod
popularity: 30
brand: bytedance
imageQuery: "smartphone video creator"
photo:
  id: "pixabay-5700046"
  url: "/foto/px-5700046"
  alt: "hand, smartphone, tiktok, app, application"
  author: "solenfeyissa"
  authorUrl: "https://pixabay.com/users/solenfeyissa-17494645/"
  link: "https://pixabay.com/photos/hand-smartphone-tiktok-app-5700046/"
  source: "pixabay"
whyItMatters: "Büyük bir sosyal platformun hesap yönetimini doğrudan ajanlara açması, ajan ekosisteminin içerik üretimi ve topluluk yönetimine uzandığını gösteriyor."
keyPoints:
  - "Douyin, ajanların hesap analizi, avatar ve ilgi kartı işlerini yapması için CLI araçları yayımladı."
  - "Yazma işlemleri kullanıcı onayı ve --yes bayrağı gerektiriyor."
  - "Kurumsal hesaplar şimdilik desteklenmiyor."
format: kisa
photo2:
  id: "eIXA1pzWMQM"
  url: "https://images.unsplash.com/photo-1693681866092-212a79a7b8de?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTR8fHNtYXJ0cGhvbmUlMjB2aWRlbyUyMGNyZWF0b3J8ZW58MXwwfHx8MTc5NjM4OTQwMnww&ixlib=rb-4.1.0"
  alt: "a cell phone is attached to a stand in front of a window"
  author: "Yazid N"
  authorUrl: "https://unsplash.com/@mzynasx"
  link: "https://unsplash.com/photos/a-cell-phone-is-attached-to-a-stand-in-front-of-a-window-eIXA1pzWMQM"
sources:
  - title: "Douyin Launches CLIs for AI Agents to Manage Accounts and AI Avatars"
    url: "https://www.unite.ai/douyin-launches-clis-for-ai-agents-to-manage-accounts-and-ai-avatars/"
    publisher: "Unite.AI"
---

Douyin Open Platform, yapay zeka ajanlarına üç yetenek kazandıran komut satırı araçlarını (CLI) 4 Aralık 2026'da duyurdu: yetkilendirilmiş kişisel Douyin hesaplarını analiz etmek ve yönetmek, yapay zeka avatarları oluşturup işletmek ve etkileşimli ilgi kartı projeleri kurmak. Araçlar Trae ve Doubao Work ajan platformlarıyla uyumlu.

Hesap ve avatar araçları `douyin-open-cli` adlı pakette, yanında bir Skill ile geliyor. İlgi kartı aracı ise npm üzerinden beta paket olarak sunuluyor ve Node.js 22 veya üstünü gerektiriyor. Ajanlar gönderileri analiz edebiliyor, yorumları çekebiliyor, yayın planı ve yorum yanıtı taslağı hazırlayabiliyor; yayın planları ve yorum yanıtları ancak kullanıcı onayından sonra gönderiliyor.

Avatarlar Douyin'in barındırdığı resmi büyük dil modeliyle ya da geliştiricinin kendi model servisiyle çalışabiliyor. Karakter, açılış mesajı, önerilen sorular, bilgi yarışmaları ve oylama gibi seçenekler var.

Güvenlik tarafında oturum iki hafta geçerli ve etkin kullanımda kendiliğinden yenileniyor. Yazma işlemleri kullanıcı onayı ve `--yes` bayrağı gerektiriyor, `--dry-run` ile işlemler önceden görülebiliyor. Ajanların kullanıcı çerezlerini okuması veya istemesi yasak. Kurumsal hesaplar desteklenmiyor.
