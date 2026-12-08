---
title: "OpenAI modellerinin yardımıyla bulunan kritik .NET Framework açığı Microsoft yamalarına girdi"
spot: "Microsoft'un Aralık ayı güvenlik güncellemesi 1.329 açığı kapattı. Bunların arasında, Searchlight Cyber araştırmacılarının OpenAI modellerinden yararlanarak bulduğu, 9,8 puanlık kritik bir .NET Framework açığı da var."
category: guvenlik
tags: ["Microsoft", "OpenAI", "SiberGüvenlik"]
date: 2026-12-09T02:03:47+03:00
image: guvenlik
popularity: 45
brand: microsoft
imageQuery: "cybersecurity server code"
photo:
  id: "XJXWbfSo2f0"
  url: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTR8fGN5YmVyc2VjdXJpdHklMjBzZXJ2ZXIlMjBjb2RlfGVufDF8MHx8fDE3OTY3NzEwMDZ8MA&ixlib=rb-4.1.0"
  alt: "turned on gray laptop computer"
  author: "Luca Bravo"
  authorUrl: "https://unsplash.com/@lucabravo"
  link: "https://unsplash.com/photos/turned-on-gray-laptop-computer-XJXWbfSo2f0"
photo2:
  id: "BfrQnKBulYQ"
  url: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8M3x8Y3liZXJzZWN1cml0eSUyMHNlcnZlciUyMGNvZGV8ZW58MXwwfHx8MTc5Njc3MTAwNnww&ixlib=rb-4.1.0"
  alt: "shallow focus photography of computer codes"
  author: "Shahadat Rahman"
  authorUrl: "https://unsplash.com/@hishahadat"
  link: "https://unsplash.com/photos/shallow-focus-photography-of-computer-codes-BfrQnKBulYQ"
whyItMatters: "Bu araştırmada OpenAI modelleri, kritik bir.NET Framework açığının bulunmasına yardımcı oldu. Açıkların yıllık sayısındaki hızlı artış da yama yükünü büyütüyor."
keyPoints:
  - "Microsoft Aralık güncellemesinde 1.329 açığı kapattı."
  - "OpenAI modellerinin yardımıyla bulunan .NET Framework açığı 9,8 puan aldı."
  - "İki açığın istismar edildiğine dair belirti var."
byNumbers:
  - value: "1.329"
    label: "Aralık güncellemesinde kapatılan açık"
  - value: "9,8"
    label: ".NET Framework açığının önem puanı"
  - value: "6.861"
    label: "Microsoft'un 2026'daki toplam açık sayısı"
sources:
  - title: "Microsoft December 2026 Patch Tuesday fixes 1,329 vulnerabilities"
    url: "https://cyberscoop.com/microsoft-december-2026-patch-tuesday-1329-vulnerabilities/"
    publisher: "CyberScoop"
---

Microsoft, Aralık 2026 Patch Tuesday güncellemesiyle ürünlerindeki 1.329 güvenlik açığını kapattı. CyberScoop'un aktardığına göre bunların 811'i Windows, 220'si Office, 104'ü SQL Server ve 78'i geliştirici araçlarında.

En dikkat çeken açık, 9,8 puan alan CVE-2026-142748 numaralı .NET Framework uzaktan kod çalıştırma açığı. Searchlight Cyber araştırma ekibinden Adam Kues'in bulduğu açık, ASP.NET Framework çalıştıran IIS sunucularında tek bir HTTP isteğiyle kimlik doğrulaması olmadan kod çalıştırılmasına izin veriyor. Searchlight'a göre açık bellek bozulmasından değil mantık hatasından kaynaklanıyor ve varsayılan ayarlarda Windows Server 2012'den 2025'e kadar olan sürümleri etkiliyor.

Araştırmaya OpenAI'ın modelleri yardımcı oldu. Searchlight ve OpenAI ayrıntılı teknik yazıyı şimdilik paylaşmıyor. Hafifletme önerileri Cloudflare ve Akamai ile paylaşıldı; Searchlight açığı anlatan bir video yayımladı.

Güncellemede iki açığın istismar edildiğine dair belirti var: Azure API Management'taki CVE-2026-139934 ve Exchange Server'daki CVE-2026-145693. Microsoft, saldırıyı kimin, kime ve nasıl yaptığını açıklamadı. Microsoft'un 2026'daki toplam açık sayısı 6.861'e ulaştı; bu rakam 2025'e göre yüzde 439'dan fazla artış anlamına geliyor.
