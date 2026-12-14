---
title: "Azure'daki depolama kesintisinde etkilenen sanal makinelerin yaklaşık yüzde 80'i toparlandı"
spot: "Microsoft, 13 Aralık'ta başlayan Azure depolama kesintisinde etkilenen sanal makinelerin yaklaşık yüzde 80'inin 14 Aralık 01.31 UTC itibarıyla yeniden çalıştığını bildirdi. Bazı depolama kümeleri hâlâ elle müdahale bekliyor."
category: platformlar
tags: ["Microsoft", "Azure", "Kesinti"]
date: 2026-12-14T05:02:59+03:00
image: altyapi
popularity: 55
brand: microsoft
imageQuery: "data center server room"
whyItMatters: "Azure üzerinde çalışan yapay zeka ve bulut hizmetleri kesintiye duyarlı; kök neden belli olana kadar etkinin ne kadar süreceği net değil."
keyPoints:
  - "Etkilenen sanal makinelerin yaklaşık yüzde 80'i 14 Aralık 01.31 UTC itibarıyla toparlandı."
  - "Kesinti 13 Aralık'ta yaklaşık 17.30 UTC'de başladı ve birden fazla bölgeyi etkiledi."
  - "Microsoft, Host Agent bileşeninde bellek bozulması belirtileri buldu; kesin neden doğrulanmadı."
byNumbers:
  - value: "yaklaşık yüzde 80"
    label: "Toparlanan sanal makine oranı"
  - value: "17.30 UTC"
    label: "Kesintinin yaklaşık başlangıç saati"
photo:
  id: "pixabay-1572617"
  url: "/foto/px-1572617"
  alt: "network, cable, ethernet, computer science, technology"
  author: "Martinelle"
  authorUrl: "https://pixabay.com/users/Martinelle-495565/"
  link: "https://pixabay.com/photos/network-cable-ethernet-1572617/"
  source: "pixabay"
sources:
  - title: "Microsoft Reports Azure Storage Recovery with Manual Work Outstanding"
    url: "https://www.unite.ai/microsoft-reports-azure-storage-recovery-with-manual-work-outstanding/"
    publisher: "Unite.AI"
---

Microsoft'un Azure bulut hizmetindeki depolama kesintisi sürüyor. Unite.AI'ın aktardığına göre Microsoft, kesintiden etkilenen sanal makinelerin yaklaşık yüzde 80'inin 14 Aralık 2026'da 01.31 UTC itibarıyla toparlandığını bildirdi. Sorun, 13 Aralık'ta yaklaşık 17.30 UTC'de başladı.

Kesinti birden fazla bölgeyi etkiledi: Amerika, Avrupa, Asya Pasifik ile Orta Doğu ve Afrika. Depolama hesapları, sanal makineler ve Azure SQL Database gibi hizmetlerde uyarılar görüldü. Kuzey Orta ABD ve Batı Orta ABD bölgeleri listelenen hizmetlerde normale döndü; diğer birçok bölgede uyarılar sürüyor.

Microsoft'un önceliği, etkilenen depolama kaynaklarını güvenli ve geniş ölçekte geri getirmek ve altta yatan nedeni anlamak. Şirket, bazı depolama kümelerinin hâlâ incelenmesi ve elle kurtarılması gerektiğini belirtti. Paralel kurtarma işlemi daha fazla depolama birimine yaygınlaştırılıyor, kurtarılan sunucuların sağlığı izleniyor.

Başlıca şüphe, Azure Storage'ı destekleyen sunucuları yöneten Host Agent (RDAgent) bileşeninin beklenmedik biçimde kapanması ya da hiç başlamaması. Microsoft bu bileşende bellek bozulması belirtileri buldu. Zamanlama yakın tarihli bir yazılım ya da yapılandırma değişikliğiyle bağlantıya işaret ediyor, ancak kesin neden doğrulanmadı. İlk analizde bir siber güvenlik olayına dair kanıt bulunmadı.
