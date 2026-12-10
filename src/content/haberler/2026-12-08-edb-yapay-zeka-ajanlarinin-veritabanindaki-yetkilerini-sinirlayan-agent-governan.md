---
title: "EDB, yapay zeka ajanlarının veritabanındaki yetkilerini sınırlayan Agent Governance'ı kullanıma açtı"
spot: "EnterpriseDB, ajanın kimliğini ve bildirdiği görevi izin verilen araçlara bağlayan Agent Governance özelliğini EDB Postgres AI içinde genel kullanıma açtığını 8 Aralık'ta duyurdu."
category: ajanlar
tags: ["EDB", "Postgres", "YapayZekaAjanları", "Güvenlik"]
date: 2026-12-08T18:23:58+03:00
image: guvenlik
popularity: 22
imageQuery: "database server room"
whyItMatters: "Ajanlar şirket verisine doğrudan eriştikçe izinlerin uygulama katmanı yerine veritabanında denetlenmesi önem kazanıyor; ancak sunulan karşılaştırma EDB'nin sipariş ettiği bir rapora dayanıyor."
keyPoints:
  - "Agent Governance, EDB Postgres AI içinde genel kullanıma açıldı."
  - "Ajanın kimliği, amacı ve izin kararı aynı işlemde kaydediliyor."
  - "Yüzde 95,1 ile 95,2 alan rakiplere karşı sonuçlar EDB'nin sipariş ettiği testten geliyor."
format: kisa
byNumbers:
  - value: "806/806"
    label: "EDB'nin testte doğru verdiği yönetişim kararı"
  - value: "yüzde 48,3"
    label: "MongoDB Atlas'ın testteki puanı"
photo:
  id: "pixabay-1641937"
  url: "/foto/px-1641937"
  alt: "information, data, disk, server, database"
  author: "FreePhotosART"
  authorUrl: "https://pixabay.com/users/FreePhotosART-3184606/"
  link: "https://pixabay.com/photos/information-data-disk-server-1641937/"
  source: "pixabay"
photo2:
  id: "pixabay-4266403"
  url: "/foto/px-4266403"
  alt: "datacenter, computer, data, firewall, network"
  author: "rosh8111"
  authorUrl: "https://pixabay.com/users/rosh8111-6433792/"
  link: "https://pixabay.com/photos/datacenter-computer-data-firewall-4266403/"
  source: "pixabay"
sources:
  - title: "EDB Makes Agent Governance Generally Available in Postgres AI"
    url: "https://www.unite.ai/edb-makes-agent-governance-generally-available-in-postgres-ai/"
    publisher: "Unite.AI"
---

Veritabanı şirketi EnterpriseDB (EDB), Agent Governance özelliğinin EDB Postgres AI (PG AI) içinde genel kullanıma açıldığını 8 Aralık 2026'da duyurdu. Özellik, bir yapay zeka ajanının kimliğini ve bildirdiği görevi, kullanabileceği izin ve araçlara bağlıyor; bu izinleri Postgres'in içinde uyguluyor. Örneğin bir hasar ajanına hasar kaydı açma izni verilirken kaydı kapatma aracı verilmeyebiliyor.

Postgres'e ulaşan işlemlerde PG AI, ajanın kimliğini, bildirdiği amacı ve izin ya da ret kararını aynı işlem içinde kaydediyor. Bir panel, izinleri aşmaya yönelik tekrarlanan denemeleri işaretliyor.

EDB'nin sipariş ettiği bir kıyaslama raporuna göre EDB'nin test ettiği yapılandırma 806 yönetişim kararının 806'sında doğru sonuç verdi. Diğer Postgres platformları yüzde 95,1 ile yüzde 95,2 arasında, MongoDB Atlas ise yüzde 48,3 puan aldı. Testi McKnight Consulting Group tasarladı, EDB ise raporu sipariş edip kendi yapılandırmasını seçti. Test, EDB'nin yerel çalışma zamanı ve veritabanı denetimlerini diğer platformlardaki basit bir ajanla karşılaştırdığı için birebir eşdeğer bir karşılaştırma değil.

Duyuruda ayrıca, Vakamo'nun Apache Iceberg kataloğu Lakekeeper'ın kurumsal sürümü Lakekeeper+ teknoloji önizlemesi olarak yer aldı. Analytics Accelerator kullanan PG AI müşterilerine ayrıca satılmadan sunuluyor ve tablo erişimini vermeden önce Cedar politikalarını değerlendiriyor.
