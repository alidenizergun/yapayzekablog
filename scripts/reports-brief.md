# Günlük rapor taraması (YZ Gündemi)

Görevin: siteye eklenebilecek YENİ bir yapay zeka raporu var mı bulmak; varsa `src/lib/reports.js` dosyasına eklemek. Başka hiçbir dosyayı değiştirme.

## Adımlar
1. `src/lib/reports.js` dosyasını oku: mevcut raporları (slug, url, yayıncı, tarih), konu listesini ve kayıt biçimini öğren. `REPORTS_CHECKED` son kontrol tarihidir.
2. Web aramasıyla, son kontrolden bu yana (en fazla son 45 gün) YAYIMLANMIŞ yeni raporları ara. Kapsam: büyük danışmanlık şirketleri (McKinsey, BCG, Deloitte, PwC, KPMG, EY, Accenture, Bain), üniversite ve kurumlar (Stanford HAI, MIT, OECD, IMF, Dünya Bankası, WEF, ILO, IEA, TÜİK), yapay zeka şirketlerinin kendi araştırma raporları (Anthropic Economic Index, OpenAI, Microsoft Work Trend Index, Google), Gartner/IDC/Menlo/a16z gibi tanınmış analiz ve yatırım kuruluşları. Kaynak rapor yapay zekâyla ilgili ve ölçülebilir bulgular içermeli.
3. Aday bulursan: raporun RESMİ sayfasını (yayıncının kendi sitesi ya da basın bülteni) WebFetch ile aç. Rakamları yalnızca bu sayfada GÖRDÜĞÜNDE al. Bulgu başına rakam ve bağlam sayfadaki ifadeyle uyuşmalı. Sayfaya erişemediysen ya da rakamı doğrulayamadıysan o raporu EKLEME.
4. Zaten listede olan (aynı url ya da aynı rapor adı/yıl) raporu tekrar ekleme.
5. En fazla 2 rapor ekle. Yeni rapor yoksa hiçbir dosyayı değiştirme (yalnızca `REPORTS_CHECKED` günceli de değiştirme); bu da geçerli bir sonuçtur. Zorla rapor bulma.

## Kayıt biçimi
Dosyadaki mevcut kayıtlarla birebir aynı alanlar: slug (küçük harf, tire), publisher, title (özgün ad), titleTr (Türkçe ad), date (YYYY-MM-DD, yayın tarihi; tam gün bilinmiyorsa `dateApprox: true`), topics (yalnızca REPORT_TOPICS slug'ları), url (resmi adres, https), method {tr,en} (örneklem/yöntem), summary {tr,en} (2 cümle), findings (3-4 madde: value, tr, en, gerekirse valueEn). Kayıt `REPORTS` dizisine eklenir.
- Her rakam raporun resmi sayfasından olmalı; tahmin ya da başka kaynaktan rakam yazma.
- Kaynağı ve kontrol tarihi olmayan fiyat yazma. Türkçe yazımda TDK; "yapay zeka" şapkasız. İngilizce yerleşik terimleri çevirme (Big Tech, deepfake).
- Para birimi dolar dışındaysa "(yaklaşık X dolar)" ekleme; yalnızca raporun kendi verdiği dolar karşılığını yaz.
- Ekleme yaptıysan `REPORTS_CHECKED` değerini bugünün tarihine (İstanbul) çek.
- Dosyanın geri kalanına, biçimine ve diğer kayıtlara dokunma.
