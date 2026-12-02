---
title: "Microsoft Store'a sızan sahte doğrulama ve yapay zeka uygulamaları zararlı yazılım yüklüyordu"
spot: "Palo Alto Networks'ün Unit 42 ekibi, Microsoft Store'da üç sahte iki adımlı doğrulama uygulaması ile bir yapay zeka görüntü büyütme uygulamasının zararlı yazılım yükleyicisi olduğunu bildirdi. Uygulamalar mağazadan kaldırıldı."
category: guvenlik
tags: ["Microsoft", "SiberGüvenlik", "ZararlıYazılım"]
date: 2026-12-03T02:02:07+03:00
image: guvenlik
popularity: 45
brand: microsoft
imageQuery: "laptop security padlock screen"
photo:
  id: "KYlMgeXOyew"
  url: "https://images.unsplash.com/photo-1654588831833-6658f38580dc?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8OXx8bGFwdG9wJTIwc2VjdXJpdHklMjBwYWRsb2NrJTIwc2NyZWVufGVufDF8MHx8fDE3OTYyNTI1ODJ8MA&ixlib=rb-4.1.0"
  alt: "a padlock on top of a laptop computer"
  author: "Sasun Bughdaryan"
  authorUrl: "https://unsplash.com/@sasun1990"
  link: "https://unsplash.com/photos/a-padlock-on-top-of-a-laptop-computer-KYlMgeXOyew"
photo2:
  id: "F7aZ8G7gGBQ"
  url: "https://images.unsplash.com/photo-1614064643392-8dd713152ae9?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTJ8fGxhcHRvcCUyMHNlY3VyaXR5JTIwcGFkbG9jayUyMHNjcmVlbnxlbnwxfDB8fHwxNzk2MjUyNTgyfDA&ixlib=rb-4.1.0"
  alt: "pink and silver padlock on black computer keyboard"
  author: "FlyD"
  authorUrl: "https://unsplash.com/@flyd2069"
  link: "https://unsplash.com/photos/pink-and-silver-padlock-on-black-computer-keyboard-F7aZ8G7gGBQ"
whyItMatters: "Resmi uygulama mağazaları da kötü amaçlı yazılım dağıtımında kullanılabiliyor; doğrulama uygulamaları ele geçirilen hesaplar için özellikle hassas bir hedef."
keyPoints:
  - "Dört zararlı uygulama Microsoft Store'dan kaldırıldı."
  - "Uygulamalar ek zararlı yazılım indiriyor ve antivirüs taramalarını atlatmaya çalışıyordu."
  - "Yükleyenlerin parolalarını değiştirmesi ve doğrulamayı yeniden kurması öneriliyor."
byNumbers:
  - value: "4"
    label: "Mağazaya sızan zararlı uygulama"
  - value: "Eylül 2026"
    label: "Kampanyanın başlangıcı"
sources:
  - title: "Experts warn Microsoft Store infiltrated by fake 2FA and AI apps to hide malware"
    url: "https://www.techradar.com/pro/security/experts-warn-microsoft-store-infiltrated-by-fake-2fa-and-ai-apps-to-hide-malware"
    publisher: "TechRadar"
---

Palo Alto Networks'ün Unit 42 ekibi, Microsoft Store'da dört zararlı uygulama buldu: 2FA Code Engine, Velora Auth, Vespera Auth ve yerel bir yapay zeka görüntü büyütücü olarak tanıtılan Ascalora. İlk üçü iki adımlı doğrulama uygulaması gibi görünüyordu. Microsoft uygulamaları mağazadan kaldırdı.

Dördü de zararlı yazılım yükleyicisi olarak çalışıyordu: bulaştıkları bilgisayarın bilgilerini topluyor, saldırganların komuta sunucularına bağlanıyor ve ek yazılım indiriyordu. 2FA Code Engine dışındakiler tanıtıldığı gibi çalıştığı için fark edilmeleri zorlaşıyordu. İndirilen yazılımlar arasında Boost Note ve GitHub Desktop'ın truva atı eklenmiş sürümleri vardı.

Üçüncü taraf antivirüs bulunan bilgisayarlarda uygulamalar sessiz kalıyordu. Microsoft Defender olan bilgisayarlarda ise yönetici izni isteyip C: sürücüsünün taramalardan hariç tutulmasını deniyorlardı. Kampanya Eylül 2026'da başladı. TechRadar'ın aktardığına göre BleepingComputer, uygulamaların kaldırılmadan önce yüzlerce kez indirildiğini bildirdi. Saldırganlar Google ve Meta reklamları ile arama motoru zehirlemesi kullanmış olabilir.

Araştırmacılar uygulamaların mağazaya nasıl girdiğini açıklamadı ve kampanyayı belirli bir saldırgan grubuna bağlamadı. Uygulamaları yükleyenlere kaldırma, derin antivirüs taraması yapma, tüm parolaları değiştirme ve çok adımlı doğrulamayı güvenilir bir uygulamayla yeniden kurma öneriliyor.
