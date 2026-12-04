---
title: "IBM, parametre sayısını yüzde 30-50 azaltan CoFrNets katmanlarını açık kaynak yaptı"
spot: "IBM Research, sürekli kesirlerden esinlenen CoFrNets sinir ağı katmanlarının PyTorch uygulamasını açık kaynak olarak yayımladı. Şirket, dil modeli deneylerinde yüzde 30 ila 50 daha az parametreyle rekabetçi ya da daha iyi sonuç aldığını bildiriyor."
category: arastirma
tags: ["IBM", "AçıkKaynak", "DilModeli"]
date: 2026-12-04T22:01:54+03:00
image: modeller
popularity: 25
brand: ibm
imageQuery: "computer chip close up"
whyItMatters: "Daha az parametreyle benzer sonuç vermesi, modellerin daha küçük ve ucuz çalıştırılabilmesi açısından ilgi çekiyor; bulgular IBM'in kendi deneylerine dayanıyor."
keyPoints:
  - "IBM, CoFrNets katmanlarını açık kaynak olarak yayımladı."
  - "Dil modeli deneylerinde yüzde 30-50 daha az parametre bildirildi."
  - "Kodun çoğu Apache 2.0 lisanslı."
whatsNext: "NeurIPS 2026 makalesi 8 Aralık 2026'da poster oturumuyla sunulacak."
byNumbers:
  - value: "yüzde 30 ila 50"
    label: "Daha az parametre"
  - value: "124 milyon"
    label: "En büyük örnekteki GPT-2 parametre sayısı"
sources:
  - title: "IBM Open-Sources CoFrNets for Parameter-Efficient AI Models"
    url: "https://www.unite.ai/ibm-open-sources-cofrnets-for-parameter-efficient-ai-models/"
    publisher: "Unite.AI"
---

IBM Research, 4 Aralık 2026'da CoFrNets'i açık kaynak olarak yayımladığını duyurdu. CoFrNets, sürekli kesirlerden (continued fractions) esinlenen sinir ağı katmanlarının PyTorch uygulaması. Katmanlar bir dil modelindeki ileri beslemeli ya da dikkat katmanlarının yerine, hepsinde ya da seçilmiş bazılarında kullanılarak hibrit modeller kurulabiliyor.

Unite.AI'ın aktardığına göre IBM, son dil modeli deneylerinde standart modellere göre yüzde 30 ila 50 daha az parametreyle rekabetçi ya da daha iyi performans elde etti. Daha önceki CoFrGeNet çalışmasında GPT-2 XL (1,5 milyar parametre) ve Llama 3 (3,2 milyar parametre) denenmişti. Spec-CoFrGeNet ise bir Diffusion Transformer üzerinde ileri beslemeli modele göre yaklaşık yüzde 30 daha az parametreyle benzer performans bildirdi.

Kod, herkese açık bir depoda yer alıyor; çoğu Apache 2.0 lisanslı, uyarlanan nanoGPT örneği ise MIT lisanslı. Kurulum için Python 3.10 ve PyTorch 2.0 ya da üstü gerekiyor; `cofrnet` paketindeki `CoFrNet` modülü ileri beslemeli katmanın yerine geçebiliyor. En büyük örnek, OpenWebText üzerinde 124 milyon parametreli bir GPT-2 deneyi ve GPU gerektiriyor. Bazı gradyan testleri ise atlanıyor.

İlgili NeurIPS 2026 makalesi 8 Aralık 2026'da poster oturumuyla sunulacak.
