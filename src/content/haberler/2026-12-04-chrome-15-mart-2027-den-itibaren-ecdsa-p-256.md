---
title: "Chrome, 15 Mart 2027'den itibaren ECDSA P-256 kullanan sertifika zincirlerine güvenmeyecek"
spot: "Google, Chrome'un 15 Mart 2027'den itibaren kök veya ara sertifikasında ECDSA P-256 anahtarı kullanan zincirlere güvenmeyeceğini duyurdu. Etkilenen sitelerin ziyaretçileri tam sayfa uyarı görecek."
category: guvenlik
tags: ["Google", "Chrome", "KuantumSonrasıŞifreleme", "Güvenlik"]
date: 2026-12-04T16:03:42+03:00
image: guvenlik
popularity: 45
brand: google
imageQuery: "padlock circuit board"
photo:
  id: "4Tu-sIOXeA0"
  url: "https://images.unsplash.com/photo-1614064745560-e556fef374b0?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8OHx8cGFkbG9jayUyMGNpcmN1aXQlMjBib2FyZHxlbnwxfDB8fHwxNzk2Mzg5MzkwfDA&ixlib=rb-4.1.0"
  alt: "two pink padlock on pink surface"
  author: "FlyD"
  authorUrl: "https://unsplash.com/@flyd2069"
  link: "https://unsplash.com/photos/two-pink-padlock-on-pink-surface-4Tu-sIOXeA0"
photo2:
  id: "AIYpvHrwrfQ"
  url: "https://images.unsplash.com/photo-1761422458790-6096feb000d0?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTR8fHBhZGxvY2slMjBjaXJjdWl0JTIwYm9hcmR8ZW58MXwwfHx8MTc5NjM4OTM5MHww&ixlib=rb-4.1.0"
  alt: "Padlock and chain on a warning sign"
  author: "Andy Kennedy"
  authorUrl: "https://unsplash.com/@packetdiscards"
  link: "https://unsplash.com/photos/padlock-and-chain-on-a-warning-sign-AIYpvHrwrfQ"
whyItMatters: "Site sahipleri, 15 Mart 2027'den önce sertifika zincirlerini kontrol etmezse ziyaretçilerini tam sayfa uyarıyla karşılayabilir. Adım, kuantum sonrası şifrelemeye geçişin takvimini belirginleştiriyor."
keyPoints:
  - "Chrome, 15 Mart 2027'den itibaren ECDSA P-256 anahtarlı kök veya ara sertifika zincirlerine güvenmeyecek."
  - "Etkilenen sitelerin ziyaretçileri Chrome'da tam sayfa uyarı görecek."
  - "Google, kuantum sonrası şifrelemeye geçişi hızlandırmak istiyor."
whatsNext: "Değişiklik 15 Mart 2027'de devreye girecek."
byNumbers:
  - value: "15 Mart 2027"
    label: "Chrome'un zincirlere güvenmeyi bırakacağı tarih"
  - value: "2029'dan 2027'ye"
    label: "Cloudflare'in geçiş takvimindeki değişiklik"
sources:
  - title: "Google is forcing websites to upgrade their encryption by March 2027 or face full-screen Chrome warnings"
    url: "https://the-decoder.com/google-is-forcing-websites-to-upgrade-their-encryption-by-march-2027-or-face-full-screen-chrome-warnings/"
    publisher: "The Decoder"
---

Google, Chrome tarayıcısının 15 Mart 2027'den itibaren kök veya ara sertifikasında ECDSA P-256 anahtarı kullanan sertifika zincirlerine güvenmeyi bırakacağını açıkladı. Bu zincirleri kullanan sitelere giren Chrome kullanıcıları tam sayfa bir uyarıyla karşılaşacak.

Google, değişikliğin kuantum sonrası şifrelemeye (post-quantum cryptography) geçişi hızlandıracağını söylüyor. Site işletmecilerine sunucu anahtarlarını değiştirmeleri, mümkünse CNSA 1.0 standardına uyan bir zincir kullanmaları ve karma ML-KEM anahtar değişimine geçmeleri öneriliyor.

Chrome tarafında ise kuantum güvenli Merkle Tree Certificates üzerinde çalışılıyor; bunların 2027 başında hazır olması hedefleniyor ve uyumluluk testleri şimdiden sürüyor.

The Decoder, ABD'de NSA, CISA ve ONCD'nin, şirketlerin yapay zeka modellerinin karmaşık matematik problemlerini çözebildiğini bildirmesinin ardından, yapay zekanın güncel şifreleme sistemlerini riske atabileceği konusunda uyardığını aktarıyor. Almanya'nın BSI kurumu da kuantum güvenli şifrelemeye hızlı geçiş çağrısı yaptı. Aralarında Google, OpenAI ve Microsoft'un da bulunduğu dokuz teknoloji şirketi bu çabayı destekliyor. Cloudflare ise kendi geçiş takvimini 2029'dan 2027'ye çekti.

Bir sitenin etkilenip etkilenmediğini görmek için masaüstü Chrome'da adres çubuğunun solundaki site bilgisi simgesinden sertifika ayrıntılarına bakılabiliyor. Ara ve kök sertifikalarda "prime256v1", "secp256r1" veya "P-256" eğrisine sahip bir EC anahtarı varsa site etkileniyor. Etkilenen siteler, sertifika otoritesinden veya barındırma sağlayıcısından Chrome'un güvenmeye devam edeceği bir zincir isteyebilir.
