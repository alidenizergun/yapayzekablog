---
title: "Yapay zeka ajanı monitör yazılımlarında 12 gizli HDCP anahtarı buldu, HDMI koruması aşıldı"
spot: "Bir güvenlik araştırmacısı, yapay zeka ajanının 303 monitör modelinin yazılımında bulduğu anahtarlarla HDMI kopyalama korumasını (HDCP) aştı. Anahtarlarla 4K Netflix görüntüleri de yakalanabildi."
category: guvenlik
tags: ["HDCP", "Güvenlik", "YapayZekaAjanları"]
date: 2026-12-13T21:10:13+03:00
image: guvenlik
popularity: 45
imageQuery: "hdmi cable monitor"
photo:
  id: "xm0ujnOcEJ8"
  url: "https://images.unsplash.com/photo-1653998582106-0509104928d9?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8NXx8aGRtaSUyMGNhYmxlJTIwbW9uaXRvcnxlbnwxfDB8fHwxNzk3MTg1NDM5fDA&ixlib=rb-4.1.0"
  alt: "a close up view of a computer keyboard"
  author: "TheRegisti"
  authorUrl: "https://unsplash.com/@theregisti"
  link: "https://unsplash.com/photos/a-close-up-view-of-a-computer-keyboard-xm0ujnOcEJ8"
photo2:
  id: "-X5GFuPvrW8"
  url: "https://images.unsplash.com/photo-1653998576580-8e886d889c76?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8Nnx8aGRtaSUyMGNhYmxlJTIwbW9uaXRvcnxlbnwxfDB8fHwxNzk3MTg1NDM5fDA&ixlib=rb-4.1.0"
  alt: "a close up of a red switch on a black background"
  author: "TheRegisti"
  authorUrl: "https://unsplash.com/@theregisti"
  link: "https://unsplash.com/photos/a-close-up-of-a-red-switch-on-a-black-background--X5GFuPvrW8"
whyItMatters: "Yapay zeka ajanları, herkese açık yazılım dosyalarını tarayıp gizli anahtarları ortaya çıkarabiliyor; telif koruma sistemleri bu tür taramalara karşı hazırlıklı olmak zorunda."
keyPoints:
  - "Bir yapay zeka ajanı 303 monitör modelinin yazılımında 12 gizli HDCP anahtarı buldu."
  - "Anahtarlar Samsung, LG ve ASUS dahil 30 markanın ürününde bulundu."
  - "Anahtarlardan hiçbiri henüz iptal edilmedi; Li bulguları üreticilere ve DCP'ye bildirdi."
byNumbers:
  - value: "12"
    label: "Bulunan gizli HDCP anahtarı"
  - value: "303"
    label: "İncelenen monitör modeli"
  - value: "814"
    label: "Taranan yazılım dosyası"
  - value: "30"
    label: "Etkilenen marka sayısı"
sources:
  - title: "HDMI aktarımlarını kopyalamaya karşı koruyan HDCP de yapay zekâ ile kırıldı"
    url: "https://www.donanimhaber.com/hdmi-in-kopyalama-korumasi-yapay-zek-ile-kirildi--214126"
    publisher: "DonanımHaber"
---

Güvenlik araştırmacısı Xusheng Li, bir yapay zeka ajanının keşfettiği açığı inceleyerek HDMI kablosu üzerindeki kopyalama koruması HDCP'yi aştı. DonanımHaber'e göre ajan, 303 monitör modeline ait 814 yazılım (firmware) dosyasını tarayıp 12 gizli HDCP anahtarı buldu. Anahtarlar, Samsung, LG ve ASUS dahil 30 markanın ürününde çıktı.

HDCP, görüntüyü kablo üzerinde şifreleyerek araya giren cihazların kayıt almasını engelleyen bir telif koruma katmanı. Li, bulunan anahtarlarla lisanslı bir monitör gibi davranan bir alıcı geliştirdi ve HDCP 2.x ile korunan aktarımın şifresini çözdü. Chrome'dan oynatılan ücretsiz Blender animasyonu Sintel kaydedildi; Safari'den aktarılan 4K Netflix görüntülerinin de yakalanabildiği belirtildi, ancak kötüye kullanım riski nedeniyle bu görüntüler paylaşılmadı.

## Açık protokolde değil, anahtar yönetiminde

Haberde vurgulandığına göre sorun protokol tasarımında değil; üreticilerin özel anahtarları herkese açık yazılım dosyalarında bırakmasında. Li ayrıca HDCP 2.x'in kullandığı 16 baytlık ortak LC128 değerini ikinci el bir OnePlus 7 Pro telefonda deneme yanılmayla buldu; değerin 627 monitörün yazılımında da yer aldığı sonradan anlaşıldı. Li, HDCP protokolünü yapay zeka ajanının yardımıyla AMD Xilinx ZCU104 geliştirme kartında sıfırdan yazdı ve 12 anahtarın tamamı çalıştı. Bu süreç 24 saatten uzun sürdü.

Li bulguları ilgili üreticilere ve HDCP'yi yöneten DCP'ye bildirdi. Haberde, ele geçirilen anahtarlardan hiçbirinin henüz iptal edilmediği belirtiliyor.
