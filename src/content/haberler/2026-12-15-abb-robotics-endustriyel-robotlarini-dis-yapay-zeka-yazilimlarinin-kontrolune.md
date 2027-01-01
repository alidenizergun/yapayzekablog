---
title: "ABB Robotics, endüstriyel robotlarını dış yapay zeka yazılımlarının kontrolüne açtı"
spot: "ABB Robotics, harici yazılımların OmniCore robotlarını kontrol etmesini ve hareket verisi kaydetmesini sağlayan OmniCore RobotDriver kütüphanesini duyurdu. Veriler yapay zeka modellerinin eğitiminde kullanılabilecek."
category: ajanlar
tags: ["ABB", "Robotik", "FizikselYapayZeka"]
date: 2026-12-15T08:02:14+03:00
image: modeller
popularity: 30
imageQuery: "industrial robot arm factory"
whyItMatters: "Robot üreticileri, temel model geliştiricilerinin kendi yapay zeka yazılımlarını gerçek robotlarda denemesini ve eğitim verisi toplamasını kolaylaştırıyor."
keyPoints:
  - "ABB, OmniCore robotlarını harici yazılımların kontrolüne açan RobotDriver'ı duyurdu."
  - "Kütüphane hareket verisini yapay zeka eğitimi için kaydedebiliyor."
  - "Özellik yalnızca RobotWare 8 ve EGMC seçeneğiyle çalışıyor."
photo:
  id: "jNusPRt3Sk8"
  url: "https://images.unsplash.com/photo-1797953780129-bc5464d55819?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTB8fGluZHVzdHJpYWwlMjByb2JvdCUyMGFybSUyMGZhY3Rvcnl8ZW58MXwwfHx8MTc5ODgxNDA0N3ww&ixlib=rb-4.1.0"
  alt: "Two robotic arms working on a car door panel inside a fenced industrial factory"
  author: "Andreas Conrad FrontRowSociety"
  authorUrl: "https://unsplash.com/@frontrowsociety_net"
  link: "https://unsplash.com/photos/robotic-arms-in-car-factory-jNusPRt3Sk8"
sources:
  - title: "ABB Robotics Opens OmniCore Robots to AI Control and Model Training"
    url: "https://www.unite.ai/abb-robotics-opens-omnicore-robots-to-ai-control-and-model-training/"
    publisher: "Unite.AI"
---

ABB Robotics, OmniCore RobotDriver adlı bir istemci kütüphanesini kullanıma sundu. Kütüphane, harici yazılımların desteklenen OmniCore endüstriyel robotlarını ve işbirlikçi robotları (cobot) kontrol etmesine, ayrıca hareket verisi kaydetmesine olanak tanıyor. Ürün Zürih'te duyuruldu.

Kütüphane C++ ve Python arayüzleri ile resmi bir ROS 2 sürücüsü sunuyor. Python arayüzü, ajan tabanlı yapay zeka araçları üzerinden doğal dildeki görevleri robot komutlarına çevirebiliyor; bu ajanlar robotu izleyebiliyor, zamanlayabiliyor ve komut gönderebiliyor. Hareketi yine robot denetleyicisi yürütüyor.

Üç kontrol modu var. Komut Akışı modunda harici yazılım, RAPID programı yerine bir hareket komutu dizisi üretiyor. Konum Yönlendirme modu, 4 ms örnekleme hızıyla düşük gecikmeli kontrol veriyor. Konum Akışı modu ise eklem konumları, hızları ve torkları için zaman damgalı geri bildirim sağlıyor; ABB bu yüksek frekanslı verinin yapay zeka eğitimi için gerçek dünya hareket verisi olarak kaydedilebileceğini belirtiyor.

Özellik EGMC RobotWare seçeneğini gerektiriyor ve yalnızca RobotWare 8'de destekleniyor. ABB, komutların, konum geri bildiriminin ve iletişim zaman aşımlarının güvenlik işlevi sayılamayacağını, bağımsız ve güvenlik dereceli koruma gerektiğini vurguluyor. Şirket sürümün yeni olduğunu, işlevlerin ve sınırlamaların değişebileceğini de ekliyor.
