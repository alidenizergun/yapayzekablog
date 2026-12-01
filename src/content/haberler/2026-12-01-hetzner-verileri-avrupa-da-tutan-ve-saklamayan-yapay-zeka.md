---
title: "Hetzner, verileri Avrupa'da tutan ve saklamayan yapay zeka API'sini ticari olarak başlattı"
spot: "Alman bulut şirketi Hetzner, ağustosta deneme olarak açtığı Inference API'yi dört açık ağırlıklı modelle ticari ürüne dönüştürdü. İstekler yalnızca Avrupa'daki veri merkezlerinde işleniyor ve kalıcı olarak saklanmıyor."
category: platformlar
tags: ["Hetzner", "API", "VeriGizliliği"]
date: 2026-12-01T13:03:29+03:00
image: altyapi
popularity: 42
imageQuery: "data center server racks"
whyItMatters: "Verilerin Avrupa dışına çıkmaması ve saklanmaması gereken kurumlar için, ABD'li büyük sağlayıcılara alternatif ve ucuz bir seçenek ortaya çıktı. Kapasite sorunlarının ticari sürümde giderilip giderilmediği kullanımla görülecek."
keyPoints:
  - "Hetzner Inference API dört açık ağırlıklı modelle ticari olarak başladı."
  - "İstekler yalnızca Avrupa'da işleniyor, kalıcı saklanmıyor ve eğitimde kullanılmıyor."
  - "Uç noktalar OpenAI ve Anthropic API'leriyle uyumlu."
byNumbers:
  - value: "0,63 avro"
    label: "GLM 5.3 için milyon token başına girdi ücreti"
  - value: "0,10 avro"
    label: "GLM 5.3 Flash için milyon token başına girdi ücreti"
  - value: "10 avro"
    label: "Varsayılan aylık harcama sınırı"
  - value: "100"
    label: "Model başına dakikalık başlangıç istek sınırı"
photo:
  id: "pixabay-838384"
  url: "/foto/px-838384"
  alt: "it, server, server cabinet, network, cable"
  author: "blickpixel"
  authorUrl: "https://pixabay.com/users/blickpixel-52945/"
  link: "https://pixabay.com/photos/it-server-server-cabinet-network-838384/"
  source: "pixabay"
photo2:
  id: "pixabay-2546330"
  url: "/foto/px-2546330"
  alt: "server, network, computer, computer science, it"
  author: "frabre"
  authorUrl: "https://pixabay.com/users/frabre-18391/"
  link: "https://pixabay.com/photos/server-network-computer-2546330/"
  source: "pixabay"
sources:
  - title: "Hetzner Launches EU-Hosted Inference API With Zero Data Retention"
    url: "https://www.unite.ai/hetzner-launches-eu-hosted-inference-api-with-zero-data-retention/"
    publisher: "Unite.AI"
---

Hetzner, 1 Aralık'ta Inference API'sinin ağustostaki deneme aşamasından çıkıp ticari ürün haline geldiğini duyurdu. Hizmet dört açık ağırlıklı modelle başlıyor: GLM 5.3, GLM 5.3 Flash, Aleph Alpha'nın Kolibri 1 modeli ve metin gömme (embedding) modeli BGE M3.

İstekler yalnızca Hetzner'in Avrupa'daki veri merkezlerinde işleniyor. Şirket istem ve yanıtları kalıcı olarak saklamıyor ve model eğitiminde kullanmıyor; bu politika tüm müşteriler için geçerli ve ayarlanamıyor. Hetzner, işlemenin GDPR'ye uygun olduğunu ve bilgi güvenliği yönetim sisteminin ISO/IEC 27001:2022 sertifikalı olduğunu belirtiyor.

Fiyatlandırma kullanıma göre ve sabit ücret yok. Bir milyon token için KDV hariç girdi ücreti GLM 5.3'te 0,63 avro, GLM 5.3 Flash'ta 0,10 avro, Kolibri 1'de 0,07 avro. Çıktı ücreti sırasıyla 2,52, 0,40 ve 0,28 avro. Her API anahtarı için aylık harcama sınırı varsayılan olarak 10 avro; her anahtar başlangıçta model başına dakikada 100 isteğe izin veriyor.

Uç noktalar OpenAI ve Anthropic API'leriyle uyumlu; mevcut uygulamaların temel adres ve anahtar değiştirilerek taşınabileceği belirtiliyor, ancak /v1/completions ve /v1/batches uç noktaları kullanılamıyor. Önceki yanıtlar geri alınamadığı için uygulamaların konuşma geçmişini her istekte yeniden göndermesi gerekiyor.

Unite.AI'ın aktardığına göre Hetzner'in mühendislik incelemesi, ağustos denemesinin ikinci gününde 99. yüzdelik ilk token süresinin neredeyse 10 dakikaya çıktığını ve API'nin bazen kullanılamaz hale geldiğini bildiriyor; bir hafta sonra büyük modeller durdurulmuştu.
