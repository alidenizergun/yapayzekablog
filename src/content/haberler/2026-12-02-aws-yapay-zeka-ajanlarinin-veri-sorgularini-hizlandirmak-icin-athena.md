---
title: "AWS, yapay zeka ajanlarının veri sorgularını hızlandırmak için Athena'ya DuckDB'yi ekledi"
spot: "Amazon Web Services, S3'teki veriyi sorgulayan Athena hizmetine açık kaynak DuckDB motorunu ekledi. AWS, sorguların iki kata kadar hızlandığını ve büyük sorgularda maliyetin yarıya kadar düştüğünü söylüyor."
category: araclar
tags: ["AWS", "DuckDB", "Athena", "YapayZekaAjanları"]
date: 2026-12-02T13:01:39+03:00
image: altyapi
popularity: 25
brand: amazon
imageQuery: "server room data center"
whyItMatters: "Yapay zeka ajanlarının veri tabanlarına yaptığı yoğun sorgu yükü, bulut şirketlerini sorgu motorlarını bu kullanıma göre yeniden düzenlemeye itiyor."
keyPoints:
  - "AWS, Athena'ya açık kaynak DuckDB motorunu ekledi; özellik önizlemede."
  - "AWS'ye göre sorgular iki kata kadar hızlı, büyük sorgularda maliyet yüzde 50'ye kadar düşük."
  - "DuckDB Scales 2027'de genel kullanımla birlikte açık kaynak yapılacak."
format: kisa
whatsNext: "AWS, DuckDB Scales'i açık kaynak yapmayı DuckDB destekli Athena'nın 2027'deki genel kullanıma açılışıyla birlikte planlıyor."
photo:
  id: "pixabay-3092486"
  url: "/foto/px-3092486"
  alt: "technology, industry, big data, cpu, circuit board"
  author: "jplenio"
  authorUrl: "https://pixabay.com/users/jplenio-7645255/"
  link: "https://pixabay.com/photos/technology-industry-big-data-cpu-3092486/"
  source: "pixabay"
photo2:
  id: "pixabay-1331259"
  url: "/foto/px-1331259"
  alt: "stress, programmer, developer, ibm, retro"
  author: "andreas160578"
  authorUrl: "https://pixabay.com/users/andreas160578-2383079/"
  link: "https://pixabay.com/photos/stress-programmer-developer-ibm-1331259/"
  source: "pixabay"
sources:
  - title: "AWS Turns to DuckDB to Speed Up Data Queries for AI Agents"
    url: "https://analyticsindiamag.com/ai-news/aws-turns-to-duckdb-to-speed-up-data-queries-for-ai-agents"
    publisher: "Analytics India Magazine"
---

Amazon Web Services (AWS), Amazon S3'teki veriyi sorgulamak için kullanılan Athena hizmetine açık kaynak DuckDB motorunu entegre etti. Amaç, yapay zeka ajanlarının yaptığı sorguları hızlandırmak ve ucuzlatmak. AWS'ye göre ajanlar klasik kullanıcılardan farklı çalışıyor: aynı anda çok sayıda sorgu çalıştırıyor ve tek tek sonuçların peşine düşüyor.

AWS'nin kendi rakamlarına göre DuckDB destekli Athena sorguları, Athena motor sürümü 3'e göre iki kata kadar hızlı. 100 GB ve üzeri veri içeren sorgularda maliyet yüzde 50'ye kadar düşebiliyor. AWS bu kazancı, rutin sorguların tek bir sunucuda çalışmasına bağlıyor.

DuckDB destekli Athena önizlemede; kullanıcılar ayrı bir veritabanı altyapısı kurmadan S3 verisini sorgulayabiliyor. Bir sorguyu birden çok DuckDB sunucusuna yayan DuckDB Scales eklentisi de önizlemede. AWS, onlarca terabaytlık veri kümelerinin saniyeler içinde işlenebileceğini söylüyor.

AWS, 2027'de DuckDB destekli Athena'nın genel kullanıma açılmasıyla birlikte DuckDB Scales'i açık kaynak yapmayı planlıyor. DuckDB ayrıca Amazon EMR'de mevcut araçların yanında çalışacak ve Amazon Redshift'e doğrudan entegre edilecek.
