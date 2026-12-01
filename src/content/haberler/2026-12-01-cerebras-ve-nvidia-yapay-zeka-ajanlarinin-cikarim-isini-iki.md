---
title: "Cerebras ve Nvidia, yapay zeka ajanlarının çıkarım işini iki donanım arasında bölecek"
spot: "Cerebras ve Nvidia çok yıllık bir iş birliği duyurdu. İstemin işlenmesini Nvidia GB300 NVL72 sistemleri, yanıtın üretilmesini Cerebras CS-3 sistemleri üstlenecek."
category: donanim
tags: ["Cerebras", "Nvidia", "Çıkarım"]
date: 2026-12-01T15:02:33+03:00
image: altyapi
popularity: 42
brand: nvidia
imageQuery: "data center server racks"
photo:
  id: "pfR18JNEMv8"
  url: "https://images.unsplash.com/photo-1592659762303-90081d34b277?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8Mnx8Y29tcHV0ZXIlMjBjaGlwJTIwc2VtaWNvbmR1Y3RvcnxlbnwxfDB8fHwxNzk2MTI2NTk3fDA&ixlib=rb-4.1.0"
  alt: "close up of dark blue circuit board"
  author: "Vishnu Mohanan"
  authorUrl: "https://unsplash.com/@vishnumaiea"
  link: "https://unsplash.com/photos/close-up-of-dark-blue-circuit-board-pfR18JNEMv8"
photo2:
  id: "bN5XdU-bap4"
  url: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTJ8fGNvbXB1dGVyJTIwY2hpcCUyMHNlbWljb25kdWN0b3J8ZW58MXwwfHx8MTc5NjEyNjU5N3ww&ixlib=rb-4.1.0"
  alt: "tilt-shift photography of green computer motherboard"
  author: "Chris Ried"
  authorUrl: "https://unsplash.com/@cdr6934"
  link: "https://unsplash.com/photos/tilt-shift-photography-of-green-computer-motherboard-bN5XdU-bap4"
whyItMatters: "Çıkarımın aşamalara bölünüp her aşamanın en uygun donanıma verilmesi, ajan iş yüklerinin artan hesaplama ihtiyacını karşılamak için öne çıkan yaklaşımlardan biri haline geliyor."
keyPoints:
  - "İstem işlemeyi Nvidia GB300 NVL72, yanıt üretimini Cerebras CS-3 yapacak."
  - "İlk çözümün bulutta 2026 sonunda kullanıma açılması bekleniyor."
  - "2027 yol haritasında Vera Rubin NVL72 ile CS-4 ve CS-5 var."
whatsNext: "İlk Nvidia tabanlı çözümün bulutta 2026 sonunda kullanıma açılması bekleniyor."
sources:
  - title: "Cerebras Pairs Wafer-Scale Engines with NVIDIA for Agentic Inference"
    url: "https://www.unite.ai/cerebras-pairs-wafer-scale-engines-with-nvidia-for-agentic-inference/"
    publisher: "Unite.AI"
---

Cerebras Systems ve Nvidia, 1 Aralık 2026'da çok yıllık bir iş birliği duyurdu. Anlaşmaya göre ajan tabanlı yapay zeka uygulamalarındaki çıkarım (inference) işi iki donanım arasında bölünecek: istemin işlenmesini (prefill) Nvidia GB300 NVL72 sistemleri, yanıt tokenlarının üretilmesini (decode) Cerebras CS-3 sistemleri yapacak.

İki platform arasında KV önbellekleri, Cerebras KVPortal ile RoCE üzerinden uzaktan doğrudan bellek erişimiyle (RDMA) aktarılacak. İstek yönlendirme ve zamanlama ise Nvidia'nın açık kaynaklı çıkarım çerçevesi Dynamo ile yapılacak. Nvidia GPU'ları talebe göre istem işleme dışındaki işlere de ayrılabilecek.

İş birliği, çıkarım pazarının üst segmentini hedefliyor; amaç hızlı token üretimi ve megavat başına daha yüksek verim. Kullanım alanları arasında ilaç adayı araştırma ajanları, perakende alışveriş asistanları, finansal araştırma ajanları ve kodlama ajanları sayılıyor. Cerebras'ın kurucu ortağı ve teknoloji yöneticisi Sean Lie, bu tür ayrıştırılmış çözümlerle ölçekte daha hızlı çıkarım sunabildiklerini söyledi.

İlk Nvidia tabanlı çözümün bulutta 2026 sonunda kullanıma açılması bekleniyor. 2027 yol haritasında ise Nvidia Vera Rubin NVL72 ile Cerebras CS-4 ve CS-5 sistemleri var. Cerebras, 17 Kasım'da AMD Instinct GPU'ları ve CS-3 sistemleriyle benzer bir ayrıştırılmış çıkarım çözümünü üretime almıştı.
