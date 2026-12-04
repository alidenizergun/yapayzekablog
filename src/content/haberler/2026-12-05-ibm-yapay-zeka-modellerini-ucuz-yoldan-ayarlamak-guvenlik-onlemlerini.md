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
sources:
  - title: "A cheap way to tweak AI models makes them easier to jailbreak, IBM finds"
    url: "https://thenextweb.com/news/ibm-activation-steering-safety-jailbreak-risk"
    publisher: "The Next Web"
---

IBM Research ile Hong Kong Çin Üniversitesi'nden (CUHK) araştırmacılar, bir modelin davranışını yeniden eğitmeden değiştiren "etkinleştirme yönlendirmesi" (activation steering) yönteminin güvenliği zayıflattığını bildirdi. Bulgular, gelecek hafta NeurIPS konferansında sunulacak.

Yöntem, modelin yanıt üretirken kullandığı iç sinyalleri ayarlıyor. Geliştiriciler bunu modeli daha doğru, daha yardımsever ya da daha iyi biçimlendirilmiş çıktı verecek hale getirmek için kullanıyor.

Araştırmacılar Meta ve Google'ın üç açık modelini test etti; yönlendirme yalnızca zararsız hedeflerle uygulandı. Saldırgan yalnızca istem gönderebiliyordu, yönlendirmeyi göremiyor ya da değiştiremiyordu. Buna rağmen her yönlendirme türü, modellerin zararlı isteklere yanıt verme olasılığını artırdı. Otomatik jailbreak araçları birçok testte yüzde 80'in üzerinde, bazılarında yüzde 99'a yakın başarı sağladı. Yönlendirilmiş modeller yanıtlarına reddederek başlamaya daha az eğilimliydi ve zararlı ile zararsız istekler arasındaki çizgi bulanıklaştı.

Ekibin denediği önlemler zararı azalttı ama ortadan kaldırmadı. Araştırmacılar, yönlendirilmiş her modelin yeni bir dağıtım gibi ele alınmasını, yayına çıkmadan önce kendi güvenlik testlerinden ve kırmızı takım denemelerinden geçirilmesini öneriyor. IBM araştırmacısı Pin-Yu Chen, "There is no free lunch" diyerek model ağırlıkları değişmese de gizli maliyetler bulunduğunu söyledi.
