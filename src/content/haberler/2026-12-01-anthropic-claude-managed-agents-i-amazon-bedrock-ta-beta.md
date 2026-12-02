---
title: "Anthropic, Claude Managed Agents'ı Amazon Bedrock'ta beta olarak açtı"
spot: "Anthropic'in yönettiği ajan altyapısı Claude Managed Agents, Amazon Bedrock'ta beta olarak kullanıma girdi. Hizmeti AWS işletiyor ve faturalandırıyor, erişim AWS IAM ile denetleniyor."
category: ajanlar
tags: ["Anthropic", "AmazonBedrock", "YapayZekaAjanları"]
date: 2026-12-01T23:03:06+03:00
image: altyapi
popularity: 50
brand: anthropic
imageQuery: "cloud data center server racks"
whyItMatters: "Kurumlar, Claude tabanlı ajanları mevcut AWS erişim, günlükleme ve faturalama düzenleri içinde çalıştırabilecek. Veri saklama sınırlamaları ise hassas verilerle çalışanlar için seçimi belirleyecek."
keyPoints:
  - "Claude Managed Agents, Amazon Bedrock'ta beta olarak başladı."
  - "AWS hizmeti işletiyor ve faturalıyor; erişim IAM ile denetleniyor."
  - "Hizmet sıfır veri saklama kapsamında değil, HIPAA sözleşmesi de yok."
byNumbers:
  - value: "1 Aralık 2026"
    label: "Bedrock beta lansmanı"
  - value: "12 Kasım 2026"
    label: "Kendi sunucuda çalışan sürümün çıkışı"
photo:
  id: "pixabay-2946152"
  url: "/foto/px-2946152"
  alt: "cloud, data, technology, server, disk space"
  author: "wige"
  authorUrl: "https://pixabay.com/users/wige-1579892/"
  link: "https://pixabay.com/photos/cloud-data-technology-server-2946152/"
  source: "pixabay"
photo2:
  id: "pixabay-1235959"
  url: "/foto/px-1235959"
  alt: "server, cloud, development, business, network"
  author: "ColossusCloud"
  authorUrl: "https://pixabay.com/users/ColossusCloud-2086276/"
  link: "https://pixabay.com/photos/server-cloud-development-business-1235959/"
  source: "pixabay"
sources:
  - title: "Anthropic Launches Claude Managed Agents Beta on Amazon Bedrock"
    url: "https://www.unite.ai/anthropic-launches-claude-managed-agents-beta-on-amazon-bedrock/"
    publisher: "Unite.AI"
---

Anthropic, Claude Managed Agents'ı 1 Aralık 2026'da Amazon Bedrock'ta beta olarak kullanıma açtı. Unite.AI'ın haberine göre hizmet, Anthropic'in yönetilen ajan altyapısını Bedrock'un AWS işletim modeliyle sunuyor. Böylece geliştiriciler, Claude'un araç kullanma döngüsünü ve çevresindeki çalışma ortamını Messages API üzerinden kendileri kurmak zorunda kalmıyor. Hizmet, dakikalar ya da saatler süren çok adımlı, eşzamansız işleri hedefliyor.

Hizmeti AWS işletiyor ve kullanımı faturalandırıyor. Erişim AWS IAM ile denetleniyor; istekler müşterinin AWS kimlik bilgileriyle imzalanıyor. Araçlar müşteri tarafında, yani müşterinin AWS hesabında ya da kendi makinesinde çalışıyor. Bunun için müşterinin hesabındaki Amazon Bedrock AgentCore Runtime kullanılabiliyor ve her oturum ayrı bir kapsayıcıda çalışıyor. Amazon EventBridge ise ajan çalıştırmalarını zamanlayabiliyor.

Kullanım için `managed-agents-2026-04-01` beta başlığı gerekiyor. Hizmet ABD, Kanada, Avrupa, Asya-Pasifik ve Güney Amerika'daki çeşitli bölgelerde sunuluyor; Avrupa'da Frankfurt, Stockholm, İrlanda ve Londra listede. Oturumlar duraklatıldıktan sonra sürdürülebiliyor; konuşma geçmişi, sanal alan durumu ve çıktılar sunucu tarafında saklanıyor.

Sınırlamalar da var: Hizmet sıfır veri saklama (ZDR) kapsamına girmiyor; bunun için verilerin müşteride tutulduğu, 12 Kasım 2026'da duyurulan kendi sunucusunda çalıştırılan sürüm öneriliyor. HIPAA iş ortaklığı sözleşmesi kapsamı da Managed Agents'ın hiçbir alt özelliğinde yok.
