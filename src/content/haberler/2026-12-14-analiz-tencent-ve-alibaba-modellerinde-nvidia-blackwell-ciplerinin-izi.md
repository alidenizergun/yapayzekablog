---
title: "Analiz: Tencent ve Alibaba modellerinde Nvidia Blackwell çiplerinin izi var"
spot: "Bağımsız araştırmacı Will DePue, Tencent ve Alibaba'nın yeni modellerinin başlangıç ağırlıklarında Blackwell GPU'larına özgü bir iz bulduğunu savundu. Böylece bu izi taşıyan Çinli laboratuvar sayısı altıya çıktı."
category: donanim
tags: ["Nvidia", "Blackwell", "Çin", "Tencent", "Alibaba"]
date: 2026-12-14T03:14:55+03:00
image: altyapi
popularity: 48
brand: nvidia
imageQuery: "data center GPU servers"
whyItMatters: "Analiz, ABD ihracat denetimlerinin tartışıldığı bir dönemde Çinli modellerin hangi çiplerde eğitildiğine dair dolaylı kanıt sunuyor. Yazarın kendisi de izin çiplerin nereden ve nasıl alındığını kanıtlamadığını belirtiyor."
story: nvidia-jensen-huang-krizi
keyPoints:
  - "Altı Çinli laboratuvarın modelleri Blackwell izi taşıyor."
  - "Tencent Hy4-flash ve Alibaba Qwen4-35B-A3B listeye yeni eklendi."
  - "Yazar, çiplerin nereden alındığını kanıtlamadığını söylüyor."
byNumbers:
  - value: "6"
    label: "Blackwell izi taşıyan Çinli laboratuvar"
  - value: "152"
    label: "GB200/GB300 ile uyuşan akış işlemcisi sayısı"
  - value: "126.000"
    label: "Çin'in dünya genelinde kullanabileceği tahmini Blackwell GPU"
photo:
  id: "8yN3T4XDJ70"
  url: "https://images.unsplash.com/photo-1595633060827-ac7651e89a7a?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTN8fGRhdGElMjBjZW50ZXIlMjBHUFUlMjBzZXJ2ZXJzfGVufDF8MHx8fDE3OTcyMTAxMzh8MA&ixlib=rb-4.1.0"
  alt: "green and black computer motherboard"
  author: "Patrik Kernstock"
  authorUrl: "https://unsplash.com/@pkernstock"
  link: "https://unsplash.com/photos/green-and-black-computer-motherboard-8yN3T4XDJ70"
photo2:
  id: "EUsVwEOsblE"
  url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTB8fGNvbXB1dGVyJTIwY2hpcCUyMHNlbWljb25kdWN0b3J8ZW58MXwwfHx8MTc5NzIwNjU1OXww&ixlib=rb-4.1.0"
  alt: "teal LED panel"
  author: "Adi Goldstein"
  authorUrl: "https://unsplash.com/@adigold1"
  link: "https://unsplash.com/photos/teal-led-panel-EUsVwEOsblE"
sources:
  - title: "Checkpoint Forensics 2"
    url: "https://unemploymentlabs.com/checkpoint-forensics-2"
    publisher: "Unemployment Labs"
---

Unemployment Labs'tan Will DePue, 12 Aralık tarihli analizinde altı Çinli yapay zeka laboratuvarının modellerinin Nvidia Blackwell GPU'larının sayısal parmak izini taşıdığını öne sürdü. Çalışma, kasımda yayımlanan önceki raporun devamı niteliğinde.

DePue'ye göre Tencent'in Hy4-flash ve Alibaba'nın Qwen4-35B-A3B modelleri, Nvidia'nın GB200 veya GB300 çiplerindeki 152 akış işlemcili (streaming multiprocessor) düzenle uyuşuyor. Aynı şirketlerin önceki modelleri Hy4-preview ve Qwen3.8 ise Hopper kuşağı çipleri gösteriyor. Kasımdaki raporda DeepSeek, Moonshot AI, MiniMax ve Ant Group yer alıyordu.

Yöntem şöyle çalışıyor: Her akış işlemcisi, model ilk kurulurken üretilen rastgele değerlerin aralığını etkiliyor; bu yüzden ağırlıklardan çipin yapısı çıkarılabiliyor. Yazar, DeepSeek-V4.1-Flash'ı Blackwell sayımının dışında tuttu; bu modelin değerleri çip kuşağını değil, Nvidia'nın rastgele sayı aritmetiğini gösteriyor.

Alibaba'nın çekirdek performans kayıtlarında 90 GPU kimliğinin 48'i, adları Ulanqab (40) ve Şanghay'ı (8) çağrıştıran işçi adlarının yanında geçiyor. DePue bunları bölgesel ipucu olarak niteliyor, tesis denetimi olarak değil. Yazar ayrıca Çinli operatörlerin kayıtlarında Nvidia Mellanox ağ donanımı bulduğunu söylüyor.

DePue, Çin'in kullanabileceği Blackwell GPU sayısını dünya genelinde yaklaşık 126.000, anakarada ise 27.000 ile 40.000 arasında tahmin ediyor; bu tahminlerin kayıtlarla doğrulanamayan varsayımlara dayandığını belirtiyor.
