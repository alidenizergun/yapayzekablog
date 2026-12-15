---
title: "Microsoft: Yapay zeka destekli saldırgan, DEUTZ'un güncelleme sistemi üzerinden yüzlerce kuruma ulaştı"
spot: "Microsoft'a göre saldırganlar, Alman motor üreticisi DEUTZ'un SerDia yazılımının güncelleme kanalını ele geçirdi. 1.000'den fazla cihaz etkilendi ve saldırıda ajan tabanlı bir saldırı çerçevesi kullanıldığı değerlendiriliyor."
category: guvenlik
tags: ["Microsoft", "SiberGüvenlik", "TedarikZinciri"]
date: 2026-12-15T11:02:19+03:00
image: guvenlik
popularity: 58
brand: microsoft
imageQuery: "padlock on computer keyboard"
photo:
  id: "IvpW78GK6iE"
  url: "https://images.unsplash.com/photo-1776161560127-a8623e0fa820?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8Nnx8cGFkbG9jayUyMG9uJTIwY29tcHV0ZXIlMjBrZXlib2FyZHxlbnwxfDB8fHwxNzk3MzIxODgzfDA&ixlib=rb-4.1.0"
  alt: "Combination lock on credit cards and keyboard"
  author: "Sasun Bughdaryan"
  authorUrl: "https://unsplash.com/@sasun1990"
  link: "https://unsplash.com/photos/combination-lock-on-credit-cards-and-keyboard-IvpW78GK6iE"
whyItMatters: "Saldırı, yapay zeka ajanlarının saldırı sürecini otomatikleştirebildiğini gösteriyor; betiklerin dakikalar içinde değiştirilebilmesi savunma ekiplerinin tepki süresini kısaltıyor."
keyPoints:
  - "Saldırganlar DEUTZ'un SerDia güncelleme kanalını ele geçirdi."
  - "Microsoft'a göre 1.000'den fazla cihaz etkilendi."
  - "Betikler iki saatten kısa sürede yedi kez değiştirildi."
photo2:
  id: "uD_6WHXIVpU"
  url: "https://images.unsplash.com/photo-1794486020092-4cc5e0ca53cf?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTJ8fHBhZGxvY2slMjBvbiUyMGNvbXB1dGVyJTIwa2V5Ym9hcmR8ZW58MXwwfHx8MTc5NzMyMTg4M3ww&ixlib=rb-4.1.0"
  alt: "A black computer keyboard with red ambient lighting in a dark workspace"
  author: "Vishruth Harithsa"
  authorUrl: "https://unsplash.com/@harithsa"
  link: "https://unsplash.com/photos/black-computer-keyboard-with-red-light-uD_6WHXIVpU"
sources:
  - title: "Yapay zeka 160 yıllık Alman motor devine sızdı, yüzlerce şirkete erişti"
    url: "https://www.donanimhaber.com/yapay-zeka-alman-motor-devine-sizdi-yuzlerce-sirkete-eristi--214205"
    publisher: "Donanım Haber"
---

Microsoft'un açıklamasına göre saldırganlar, Alman motor üreticisi DEUTZ'un motor arıza tespit ve tanı yazılımı SerDia'nın güncelleme sistemini ele geçirdi. Güncellemelerin indirildiği sunucuyu kontrol eden saldırganlar, zararlı dosyaları resmi güncelleme kanalından dağıttı. Microsoft, 1.000'den fazla cihazın ve yüzlerce kurumun etkilendiğini bildirdi.

İlk belirtiler 2 Aralık 2026'da görüldü, yaygın dağıtım 3 Aralık'ta başladı. DEUTZ'un ana web sitesinde bir ihlal izine rastlanmadı; saldırganların güncellemeler için farklı bir alan adındaki sunucuyu kullandığı düşünülüyor.

## Yapay zeka izleri

Veri toplayan betikler iki saatten kısa sürede yedi kez değiştirilip bulaşan makinelere yeniden gönderildi. Son üç sürüm yaklaşık dokuz dakika içinde dağıtıldı. Microsoft, saldırıda ajan tabanlı (agentic) bir saldırı çerçevesinin kullanıldığını değerlendiriyor; çerçevenin açık kaynaklı ARTEX'in değiştirilmiş bir sürümünden türemiş olabileceğini belirtiyor ancak bunu kesin olarak söylemiyor. Gerekçe olarak ajan kimliklerine benzeyen "9911" sayısını ve "probe" ile "beacon" gibi dosya adlarını gösteriyor.

Zararlı yazılım, tarayıcılarda kayıtlı parolaları, oturum çerezlerini, şifreleme anahtarlarını, SSH özel anahtarlarını, AWS ve Git kimlik bilgilerini, Kubernetes ve Docker yapılandırmalarını ve VPN ayarlarını toplayabiliyor. Microsoft hangi verilerin gerçekten çalındığını doğrulayamadı.

## Ne yapılmalı?

Microsoft'a göre SerDia'yı yeniden kurmak yetmiyor, çünkü zararlı dosyalar Windows başlangıç klasörlerine ve Grup İlkesi'ne bağlı konumlara yerleştirilmiş. Etkilenen cihazların belirlenmesi, zararlı dosyaların silinmesi ve erişilebilen kimlik bilgilerinin, özellikle yönetici hesaplarının, bulut erişim anahtarlarının ve SSH anahtarlarının yenilenmesi öneriliyor.
