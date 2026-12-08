---
title: "Hugging Face, SSH sunucu anahtarlarını kuantum sonrası şifrelemeli yeni anahtarlarla değiştiriyor"
spot: "Hugging Face, hf.co, ssh.hf.space ve ssh.hf.jobs için SSH anahtarlarını 9 Aralık'ta değiştirecek. Yeni anahtarlar kuantum bilgisayarlara dayanıklı bir bileşen içeriyor; geliştiricilerin known_hosts dosyasını güncellemesi gerekiyor."
category: guvenlik
tags: ["HuggingFace", "SSH", "KuantumSonrası"]
date: 2026-12-08T11:02:00+03:00
image: guvenlik
popularity: 30
brand: huggingface
imageQuery: "server room cables lock"
whyItMatters: "Büyük bir yapay zeka model deposunun SSH altyapısında kuantum sonrası imza kullanmaya başlaması, geliştiricilerin bağlantı ayarlarını güncellemesini gerektiriyor."
keyPoints:
  - "Hugging Face'in üç SSH ana bilgisayarının anahtarları 9 Aralık'ta değişiyor."
  - "Yeni anahtarlar ML-DSA-44 ve Ed25519'u birleştiriyor."
  - "Geliştiriciler known_hosts dosyasını bir kez güncellemeli."
format: kisa
whatsNext: "Anahtar değişimi 9 Aralık 2026'da 09:00 UTC'de yapılacak."
byNumbers:
  - value: "3"
    label: "Anahtarı değişen SSH ana bilgisayarı"
  - value: "9 Aralık 2026, 09:00 UTC"
    label: "Anahtar değişim zamanı"
photo:
  id: "pixabay-4393372"
  url: "/foto/px-4393372"
  alt: "network, edp, plug, patch cord, data cable"
  author: "Bru-nO"
  authorUrl: "https://pixabay.com/users/Bru-nO-1161770/"
  link: "https://pixabay.com/photos/network-edp-plug-patch-cord-4393372/"
  source: "pixabay"
photo2:
  id: "ekF932HpB4M"
  url: "https://images.unsplash.com/photo-1680992045535-95919d4971a9?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8N3x8c2VydmVyJTIwcm9vbSUyMGNhYmxlcyUyMGxvY2t8ZW58MXwwfHx8MTc5NjcxNjk2N3ww&ixlib=rb-4.1.0"
  alt: "a close up of a computer with green lights"
  author: "Tyler"
  authorUrl: "https://unsplash.com/@tylergm"
  link: "https://unsplash.com/photos/a-close-up-of-a-computer-with-green-lights-ekF932HpB4M"
sources:
  - title: "Hugging Face Schedules SSH Host-Key Rotation with Post-Quantum Keys"
    url: "https://www.unite.ai/hugging-face-schedules-ssh-host-key-rotation-with-post-quantum-keys/"
    publisher: "Unite.AI"
---

Hugging Face, hf.co (SSH üzerinden Git), ssh.hf.space (Spaces) ve ssh.hf.jobs (Jobs) sunucularının SSH anahtarlarını 9 Aralık 2026'da 09:00 UTC'de değiştireceğini duyurdu. Üç anahtar grubu birlikte yenileneceği için geliştiricilerin known_hosts dosyasını yalnızca bir kez güncellemesi yeterli.

Yeni imza anahtarları, ML-DSA-44 ile Ed25519'u birleştiriyor (ssh-mldsa44-ed25519). Bir imzanın geçerli sayılması için iki bileşenin de doğrulanması gerekiyor. ML-KEM-768 ve X25519'u birleştiren mlkem768x25519-sha256 anahtar değişimi ise 3 Aralık'tan beri etkin.

## Kullanıcılar ne yapmalı?
Eski kayıtları silip Hugging Face'in yayımladığı resmi kayıtları eklemek ve StrictHostKeyChecking=yes ile yeniden bağlanmak öneriliyor. Anahtar etkileşimli olarak kabul ediliyorsa tür ve tam SHA256 parmak izi karşılaştırılmalı; uyuşmazlıkta işlem durdurulup Hugging Face güvenlik ekibine ulaşılmalı.

CI süreçleri, Docker imajları ve dağıtım betikleri için geçiş öncesinde yeni anahtar satırlarının eskilerin yanına eklenmesi, sonra eskilerin silinmesi tavsiye ediliyor. Bir sunucunun tüm kayıtlarını silen ssh-keygen -R ile doğrulanmamış çıktı veren ssh-keyscan'den kaçınılmalı. Ayrıca artık kabul edilmeyen DSA (ssh-dss) anahtarlarının Ed25519 ile değiştirilmesi, yalnızca SHA-1'li RSA imzası kullanan istemcilerin de reddedileceğinin bilinmesi gerekiyor. Kuantum sonrası hesap anahtarı kullanmak isteğe bağlı.
