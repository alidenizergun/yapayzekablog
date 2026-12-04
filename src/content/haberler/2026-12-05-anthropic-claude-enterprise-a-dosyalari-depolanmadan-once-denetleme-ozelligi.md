---
title: "Anthropic, Claude Enterprise'a dosyaları depolanmadan önce denetleme özelliği ekledi"
spot: "Anthropic, Claude Enterprise'da kurumların claude.ai'a yüklenen dosyaları Claude saklamadan önce kendi güvenlik sunucusunda onaylayıp reddedebilmesini sağlayan dosya denetimini beta olarak açtı."
category: guvenlik
tags: ["Anthropic", "Claude", "Kurumsal", "VeriGüvenliği"]
date: 2026-12-05T00:03:29+03:00
image: guvenlik
popularity: 30
brand: claude
imageQuery: "security server room"
whyItMatters: "Dosya denetimi, kurumların hassas belgelerin Claude'a hiç ulaşmadan engellenmesini sağlıyor; ancak metin olarak eklenen içerik kapsam dışı kaldığı için tek başına yeterli bir önlem değil."
keyPoints:
  - "Dosya denetimi Claude Enterprise'da beta olarak açıldı ve varsayılan olarak kapalı."
  - "Kurumun güvenlik sunucusu, yüklenen dosyayı Claude saklamadan önce reddedebiliyor."
  - "Düz metin olarak mesaja eklenen kod ve metin içeriği denetimden geçmeyebiliyor."
photo:
  id: "pixabay-838379"
  url: "/foto/px-838379"
  alt: "it, server, server cabinet, network, cable"
  author: "blickpixel"
  authorUrl: "https://pixabay.com/users/blickpixel-52945/"
  link: "https://pixabay.com/photos/it-server-server-cabinet-network-838379/"
  source: "pixabay"
photo2:
  id: "pixabay-2502954"
  url: "/foto/px-2502954"
  alt: "matrix, earth, global, international, space"
  author: "geralt"
  authorUrl: "https://pixabay.com/users/geralt-9301/"
  link: "https://pixabay.com/photos/matrix-earth-global-international-2502954/"
  source: "pixabay"
sources:
  - title: "Anthropic Adds Pre-Storage File Checks to Claude Enterprise"
    url: "https://www.unite.ai/anthropic-adds-pre-storage-file-checks-to-claude-enterprise/"
    publisher: "Unite.AI"
---

Anthropic, 4 Aralık 2026'da Claude Enterprise'daki Inference hooks (çıkarım kancaları) özelliğine dosya denetimi ekledi. Beta olarak sunulan özellik, bir kurumun güvenlik sunucusunun claude.ai'a yüklenen bazı dosyaları Claude saklamadan önce reddetmesine olanak tanıyor.

Özellik varsayılan olarak kapalı. Kurum sahibinin Organization settings altındaki Data and privacy bölümünden Inference hooks ayarında "Check files" seçeneğini açması gerekiyor.

Çalışma biçimi şöyle: Dosya yüklendiğinde Anthropic önce hassasiyet etiketlerini okuyor, ardından dosyanın üst verilerini ve etiketlerini, üyenin kimliğini ve sohbet bilgisini içeren bir "dosya çerçevesini" kurumun ya da güvenlik sağlayıcısının işlettiği HTTPS sunucusuna gönderiyor. Sunucu "izin ver" derse yükleme normal sürüyor; "reddet" derse dosya ne saklanıyor ne de Claude'a iletiliyor. Dosyanın tamamı yalnızca "Send file content" seçeneği açıksa gönderiliyor. Kurumun belirlediği boyut sınırını aşan dosyalar çerçeve gönderilmeden reddediliyor.

Sunucuya ulaşılamazsa, hata dönerse ya da yanıt süresi aşılırsa kurumun seçtiği davranış uygulanıyor: istek engelleniyor ya da denetlenmeden devam ediyor. Yalnızca denetleme kaydı tutan gölge mod ile yüzdeye ve role göre kademeli uygulama da mevcut.

## Kapsam dışında kalanlar

Metin ve kod dosyalarının içeriği mesaja düz metin olarak eklenebildiği için bu içerik dosya denetiminden geçmeyebiliyor ve sunucu yanıt vermeden saklanabiliyor. Claude Code, Cowork, Files API ve HIPAA'ya hazır Enterprise planları da kapsam dışında. Anthropic, kasıtlı atlatmaların mümkün olduğunu belirtiyor ve istem ile araç çağrısı denetimlerinin açık tutulmasını öneriyor.
