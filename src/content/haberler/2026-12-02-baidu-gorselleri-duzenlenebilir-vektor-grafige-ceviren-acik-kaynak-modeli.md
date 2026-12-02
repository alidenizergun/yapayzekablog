---
title: "Baidu, görselleri düzenlenebilir vektör grafiğe çeviren açık kaynak modeli yayımladı"
spot: "Baidu, DeepSeek-OCR üzerine kurulu Unlimited-SVG modelini açık kaynak olarak yayımladı. Model fotoğraf, ekran görüntüsü ve çizimleri SVG koduna çeviriyor."
category: modeller
tags: ["Baidu", "AçıkKaynak", "SVG", "DeepSeek"]
date: 2026-12-02T09:01:54+03:00
image: modeller
popularity: 35
brand: baidu
imageQuery: "graphic designer drawing tablet"
whyItMatters: "Açık lisanslı bir modelin görselleri doğrudan düzenlenebilir vektöre çevirmesi, tasarım ve teknik çizim iş akışlarında elle yeniden çizme ihtiyacını azaltabilir."
keyPoints:
  - "Unlimited-SVG, görselleri düzenlenebilir SVG koduna çeviriyor."
  - "Model DeepSeek-OCR üzerine kurulu ve MIT lisansıyla açık."
  - "Yaklaşık 3 milyar parametreli; token başına yaklaşık 500 milyonu etkin."
byNumbers:
  - value: "yaklaşık 3 milyar"
    label: "Toplam parametre"
  - value: "yaklaşık 500 milyon"
    label: "Token başına etkin parametre"
  - value: "1.024"
    label: "2.048 × 2.048 girdiden üretilen görsel token"
photo:
  id: "gxGtqG5ul2g"
  url: "https://images.unsplash.com/photo-1502404679462-d669245fc482?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTB8fGdyYXBoaWMlMjBkZXNpZ25lciUyMGRyYXdpbmclMjB0YWJsZXR8ZW58MXwwfHx8MTc5NjE5MTQ0Mnww&ixlib=rb-4.1.0"
  alt: "black iPad"
  author: "Dose Media"
  authorUrl: "https://unsplash.com/@dose"
  link: "https://unsplash.com/photos/black-ipad-gxGtqG5ul2g"
photo2:
  id: "6CZFDHfG6WY"
  url: "https://images.unsplash.com/photo-1710855253027-8da61120b719?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTN8fGdyYXBoaWMlMjBkZXNpZ25lciUyMGRyYXdpbmclMjB0YWJsZXR8ZW58MXwwfHx8MTc5NjE5MTQ0Mnww&ixlib=rb-4.1.0"
  alt: "a hand holding a pen over a computer keyboard"
  author: "Jakub Żerdzicki"
  authorUrl: "https://unsplash.com/@jakubzerdzicki"
  link: "https://unsplash.com/photos/a-hand-holding-a-pen-over-a-computer-keyboard-6CZFDHfG6WY"
sources:
  - title: "Baidu opens image-to-vector model built on DeepSeek-OCR"
    url: "https://technode.com/2026/12/02/baidu-opens-image-to-vector-model-built-on-deepseek-ocr/"
    publisher: "TechNode"
---

Baidu, görselleri düzenlenebilir vektör grafiklere dönüştüren Unlimited-SVG adlı açık kaynak modeli yayımladı. Model, DeepSeek-OCR temel alınarak geliştirildi. Haberi 2 Aralık'ta TechNode aktardı.

Modelin hedefi arasında fotoğraflar, ekran görüntüleri, kat planları, mekanik çizimler ve makalelerdeki diyagramlar var. Klasik bir görsel üreticiden farklı olarak çıktısı SVG kodu; böylece grafik kalite kaybı olmadan yeniden boyutlandırılabiliyor, metin, çizgi ve şekiller ayrı ayrı düzenlenebiliyor.

Model, uzman karışımı (mixture-of-experts) mimarisine sahip; yaklaşık 3 milyar parametreli ve her token için yaklaşık 500 milyon parametre etkinleşiyor. Görsel kodlayıcı 2.048 × 2.048 piksellik girdiyi 1.024 görsel token'a sıkıştırıyor. Baidu, küçük metinlerin ve ince geometrik ayrıntıların uzun SVG dizileri üretilirken korunması için tasarlandığını söylüyor.

Model MIT lisansıyla yayımlandı ve Transformers ile vLLM üzerinden yerel olarak çalıştırılabiliyor.
