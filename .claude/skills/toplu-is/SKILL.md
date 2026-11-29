---
name: toplu-is
description: YZ Gündemi sitesinde tekrarlı ve hacimli işler - araç rehberine çok sayıda araç eklemek, toplu çeviri, sözlüğe çok sayıda terim, haber akışı/kaynak taraması, birçok dosyada aynı mekanik değişiklik. Tasarım ve yayın kararı gerektiren işler için kullanılmaz.
context: fork
agent: hizli
model: haiku
---

# Toplu iş (Haiku yardımcısıyla)

Görev: $ARGUMENTS

1. Mevcut veri biçimini oku (ör. src/lib/tools.js, src/lib/tools-extra.js, src/lib/glossary*.js, scripts/news-feeds.json) ve aynı biçimde ekle.
2. Olgu uydurma: fiyat, tarih, platform gibi bilgiler emin değilsen null bırak.
3. `npx astro build` ile derlemenin geçtiğini kontrol et.
4. Commit yapma. Eklenen/değişen kayıtların listesini ve emin olunmayan noktaları raporla; ana oturum gözden geçirip yayınlar.
