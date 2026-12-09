---
title: "Dragos, ABD su şebekelerini vuran TURNTAG zararlı yazılımını açıkladı; saldırgan yapay zekadan yardım almış"
spot: "Siber güvenlik şirketi Dragos, endüstriyel kontrol sistemlerini hedefleyen onuncu bilinen zararlı yazılım TURNTAG'i duyurdu. Arkasındaki STRUVITE grubunun keşif ve araç üretiminde büyük dil modellerinden yararlandığı belirtiliyor."
category: guvenlik
tags: ["Dragos", "SiberGüvenlik", "EndüstriyelKontrol"]
date: 2026-12-09T17:02:13+03:00
image: guvenlik
popularity: 42
imageQuery: "water treatment plant control room"
photo:
  id: "AGQZprOABgQ"
  url: "https://images.unsplash.com/photo-1655204903983-73007f15cb3e?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8M3x8d2F0ZXIlMjB0cmVhdG1lbnQlMjBwbGFudCUyMGNvbnRyb2wlMjByb29tfGVufDF8MHx8fDE3OTY4MjQ5ODl8MA&ixlib=rb-4.1.0"
  alt: "a close-up of a control panel"
  author: "iSawRed"
  authorUrl: "https://unsplash.com/@isawred"
  link: "https://unsplash.com/photos/a-close-up-of-a-control-panel-AGQZprOABgQ"
photo2:
  id: "C3DfIgig1j8"
  url: "https://images.unsplash.com/photo-1738918937796-743064feefa1?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8NHx8d2F0ZXIlMjB0cmVhdG1lbnQlMjBwbGFudCUyMGNvbnRyb2wlMjByb29tfGVufDF8MHx8fDE3OTY4MjQ5ODl8MA&ixlib=rb-4.1.0"
  alt: "A large control room with lots of control knobs"
  author: "Frantisek Duris"
  authorUrl: "https://unsplash.com/@modry_dinosaurus"
  link: "https://unsplash.com/photos/a-large-control-room-with-lots-of-control-knobs-C3DfIgig1j8"
whyItMatters: "Dragos'a göre basit bir zararlı bile kontrolcü değerlerini değiştirerek belirsizlik yaratabiliyor; fiziksel sonucu kontrolcü programlaması, bağımsız güvenlik sistemleri ve operatör tepkisi belirliyor."
keyPoints:
  - "Dragos, TURNTAG'i bilinen onuncu endüstriyel kontrol sistemi zararlısı olarak tanımladı."
  - "Temmuz'daki ilk dalgada yaklaşık 2.000 kontrolcü ve yüzün üzerinde işletme etkilendi."
  - "STRUVITE'in keşif ve araç üretiminde büyük dil modeli desteği kullandığı belirtiliyor."
byNumbers:
  - value: "Yaklaşık 2.000"
    label: "Kontrolünü kaybeden kontrolcü"
  - value: "Yaklaşık 300"
    label: "İkinci dalgada hedeflenen kontrolcü"
  - value: "Yüzde 97"
    label: "Değeri değiştirilen hedeflerin payı"
sources:
  - title: "Dragos Details TURNTAG ICS Malware and LLM-Assisted STRUVITE Group"
    url: "https://www.unite.ai/dragos-details-turntag-ics-malware-and-llm-assisted-struvite-group/"
    publisher: "Unite.AI"
---

Dragos, 9 Aralık 2026'da TURNTAG adlı zararlı yazılımı kamuoyuna açıkladı. Şirket, bunu bilinen onuncu endüstriyel kontrol sistemi (ICS) zararlısı olarak tanımlıyor ve Temmuz'daki iki saldırı dalgasının arkasındaki grubu STRUVITE olarak adlandırıyor. Dragos grubun büyük dil modeli desteğini keşif ve araç üretiminde kullandığını söylüyor; bu, saldırının yapay zekayla kendi kendine yürütüldüğü anlamına gelmiyor.

İlk dalgada (26-27 Temmuz) internete açık Rockwell Automation MicroLogix 1100 ve 1400 kontrolcüleri ele geçirildi, parolalar ve IP adresleri değiştirildi. Yüzün üzerinde ABD su ve atık su işletmesinde yaklaşık 2.000 kontrolcünün görünürlüğü ve kontrolü kaybedildi. Bazı işletmeler elle işletime geçti, kaynatma uyarısı yaptı ya da tesisi kapattı.

İkinci dalgada (28-31 Temmuz) TURNTAG, yaklaşık 300 CompactLogix kontrolcüsünü hedef aldı. Dragos dört günde en az 21 TURNTAG operasyonu kaydetti; hedeflenen kontrolcülerin yaklaşık yüzde 97'sinde en az bir değer değiştirici yazma işlemi görüldü. Etkilenen sektörler su, petrol-gaz ve imalat.

## Nasıl çalışıyor

Dragos zararlıyı "düşük gelişmişlikte ama tam işlevsel" diye niteliyor. Kontrolcülerle doğrudan konuşup değer okuyup yazıyor, alarmları kapatabiliyor ve erişilebilen cihazlarda değer değiştirmek için açık ya da kimlik bilgisi gerektirmiyor. Hedefler konuma ve internete açıklığa göre seçiliyor.

Dragos, STRUVITE için devlet ya da kurum atfı yapmıyor; devlet ve sektör raporları örtüşen faaliyetleri İran bağlantılı aktörlerle ilişkilendiriyor. Şirket, internete açık kontrolcülerin envanterinin çıkarılmasını ve güncel değerlerin güvenilir kayıtla karşılaştırılmasını öneriyor.
