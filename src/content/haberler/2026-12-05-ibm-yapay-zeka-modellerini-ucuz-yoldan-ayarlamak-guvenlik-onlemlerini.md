---
title: "IBM: Yapay zeka modellerini ucuz yoldan ayarlamak güvenlik önlemlerini zayıflatıyor"
spot: "IBM Research ve Hong Kong Çin Üniversitesi, modelin yeniden eğitilmeden yönlendirilmesini sağlayan yöntemin, zararsız amaçlarla kullanılsa bile modellerin zararlı isteklere yanıt verme olasılığını artırdığını buldu."
category: guvenlik
tags: ["IBM", "YapayZekaGüvenliği", "Araştırma"]
date: 2026-12-05T00:02:29+03:00
image: guvenlik
popularity: 35
brand: ibm
imageQuery: "padlock circuit board"
whyItMatters: "Modeli yeniden eğitmeden ayarlamak hızlı ve ucuz görünse de güvenlik testlerinin her ayarlanmış sürüm için yeniden yapılması gerektiğini gösteriyor."
keyPoints:
  - "Zararsız amaçlarla yapılan yönlendirme bile modellerin zararlı isteklere yanıt verme olasılığını artırdı."
  - "Otomatik jailbreak araçları birçok testte yüzde 80'in üzerinde başarı sağladı."
  - "Araştırmacılar her yönlendirilmiş modelin ayrı bir dağıtım gibi test edilmesini öneriyor."
whatsNext: "Bulgular gelecek hafta NeurIPS konferansında sunulacak."
byNumbers:
  - value: "yüzde 80'in üzerinde"
    label: "Birçok testte jailbreak başarısı"
  - value: "yüzde 99'a yakın"
    label: "Bazı testlerde jailbreak başarısı"
photo:
  id: "pixabay-1841550"
  url: "/foto/px-1841550"
  alt: "coding, computer, hacker, hacking, html"
  author: "Pexels"
  authorUrl: "https://pixabay.com/users/Pexels-2286921/"
  link: "https://pixabay.com/photos/coding-computer-hacker-hacking-1841550/"
  source: "pixabay"
photo2:
  id: "Tfu57xTVUgU"
  url: "https://images.unsplash.com/photo-1754414266760-f21ba503ce9f?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTF8fHBhZGxvY2slMjBjaXJjdWl0JTIwYm9hcmR8ZW58MXwwfHx8MTc5NjQyMTgwN3ww&ixlib=rb-4.1.0"
  alt: "A combination lock sits amongst organic debris"
  author: "Andy Kennedy"
  authorUrl: "https://unsplash.com/@packetdiscards"
  link: "https://unsplash.com/photos/a-combination-lock-sits-amongst-organic-debris-Tfu57xTVUgU"
sources:
  - title: "A cheap way to tweak AI models makes them easier to jailbreak, IBM finds"
    url: "https://thenextweb.com/news/ibm-activation-steering-safety-jailbreak-risk"
    publisher: "The Next Web"
---

IBM Research ile Hong Kong Çin Üniversitesi'nden (CUHK) araştırmacılar, bir modelin davranışını yeniden eğitmeden değiştiren "etkinleştirme yönlendirmesi" (activation steering) yönteminin güvenliği zayıflattığını bildirdi. Bulgular, gelecek hafta NeurIPS konferansında sunulacak.

Yöntem, modelin yanıt üretirken kullandığı iç sinyalleri ayarlıyor. Geliştiriciler bunu modeli daha doğru, daha yardımsever ya da daha iyi biçimlendirilmiş çıktı verecek hale getirmek için kullanıyor.

Araştırmacılar Meta ve Google'ın üç açık modelini test etti; yönlendirme yalnızca zararsız hedeflerle uygulandı. Saldırgan yalnızca istem gönderebiliyordu, yönlendirmeyi göremiyor ya da değiştiremiyordu. Buna rağmen her yönlendirme türü, modellerin zararlı isteklere yanıt verme olasılığını artırdı. Otomatik jailbreak araçları birçok testte yüzde 80'in üzerinde, bazılarında yüzde 99'a yakın başarı sağladı. Yönlendirilmiş modeller yanıtlarına reddederek başlamaya daha az eğilimliydi ve zararlı ile zararsız istekler arasındaki çizgi bulanıklaştı.

Ekibin denediği önlemler zararı azalttı ama ortadan kaldırmadı. Araştırmacılar, yönlendirilmiş her modelin yeni bir dağıtım gibi ele alınmasını, yayına çıkmadan önce kendi güvenlik testlerinden ve kırmızı takım denemelerinden geçirilmesini öneriyor. IBM araştırmacısı Pin-Yu Chen, "There is no free lunch" diyerek model ağırlıkları değişmese de gizli maliyetler bulunduğunu söyledi.
