---
title: "AWS ve Nvidia, Vera Rubin tabanlı Amazon EC2 sunucularını genel kullanıma açtı"
spot: "Amazon EC2'nin Vera Rubin NVL72 sistemleriyle çalışan P7 UltraServer'ları ve Rubin GPU'lu P7-Rubin sunucuları genel kullanıma açıldı. Nvidia, önceki nesle göre 2,3 ile 2,6 kat GPU hesaplama gücü artışı vaat ediyor."
category: donanim
tags: ["Nvidia", "AWS", "VeraRubin", "EC2"]
date: 2026-12-01T22:01:59+03:00
image: altyapi
popularity: 45
brand: nvidia
imageQuery: "data center server racks"
whyItMatters: "Yeni nesil Nvidia GPU'larına bulut üzerinden erişim genel kullanıma açıldı; şirketler donanım satın almadan büyük model eğitimi ve çıkarımı için kullanabilecek. Performans rakamları Nvidia'nın kendi açıklamalarına dayanıyor."
keyPoints:
  - "P7-VeraRubin UltraServer'ları ve P7-Rubin sunucuları Amazon EC2'de genel kullanıma açıldı."
  - "Nvidia, önceki nesle göre 2,3 ile 2,6 kat GPU hesaplama gücü artışı vaat ediyor."
  - "Nvidia'nın ilk karşılaştırmalarında Amazon Ergo, GB300'e göre 10 kat performans gösterdi."
byNumbers:
  - value: "2,3 kat"
    label: "P7-VeraRubin'in P6e-GB300'e göre GPU hesaplama gücü"
  - value: "2,6 kat"
    label: "P7-Rubin'in P6-B300'e göre GPU hesaplama gücü"
  - value: "10 kat"
    label: "Ergo'nun Vera Rubin'deki performans artışı"
photo:
  id: "tebFqdANuxs"
  url: "https://images.unsplash.com/photo-1507333199169-84fd735371fb?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTR8fGRhdGElMjBjZW50ZXIlMjBzZXJ2ZXIlMjByYWNrc3xlbnwxfDB8fHwxNzk2MTQxMDk3fDA&ixlib=rb-4.1.0"
  alt: "a close up of a bunch of wires in a rack"
  author: "imgix"
  authorUrl: "https://unsplash.com/@imgix"
  link: "https://unsplash.com/photos/a-close-up-of-a-bunch-of-wires-in-a-rack-tebFqdANuxs"
photo2:
  id: "7hR3FrFs4Q0"
  url: "https://images.unsplash.com/photo-1672307613484-3254a04651fd?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8Nnx8Y29tcHV0ZXIlMjBjaGlwJTIwc2VtaWNvbmR1Y3RvcnxlbnwxfDB8fHwxNzk2MTUxODc5fDA&ixlib=rb-4.1.0"
  alt: "a close up of a pattern of small squares"
  author: "Maxence Pira"
  authorUrl: "https://unsplash.com/@maxence_pira"
  link: "https://unsplash.com/photos/a-close-up-of-a-pattern-of-small-squares-7hR3FrFs4Q0"
sources:
  - title: "NVIDIA and AWS Bring Vera Rubin to General Availability on Amazon EC2, Advancing Agentic and Physical AI"
    url: "https://blogs.nvidia.com/blog/aws-vera-rubin-general-availability-amazon-ec2-agentic-physical-ai/"
    publisher: "NVIDIA"
---

Nvidia ve Amazon Web Services (AWS), 1 Aralık'ta AWS re:Invent etkinliğinde Nvidia Vera Rubin platformuyla çalışan Amazon EC2 P7 UltraServer'larının ve sunucularının genel kullanıma açıldığını duyurdu. Kapsamda Vera Rubin NVL72 sistemlerine dayanan P7-VeraRubin UltraServer'ları ile Rubin GPU'lu P7-Rubin sunucuları var.

Nvidia'ya göre P7-VeraRubin UltraServer'ları önceki nesil P6e-GB300 UltraServer'larına kıyasla 2,3 kat, P7-Rubin sunucuları ise P6-B300 sunucularına kıyasla 2,6 kat GPU hesaplama gücü sunuyor. Sunucular yaklaşık 1 trilyon parametreye kadar modelleri ve pekiştirmeli öğrenmeyle son eğitimi destekliyor. Nvidia'nın ilk karşılaştırmalarında Amazon'un yeni açık ağırlıklı modeli Ergo, Vera Rubin üzerinde GB300'e göre 10 kat performans gösterdi.

Duyuruda yazılım tarafında da adımlar var: Amazon SageMaker HyperPod Inference artık Nvidia Dynamo'yu destekliyor, Nemotron 3.5 Super VL ise Amazon SageMaker JumpStart üzerinden kullanılabiliyor. 

Müşteriler arasında Datadog, kendi modelleri Toto ve Scout'un eğitimi ve çıkarımı için Vera Rubin kullanıyor. Salesforce, Dynamo'nun çoklu GPU kullanımını ve gecikme öngörülebilirliğini iyileştirmesini bekliyor. Yazıda sunucuların GPU sayıları ve hangi AWS bölgelerinde bulunacağı belirtilmiyor.
