---
title: "Anthropic, Claude'un uzun süren araç işlerini beklemeden çalışmasını sağlayan async araçları genel kullanıma açtı"
spot: "Anthropic, Messages API'de geliştiricilerin Claude'un uzun araç çağrıları sürerken başka işler yapmasına izin veren async araçları 9 Aralık'ta genel kullanıma açtı. Özellik Claude Opus 4.8 ve sonraki modellerde çalışıyor."
category: araclar
tags: ["Anthropic", "Claude", "API"]
date: 2026-12-10T01:02:49+03:00
image: kod
popularity: 38
brand: anthropic
imageQuery: "developer coding laptop"
whyItMatters: "Ajanlar uzun işleri beklerken kilitlenmeden çalışabilecek; karşılığında işlerin izlenmesi ve güvenliği geliştiricinin sorumluluğunda kalıyor."
keyPoints:
  - "Async araçlar Messages API'de 9 Aralık 2026'da genel kullanıma açıldı."
  - "Özellik Claude Opus 4.8 ve sonraki modellerde çalışıyor."
  - "İşleri izleme ve sonuç gönderme geliştiricinin sorumluluğunda."
format: kisa
photo:
  id: "pixabay-926775"
  url: "/foto/px-926775"
  alt: "laptop, macbook, computer, technology, business"
  author: "StockSnap"
  authorUrl: "https://pixabay.com/users/StockSnap-894430/"
  link: "https://pixabay.com/photos/laptop-macbook-computer-technology-926775/"
  source: "pixabay"
photo2:
  id: "pixabay-2558224"
  url: "/foto/px-2558224"
  alt: "code, coding, programming, html, typing"
  author: "StockSnap"
  authorUrl: "https://pixabay.com/users/StockSnap-894430/"
  link: "https://pixabay.com/photos/code-coding-programming-html-2558224/"
  source: "pixabay"
sources:
  - title: "Anthropic Makes Async Tools Generally Available in the Messages API"
    url: "https://www.unite.ai/anthropic-makes-async-tools-generally-available-in-the-messages-api/"
    publisher: "Unite.AI"
---

Anthropic, Messages API'de async araçları 9 Aralık 2026'da genel kullanıma açtı. Özellik, desteklenen Claude modellerinin uzun süren bir araç çağrısı tamamlanırken başka işler yapabilmesini sağlıyor.

Çağrı, ilk araç sonucunda "çalışıyor" durumuyla işaretleniyor; sonuç daha sonra uygulama tarafından konuşmaya ekleniyor. Özellik yalnızca istekte tanımlanan özel araçlar için geçerli ve dakikalar süren işler için tasarlandı. Hızlı araçlarda sıradan sonuçlar daha uygun.

API bağlantıyı açık tutmuyor, bekleme süresini ölçmüyor ve etkin çağrıları izlemiyor. İşleri çalıştırmak, izlemek ve sonucu göndermek geliştiricinin yazılımına düşüyor. Geç gelen sonuçlar kısa ömürlü konuşma dizileri nedeniyle 404 hatasıyla reddedilebiliyor. Ayrıca gecikmeli sonuçlar komut enjeksiyonu riskini artırıyor ve onayların uygulama kodunda zorunlu kılınması gerekiyor.

Özellik Claude Opus 4.8 ve sonraki modellerde kullanılabiliyor. Toplu işleme, SDK araç çalıştırıcısı ve isteğe bağlı konuşma sıkıştırma async araçlarla birlikte kullanılamıyor. Claude Managed Agents ise halka açık beta aşamasında.
