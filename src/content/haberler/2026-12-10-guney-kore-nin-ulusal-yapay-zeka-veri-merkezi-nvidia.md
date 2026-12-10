---
title: "Güney Kore'nin ulusal yapay zeka veri merkezi, Nvidia sürücü açığıyla hacklendi"
spot: "Güney Kore'nin ulusal yapay zeka veri merkezini işleten NHN Cloud, saldırganların Nvidia GPU sürücüsündeki bir açıktan içeri girdiğini açıkladı. Saldırı müşterilerin sanal sunucularını çalıştıran bazı hipervizörlere ulaştı."
category: guvenlik
tags: ["Nvidia", "NHNCloud", "SiberGüvenlik"]
date: 2026-12-10T17:03:44+03:00
image: guvenlik
popularity: 50
brand: nvidia
imageQuery: "data center server room"
whyItMatters: "Yapay zeka altyapısındaki GPU sürücüleri de saldırı yüzeyinin parçası; paylaşımlı GPU hizmetlerinde bir sürücü açığı müşterilerin sanal sunucularına kadar uzanabiliyor."
keyPoints:
  - "Saldırganlar NHN Cloud'un Gwangju tesisine bir Nvidia GPU sürücü açığıyla girdi."
  - "Yetkisiz erişim 29 Kasım ile 5 Aralık arasında gerçekleşti."
  - "Şimdilik kişisel veri sızıntısı bulunmadı, etkilenen müşteri sayısı açıklanmadı."
byNumbers:
  - value: "29 Kasım - 5 Aralık"
    label: "Yetkisiz erişim dönemi"
  - value: "21,3 trilyon won"
    label: "Planlanan yapay zeka harcaması"
photo:
  id: "pixabay-2653041"
  url: "/foto/px-2653041"
  alt: "computers, information technology, cyber security, black computer, black technology"
  author: "tstokes"
  authorUrl: "https://pixabay.com/users/tstokes-6199331/"
  link: "https://pixabay.com/photos/computers-information-technology-2653041/"
  source: "pixabay"
photo2:
  id: "pixabay-499792"
  url: "/foto/px-499792"
  alt: "network cable, rj45, patch, patch cord, network"
  author: "blickpixel"
  authorUrl: "https://pixabay.com/users/blickpixel-52945/"
  link: "https://pixabay.com/photos/network-cable-rj45-patch-patch-cord-499792/"
  source: "pixabay"
sources:
  - title: "South Korea's national AI data centre hacked through an Nvidia GPU driver"
    url: "https://thenextweb.com/news/nhn-cloud-breach-nvidia-gpu-driver-korea-national-ai-data-centre"
    publisher: "The Next Web"
---

Güney Kore'nin ulusal yapay zeka veri merkezini işleten NHN Cloud, saldırganların bir Nvidia GPU sürücüsündeki açığı kullanarak sisteme girdiğini duyurdu. İhlal, şirketin Gwangju'daki tesisinde müşterilerin sanal sunucularını çalıştıran bazı hipervizörlere ulaştı. NHN Cloud saldırının kapsamını hâlâ belirlemeye çalışıyor.

NHN Cloud, ilk giriş denemesini 29 Kasım'da yerel saatle 05.25 civarında tespit etti; kesin zamanlama hâlâ inceleniyor; yetkisiz erişim ve zararlı yazılım kurulumu 29 Kasım ile 5 Aralık arasında gerçekleşti. İhlal 5 Aralık'ta doğrulandı, NHN Cloud ise duyurusunu 6 Aralık'ta yayımladı. Saldırgan, bazı GPU sürücülerindeki bir açık üzerinden Gwangju bölgesindeki bir konteynere girdi ve ardından zararlı yazılım yükledi. Aynı hipervizördeki bazı müşteri sunucularının dış sistemlerle iletişim kurduğu görüldü.

Şirket saldırıda kullanılan dış sunucuları engelledi, saldırganın eriştiği bir yönetim aracının API'sini kapattı, aktarma düğümlerini kapatıp izole etti ve sızdığı düşünülen erişim yetkilerini sildi. Müşterilerden 84.32.70.155 ve 66.165.226.43 adreslerine giden trafiği kayıtlarda kontrol etmeleri istendi. Olay Kore İnternet ve Güvenlik Ajansı'na (KISA) bildirildi.

Şimdilik kişisel veri sızıntısı bulunmadı. Etkilenen müşteri sayısı ve Nvidia'nın hangi açığının kullanıldığı açıklanmadı; Digital Daily, Nvidia'nın eylül sonunda yamaladığı CVE-2026-47501'e dikkat çekti ancak bunun kullanılan açık olduğunu söylemedi. Naver Cloud ilgili açığı kapattığını ve benzer bir girişim görmediğini, KT Cloud ise iç kontrolünde bir şey bulamadığını bildirdi.

Ulusal yapay zeka veri merkezi, GPU hesaplama gücünü şirketlere, üniversitelere, araştırma kurumlarına ve kamu kuruluşlarına kiralıyor. Güney Kore önümüzdeki yıl yapay zeka harcamalarını neredeyse ikiye katlayarak 21,3 trilyon won çıkarmayı planlıyor.
