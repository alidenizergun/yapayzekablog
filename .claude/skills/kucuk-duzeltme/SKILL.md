---
name: kucuk-duzeltme
description: YZ Gündemi sitesinde küçük, net düzeltmeler - bir metni, etiketi, menü adını, footer satırını, renk/boşluk gibi tek bir stil ayarını değiştirmek ya da tek dosyalık basit bir düzenleme. Yeni özellik, tasarım, 3B sahne, haber hattı veya birden çok sayfayı etkileyen yapısal işler için kullanılmaz.
model: sonnet
---

# Küçük düzeltme (Sonnet ile)

Bu beceri, kısa ve net istekleri daha ucuz modelle yapmak içindir. İş beklenenden büyük çıkarsa (birden çok bileşen, tasarım kararı, belirsiz istek) dur ve kullanıcıya bunun daha büyük bir iş olduğunu söyle.

1. Değişecek metni `grep -rn` ile bul (src/ altında; i18n için `T('tr', 'en')` çiftlerini birlikte güncelle).
2. Değişikliği yap. Türkçe yazımda TDK, "yapay zeka" şapkasız.
3. `npx astro build` ile derlemenin geçtiğini doğrula (yalnızca stil/metin değiştiyse son 3 satıra bakmak yeter).
4. Commit ve push: `git commit` mesajı Türkçe, sonunda şu iki satır:
   ```
   Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
   Claude-Session: <bu oturumun bağlantısı>
   ```
   ardından `git pull -q --rebase && git push -q`.
5. Kullanıcıya bir iki cümleyle neyin değiştiğini söyle.
