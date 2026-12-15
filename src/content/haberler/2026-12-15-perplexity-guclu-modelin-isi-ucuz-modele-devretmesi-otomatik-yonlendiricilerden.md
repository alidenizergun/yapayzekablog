---
title: "Perplexity: Güçlü modelin işi ucuz modele devretmesi, otomatik yönlendiricilerden daha iyi sonuç verdi"
spot: "Perplexity'nin 158 ajan görevinde yaptığı testte, Gemini 4 Neon'un alt işleri DeepSeek V4.1-Flash'a devrettiği düzen, iki otomatik model yönlendiricisini geride bıraktı ve maliyeti yarıya yakın düşürdü."
category: arastirma
tags: ["Perplexity", "Ajanlar", "Gemini", "DeepSeek"]
date: 2026-12-15T15:01:27+03:00
image: benchmark
popularity: 40
brand: perplexity
imageQuery: "circuit board closeup"
whyItMatters: "Sonuçlar tek seferlik çalıştırmalara dayanıyor ve Perplexity'nin kendi yönlendirme ürünü bulunuyor; bu yüzden bulgu kesin bir kural olarak değil, bir ilk veri olarak okunmalı."
keyPoints:
  - "Güçlü model ile ucuz model ikilisi görev başına 3,32 dolar harcadı."
  - "Gemini tek başına aynı puanı görev başına 6,32 dolarla aldı."
  - "İki otomatik yönlendirici yaklaşık yüzde 41 puanda kaldı."
byNumbers:
  - value: "158"
    label: "Test edilen görev sayısı"
  - value: "3,32 dolar"
    label: "İkilinin görev başına maliyeti"
  - value: "6,32 dolar"
    label: "Gemini'nin tek başına maliyeti"
  - value: "yüzde 53,1"
    label: "İkilinin puanı"
sources:
  - title: "Perplexity says pairing a strong AI with a cheap one beats automatic model routers on agent tasks"
    url: "https://the-decoder.com/perplexity-says-pairing-a-strong-ai-with-a-cheap-one-beats-automatic-model-routers-on-agent-tasks/"
    publisher: "The Decoder"
---

Perplexity, güçlü bir yapay zeka modelinin alt görevleri daha ucuz bir modele devretmesinin, ajan görevlerinde iki otomatik model yönlendiricisinden daha iyi sonuç verdiğini açıkladı. The Decoder'ın aktardığına göre test 158 görevi kapsıyor; lider model Gemini 4 Neon, alt işleri DeepSeek V4.1-Flash'a devrediyor.

Gemini ve DeepSeek ikilisi görev başına 3,32 dolar maliyetle yüzde 53,1 puan aldı. Gemini tek başına yüzde 53 puan alırken görev başına 6,32 dolar harcadı. OpenRouter Auto Router yüzde 41,4 puan ve 7,06 dolar, TypeSafe Jev Router ise yüzde 40,9 puan ve 6,94 dolar sonucu verdi.

Tasarrufun neredeyse tamamı Perplexity'nin kendi araştırma ölçütü WANDR'dan geldi. TerminalBench 4.1'de ikili, tek başına Gemini ile aynı sonucu daha düşük maliyetle verdi; TerminalBench Science 0.1'de ise daha pahalıya çıktı. İkili ve iki yönlendirici testte yalnızca birer kez çalıştırıldı. Rollerin yer değiştirmesi, yani ucuz modelin lider olması, puanı yüzde 33,5'e düşürdü.

Perplexity, kasımdan beri farklı sağlayıcıların modellerini birbirine bağlayan Orchestrator adlı bir yönlendirme API'si satıyor. Vals AI ise ajan ekiplerinin yararını dört karşılaştırmanın yalnızca birinde ölçebildi; Anthropic de birden çok alt ajan yerine tek bir ana ajan kullanmayı öneriyor.
