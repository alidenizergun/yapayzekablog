---
title: "Anthropic, ön eğitim kayıp eğrisini paylaştı ve yapay zekanın hızını tek ölçüyle sınırlamaya karşı çıktı"
spot: "Anthropic'in kurucu ortağı Jared Kaplan, OpenAI'ın önerisine yanıt olarak Anthropic'in ön eğitim kayıp eğrisini yayımladı. Kaplan, tek ölçü yerine birden çok yetenek ve risk ölçüsü kullanılmasını öneriyor."
category: regulasyon
tags: ["Anthropic", "OpenAI", "YapayZekaGüvenliği"]
date: 2026-12-05T03:07:18+03:00
image: regulasyon
popularity: 45
brand: anthropic
imageQuery: "scales of balance data charts"
photo:
  id: "oLGgmg9PVBY"
  url: "https://images.unsplash.com/photo-1754304342491-6572d4bd2a03?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8OXx8c2NhbGVzJTIwb2YlMjBiYWxhbmNlJTIwZGF0YSUyMGNoYXJ0c3xlbnwxfDB8fHwxNzk2NDI5Mjg0fDA&ixlib=rb-4.1.0"
  alt: "A graph showing a decreasing series of peaks"
  author: "Bozhin Karaivanov"
  authorUrl: "https://unsplash.com/@bkaraivanov"
  link: "https://unsplash.com/photos/a-graph-showing-a-decreasing-series-of-peaks-oLGgmg9PVBY"
whyItMatters: "İki büyük laboratuvar, yapay zeka gelişiminin hızını nasıl ölçüp sınırlayacağı konusunda farklı yaklaşımlar ortaya koyuyor; hangi ölçünün esas alınacağı olası ortak kuralların içeriğini belirleyecek."
keyPoints:
  - "Anthropic, ön eğitim kayıp eğrisini 4 Aralık 2026'da yayımladı."
  - "Kaplan, yalnızca kayba dayalı sınırın RL kazançlarını kaçıracağını savunuyor."
  - "Anthropic yetenek, denetimden kaçma ve araştırma hızlanması gibi çok ölçülü bir çerçeve öneriyor."
byNumbers:
  - value: "130, 133, 140"
    label: "Claude 3.5, 3.6 ve 3.7 Sonnet'in AECI puanları"
  - value: "137 ve 149"
    label: "GPT-4.5 ve o3'ün AECI puanları"
photo2:
  id: "JKUTrJ4vK00"
  url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixid=M3wxMTM0ODE0fDB8MXxzZWFyY2h8Mnx8c2NhbGVzJTIwb2YlMjBiYWxhbmNlJTIwZGF0YSUyMGNoYXJ0c3xlbnwxfDB8fHwxNzk2NDMyNzc2fDA&ixlib=rb-4.1.0"
  alt: "graphs of performance analytics on a laptop screen"
  author: "Luke Chesser"
  authorUrl: "https://unsplash.com/@lukechesser"
  link: "https://unsplash.com/photos/graphs-of-performance-analytics-on-a-laptop-screen-JKUTrJ4vK00"
sources:
  - title: "Anthropic Shares Loss Curve and Proposes Multi-Metric AI Pacing"
    url: "https://www.unite.ai/anthropic-shares-loss-curve-and-proposes-multi-metric-ai-pacing/"
    publisher: "Unite.AI"
---

Anthropic, 4 Aralık 2026'da modellerinin ön eğitim kayıp (loss) eğrisini yayımladı ve ileri düzey yapay zekanın hızını yalnızca ön eğitim kaybıyla değil, birden çok yetenek ve risk ölçüsüyle sınırlamayı önerdi. Şirketin kurucu ortağı ve baş bilim sorumlusu Jared Kaplan, OpenAI baş bilim sorumlusu Jakub Pachocki'nin 22 Kasım 2026'daki önerisine yanıt veriyor. Bu öneri ortak değerlendirme ve şeffaflık standartlarını, perplexity gibi ölçülere dayalı ortak sınırlarla birleştiriyordu.

Kaplan paylaşımı olumlu karşılıyor, ancak yalnızca kayıp sınırlandığında pekiştirmeli öğrenme (RL) ile sağlanan kazançların kaçırılacağını, bunun da RL'ye yönelimi artırabileceğini savunuyor. Örneğin Claude 3.5, 3.6 ve 3.7 Sonnet'in ön eğitim kayıpları neredeyse aynıyken Anthropic'in iç yetenek ölçeği AECI'daki puanları 130'dan 133'e ve 140'a çıktı. OpenAI'ın ölçeğinde GPT-4.5'in kaybı o3'ten düşük (yaklaşık 0,876'ya karşı 0,902) ama AECI puanı daha düşük (137'ye karşı 149).

Karşılaştırmalar birebir değil: her laboratuvar kaybı kendi kod tabanında ölçüyor, Claude modelleri en iyi iç ayarlarla, OpenAI sonuçları ise herkese açık ayarlarla test edilmiş. Kaplan ayrıca bir ölçü hedef haline gelirse geliştiricilerin nihai modeli zayıflatmadan o sayıyı kötüleştirebileceğini, yüksek kaybın ise bir modelin yeteneklerine üst sınır koymadığını belirtiyor.

Önerilen çerçeve; kaybı korumayı, ince ayarla elde edilen erken ölçümleri, eğitim sonrası yetenek toplamını, modellerin denetimden kaçma davranışını ve yapay zekanın yapay zeka araştırmasını ne kadar hızlandırdığını birlikte izlemeyi içeriyor. Geliştiricilerin içinde çalışan, çalışan benzeri erişimi olan bağımsız değerlendiriciler de öneriler arasında.
