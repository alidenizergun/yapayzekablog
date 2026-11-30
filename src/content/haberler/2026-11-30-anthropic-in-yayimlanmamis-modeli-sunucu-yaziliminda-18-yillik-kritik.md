---
title: "Anthropic'in yayımlanmamış modeli sunucu yazılımında 18 yıllık kritik açık buldu"
spot: "Anthropic, henüz yayımlanmamış bir iç modelin EDK II sunucu bellenim kodunda 2008'den kalma kritik bir güvenlik açığı bulduğunu ve yama yazdığını açıkladı. Aynı açığı Google'ın yapay zeka modeli de bağımsız olarak buldu."
category: guvenlik
tags: ["Anthropic", "SiberGüvenlik", "Bellenim"]
date: 2026-11-30T23:14:59+03:00
image: guvenlik
popularity: 58
brand: anthropic
imageQuery: "server room data center"
whyItMatters: "Yapay zeka modelleri, yıllarca denetimden geçmiş kodda da kritik açıklar bulabiliyor; Anthropic bu tür eş zamanlı keşiflerin yaygınlaşmasını bekliyor ve savunmacıların hızlı davranması gerektiğini söylüyor."
keyPoints:
  - "Anthropic'in yayımlanmamış modeli EDK II kodunda CVE-2026-97631 açığını buldu."
  - "Açık 10 üzerinden 9,5 puan aldı ve kod 2008'e dayanıyor."
  - "Yamanın sunuculara ulaşması Anthropic'e göre aylar sürecek."
whatsNext: "Anthropic, yamanın çip ve sunucu üreticileri üzerinden makinelere ulaşmasının aylar sürmesini bekliyor."
byNumbers:
  - value: "9,5"
    label: "Açığın 10 üzerinden şiddet puanı"
  - value: "Nisan 2008"
    label: "Açıklı kodun yazıldığı tarih"
photo:
  id: "eqd0f78u9nI"
  url: "https://images.unsplash.com/photo-1680992046615-065f58bcb4d8?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTN8fGN5YmVyJTIwc2VjdXJpdHklMjBzZXJ2ZXJ8ZW58MXwwfHx8MTc5NjA2OTY4N3ww&ixlib=rb-4.1.0"
  alt: "a close up of a rack of computer equipment"
  author: "Tyler"
  authorUrl: "https://unsplash.com/@tylergm"
  link: "https://unsplash.com/photos/a-close-up-of-a-rack-of-computer-equipment-eqd0f78u9nI"
photo2:
  id: "pixabay-4280758"
  url: "/foto/px-4280758"
  alt: "source, code, software, computer, programming language"
  author: "Elchinator"
  authorUrl: "https://pixabay.com/users/Elchinator-10722855/"
  link: "https://pixabay.com/photos/source-code-software-computer-4280758/"
  source: "pixabay"
sources:
  - title: "An unreleased Anthropic model found an 18-year-old flaw in server firmware"
    url: "https://thenextweb.com/news/anthropic-ai-model-18-year-old-firmware-flaw-edk-ii"
    publisher: "The Next Web"
---

Anthropic, yayımlanmamış bir iç araştırma modelinin CVE-2026-97631 numaralı kritik bir güvenlik açığı bulduğunu açıkladı. Açık, bellenim üreticilerinin üzerine kurduğu açık kaynak bellenim kodu EDK II'de yer alıyor.

Açık, bir sunucu ağ üzerinden açılırken saldırganın kod çalıştırmasına izin veriyor. Bu, işletim sistemi yüklenmeden ve güvenlik denetimleri başlamadan önce gerçekleşiyor. Açık 10 üzerinden 9,5 puan aldı ve Ekim ayında kamuya duyuruldu.

Açığın bulunduğu kod Nisan 2008'e uzanıyor ve bu tarihten bu yana birkaç sürümden, güvenlik denetiminden ve otomatik testten geçti. Model, eylülde nereye bakması gerektiği söylenmeden açığı buldu; ardından yama, testler ve tespit kuralları yazdı.

Google'ın bir yapay zeka modeli de aynı açığı yaklaşık aynı dönemde bağımsız olarak buldu. İki şirket, yapay zekayla bulunan açıkların hacmini yönetmek için bu yıl Linux Foundation ile kurulan Akrites grubu üzerinden çalıştı.

## Yama henüz sunuculara ulaşmadı

Düzeltme Ekim'de EDK II'ye eklendi. Ancak yamanın çip üreticileri, bellenim sağlayıcıları ve sunucu üreticileri üzerinden makinelere ulaşması gerekiyor; Anthropic bunun aylar süreceğini bekliyor. O zamana kadar sunucu kurulumunda kullanılan ağların ayrılması ya da ağdan açılışın kapatılması öneriliyor.
