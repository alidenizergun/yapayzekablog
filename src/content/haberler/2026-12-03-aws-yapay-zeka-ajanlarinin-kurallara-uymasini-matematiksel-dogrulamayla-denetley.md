---
title: "AWS, yapay zeka ajanlarının kurallara uymasını matematiksel doğrulamayla denetleyen Greenlight'ı tanıttı"
spot: "Amazon Web Services, ajanların her araç çağrısını önceden onaylanmış kurallara göre denetleyen ve kuralları matematiksel olarak sınayan Greenlight'ı önizleme olarak sundu."
category: ajanlar
tags: ["AWS", "YapayZekaAjanları", "Güvenlik"]
date: 2026-12-03T06:03:22+03:00
image: guvenlik
popularity: 42
brand: amazon
imageQuery: "security checkpoint gate"
whyItMatters: "Ajanları kurumsal işlerde kullanmanın önündeki en büyük engellerden biri güven. Kuralları modelin dışında tutup matematiksel olarak sınamak, bu sorunu çözmeye yönelik somut bir yaklaşım; ancak ürün henüz önizlemede."
keyPoints:
  - "AWS Greenlight, ajanların her araç çağrısını kurallara göre denetliyor."
  - "Kurallar ajanın dışında duruyor ve yürürlüğe girmeden önce çözücüyle doğrulanıyor."
  - "Ürün önizlemede; Kiro, Claude Code ve Codex içinde çalışıyor."
whatsNext: "AWS, çoklu ajan sistemleri desteğini ve AWS Context ile daha derin entegrasyonu planlıyor."
photo:
  id: "tR0jvlsmCuQ"
  url: "https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8OXx8bGFwdG9wJTIwYXV0b21hdGlvbiUyMHdvcmtmbG93fGVufDF8MHx8fDE3OTYyNjcwNTZ8MA&ixlib=rb-4.1.0"
  alt: "black and silver laptop computer"
  author: "path digital"
  authorUrl: "https://unsplash.com/@pathdigital"
  link: "https://unsplash.com/photos/black-and-silver-laptop-computer-tR0jvlsmCuQ"
photo2:
  id: "lYnGCjTCRj4"
  url: "https://images.unsplash.com/photo-1613203713323-feb0a4b6fb19?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8MTV8fGxhcHRvcCUyMGF1dG9tYXRpb24lMjB3b3JrZmxvd3xlbnwxfDB8fHwxNzk2Mjc3ODgwfDA&ixlib=rb-4.1.0"
  alt: "macbook pro on white table"
  author: "Artem R"
  authorUrl: "https://unsplash.com/@asci_en"
  link: "https://unsplash.com/photos/macbook-pro-on-white-table-lYnGCjTCRj4"
sources:
  - title: "AWS tackles AI agents' permission problem with a new mathematical enforcement layer"
    url: "https://www.computerworld.com/article/4256032/aws-tackles-ai-agents-permission-problem-with-a-new-mathematical-enforcement-layer.html"
    publisher: "Computerworld"
---

Amazon Web Services (AWS), yapay zeka ajanlarının davranışını sınırlamak için geliştirdiği Greenlight adlı denetim katmanını tanıttı. Computerworld'e göre ajanlar kuralları çiğneyebiliyor ya da yok sayabiliyor; geliştiriciler de bu yüzden ajanların işlevini kısıtlayan kontrol noktaları ekliyor. Greenlight, ajanların müşteri verisi işleme ya da para aktarma gibi işleri sınırlar içinde kalarak yapmasını amaçlıyor.

Ekipler kuralları doğal dille yazıyor, sistem de bunları deterministik kurallara çeviriyor. Kurallar ajanın akıl yürütme döngüsünün dışında duruyor; ajan onları göremiyor ve değiştiremiyor. Bir ağ geçidi her araç çağrısını varsayılan olarak reddet ilkesiyle denetliyor: açıkça onaylanmayan araçlara ya da ağ adreslerine erişim yok.

## Kurallar nasıl doğrulanıyor

Bir kural yürürlüğe girmeden önce bir çözücü, araç çağrılarının olası tüm sıralarını kuralı ihlal eden yollar için tarıyor. Tek başına zararsız görünen ama birleşince tehlikeli olan izinler de işaretleniyor. Kurallar, şirketin iş verileri, prosedürleri, runbook'ları ve güvenlik standartları ile önceki ajan davranışına göre taslak olarak hazırlanıyor. Dağıtımdan sonra sistem yeni durumlar için kural önerileri üretiyor ve ekipler bunları onaylıyor.

Greenlight, Kiro, Claude Code ve Codex içinde çalışıyor; Kiro için bir güç paketi, Claude Code ve Codex için eklenti olarak sunuluyor. Ürün şu anda önizlemede; çoklu ajan sistemleri desteği planlanıyor. 

Analist Frank Dickson, kuralların ajana ulaşmadan önce denetlenmesini "gerçek bir ilerleme" olarak değerlendirdi; ancak kanıtın yalnızca kanıtlanan kural kadar iyi olduğunu belirtti. Shashi Bellamkonda ise yazılı kuralı olmayan eylemlerin nasıl ele alınacağını ve politikaların başka sağlayıcıya taşınıp taşınamayacağını sorguladı.
