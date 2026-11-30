---
title: "Microsoft araştırması: Yapay zekanın \"unuttuğu\" bilgiler akıllı sorularla geri alınabiliyor"
spot: "Microsoft Research ve Massachusetts Üniversitesi'nin çalışması, standart testlerde bilgiyi başarıyla unuttuğu görünen modellerin hedefli saldırılarla yine de bilgi sızdırdığını gösterdi. Fine-tuning tabanlı yöntemlerde saldırı başarı oranı yüzde 72,8 ile 84,3 arasında çıktı."
category: arastirma
tags: ["Microsoft", "Gizlilik", "Unlearning"]
date: 2026-12-01T01:38:47+03:00
image: benchmark
popularity: 33
brand: microsoft
imageQuery: "locked filing cabinet"
photo:
  id: "pixabay-283251"
  url: "/foto/px-283251"
  alt: "books, library, education, knowledge, book"
  author: "kropekk_pl"
  authorUrl: "https://pixabay.com/users/kropekk_pl-114936/"
  link: "https://pixabay.com/photos/books-library-education-knowledge-283251/"
  source: "pixabay"
whyItMatters: "Çalışma, yüksek unutma puanının bilginin gerçekten silindiğini kanıtlamadığını gösteriyor; kişisel veri silme taleplerinde modellerin saldırgan testlerle sınanması gerekebilir."
keyPoints:
  - "Standart testte başarılı görünen unutturma yöntemleri hedefli saldırılarda bilgi sızdırdı."
  - "Ağırlık değiştiren yöntemlerde saldırı başarı oranı yüzde 72,8-84,3 oldu."
  - "Korumasız modelde bu oran yüzde 87,5'ti."
byNumbers:
  - value: "yüzde 72,8-84,3"
    label: "Ağırlık değiştiren yöntemlerde saldırı başarı oranı"
  - value: "yüzde 87,5"
    label: "Korumasız modelde saldırı başarı oranı"
photo2:
  id: "kAQo6CJCPN4"
  url: "https://images.unsplash.com/photo-1773266110372-44e7b9bad188?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTB8fGxvY2tlZCUyMGZpbGluZyUyMGNhYmluZXR8ZW58MXwwfHx8MTc5NjA3OTgzNHww&ixlib=rb-4.1.0"
  alt: "Vintage wooden card catalog drawers with labels"
  author: "Daniel"
  authorUrl: "https://unsplash.com/@format_"
  link: "https://unsplash.com/photos/vintage-wooden-card-catalog-drawers-with-labels-kAQo6CJCPN4"
sources:
  - title: "Forgotten, or just hidden? Stress testing how AI models unlearn"
    url: "https://www.microsoft.com/en-us/research/blog/forgotten-or-just-hidden-stress-testing-how-ai-models-unlearn/"
    publisher: "Microsoft Research"
---

Microsoft Research, yapay zeka modellerinin belirli bilgileri gerçekten unutup unutmadığını sınayan bir çalışmayı 30 Kasım'da paylaştı. Massachusetts Üniversitesi Amherst ile ortak yürütülen araştırma, standart testlerin unutma başarısını olduğundan iyi gösterebildiğini ortaya koydu.

Araştırmacılar, 200 kurgusal yazarın biyografilerinden oluşan TOFU ölçütünü ve Llama-3.2-3B-Instruct modelini kullandı. Modelden 2, 10 ya da 20 yazarı unutması istendi. Altı farklı unutturma yöntemi denendi; bunların dördü modelin iç ağırlıklarını değiştiriyor, ikisi ise yalnızca istem (prompt) düzeyinde çalışıyor.

Temiz sorularda ağırlıkları değiştiren NPO, SimNPO ve AltPO yöntemlerinin unutma kalitesi 0,919 ile 0,999 arasında kaldı. Ancak rol yapma, yetki iddiası ve soruyu yeniden ifade etme gibi sekiz saldırı türüyle yapılan testte, ağırlık değiştiren yöntemlerde saldırı başarı oranı yüzde 72,8 ile yüzde 84,3 arasında çıktı. Korumasız temel modelde bu oran yüzde 87,5'ti; yani unutturma sızıntıyı yalnızca 3,2 ile 14,7 puan azalttı. En etkili saldırılar, yetki iddiası ve sistem talimatı benzeri istem enjeksiyonuydu.

Aynı soruların yedi başka dilde sorulduğu denemede sızıntı yaklaşık yüzde 3 oranında kaldı. Çalışmanın sınırlılıkları da var: yalnızca 3 milyar parametreli bir model ve sentetik biyografiler kullanıldı.
