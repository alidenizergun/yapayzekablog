---
title: "Cloudflare, yapay zeka destekli kodlamada gizli anahtarları korumak için Varlock'u satın aldı"
spot: "Cloudflare, ortam değişkenlerini ve gizli anahtarları yöneten açık kaynak araç Varlock'un ekibine katıldığını duyurdu. Araç, kodlama ajanlarının gizli bilgileri sızdırmadan çalışmasını amaçlıyor."
category: guvenlik
tags: ["Cloudflare", "Varlock", "KodlamaAjanları"]
date: 2026-12-02T20:01:29+03:00
image: guvenlik
popularity: 38
brand: cloudflare
imageQuery: "code on laptop screen"
whyItMatters: "Kodlama ajanları geliştiricinin ortamındaki gizli anahtarlara erişebildiği için sızıntı riski büyüyor. Cloudflare, bu sorunu bir açık kaynak standardı üzerinden çözmeyi hedefliyor."
deal:
  type: "Satın alma"
  company: "Cloudflare"
  counterparty: "Varlock"
keyPoints:
  - "Cloudflare, açık kaynak gizli anahtar yönetim aracı Varlock'u bünyesine kattı."
  - "Varlock MIT lisanslı ve tedarikçiden bağımsız kalacak."
format: kisa
photo:
  id: "YxSKnaiYpig"
  url: "https://images.unsplash.com/photo-1738255654134-1877cb984a8f?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTR8fGNvZGUlMjBvbiUyMGxhcHRvcCUyMHNjcmVlbnxlbnwxfDB8fHwxNzk2MjMxMTAwfDA&ixlib=rb-4.1.0"
  alt: "A computer screen with a bunch of code on it"
  author: "Jiří Navrátil"
  authorUrl: "https://unsplash.com/@stillwell_"
  link: "https://unsplash.com/photos/a-computer-screen-with-a-bunch-of-code-on-it-YxSKnaiYpig"
photo2:
  id: "JNz9bQD3Oio"
  url: "https://images.unsplash.com/photo-1542831371-32f555c86880?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTF8fGNvZGUlMjBvbiUyMGxhcHRvcCUyMHNjcmVlbnxlbnwxfDB8fHwxNzk2MjMxMTAwfDA&ixlib=rb-4.1.0"
  alt: "source code screengrab"
  author: "Florian Olivo"
  authorUrl: "https://unsplash.com/@florianolv"
  link: "https://unsplash.com/photos/source-code-screengrab-JNz9bQD3Oio"
sources:
  - title: "Cloudflare Acquires Varlock to Secure Secrets in AI Coding Workflows"
    url: "https://www.unite.ai/cloudflare-acquires-varlock-to-secure-secrets-in-ai-coding-workflows/"
    publisher: "Unite.AI"
---

Cloudflare, 2 Aralık'ta ortam değişkenlerini ve gizli anahtarları (secrets) yönetmek için geliştirilen açık kaynak araç Varlock'un şirkete katıldığını duyurdu. 

Varlock, eskiyen `.env.example` dosyalarının yerine Git'e eklenen bir `.env.schema` dosyası kullanıyor. Dosyadaki açıklama satırları değişkenlerin türünü ve kurallarını tanımlıyor; harici kasalardan ya da şifreli yerel dosyalardan gizli bilgi yüklenebiliyor. Cloudflare'e göre bu yaklaşım doğrulama, tür güvenliği ve gizli bilgi yüklemeyi tek yerde topluyor ve kodlama ajanlarının değişken değerlerini sızdırmadan çalışmasına olanak tanıyor.

Şirket, Varlock'un MIT lisanslı ve tedarikçiden bağımsız olarak geliştirilmeye devam edeceğini söylüyor. Ayrı bir barındırılan Varlock hizmetine gidecek emek ise Cloudflare Secrets Store ve geliştirici platformuna yönlendirilecek. Planlar arasında kimlik bilgisi aracılığı, OpenID Connect, bot kimliği, gizli bilgi üretimi ve yenilenmesi için makine akışları ve insan onaylı adımlar var.

Cloudflare, yapay zeka destekli geliştirmenin kod ve gizli bilgi miktarını artırdığını, istem (prompt) enjeksiyonu ve tedarik zinciri saldırılarının da büyüyen bir endişe olduğunu belirtiyor. Şirketin hedefi, `.env.schema` ve `@env-spec` söz diziminin dışarıdan katkılarla açık bir standarda dönüşmesi.
