# YZ Gündemi mobil uygulaması: tasarım (5 Aralık 2026)

## Amaç
Sadık okuyucu yaratmak ve okuru günde 3 bildirimle uygulamaya geri getirmek. Aynı kod iPhone ve Android'de çalışacak, önce iOS yayına çıkacak.

## Hedefler
- Telefona özel, hızlı bir haber listesi ve haber okuma ekranı. Site uygulamanın içinde açılmayacak.
- Her gün 09:00, 12:30 ve 18:30'da (İstanbul saati) en yeni manşetle push bildirimi gidecek. 12:30 ve 18:30, 12 ve 18 haber turlarının bitmesini beklemek için seçildi (Ali onayladı). Saatler sonradan kolayca değiştirilebilecek.
- Kaydedilen haberler internet olmadan da okunabilecek.
- Bildirime dokununca ilgili haber doğrudan açılacak.

## Kapsam dışı (ilk sürüm)
Üyelik ve giriş, yorumlar, İngilizce sürüm, ana ekran widget'ı, uygulama içi reklam.

## Olmaması gerekenler
- Sitenin olduğu gibi gösterildiği bir uygulama. Apple'ın 4.2 yönergesine takılır.
- Yeni haber yokken bildirim gönderilmesi ya da aynı haberin iki kez gönderilmesi.

## Kısıtlar
- Haber turları cron-job.org ile tetikleniyor. Bildirim turu da cron-job.org ile tetiklenecek, başka bir zamanlayıcı kullanılmayacak.
- Maliyet en düşük düzeyde tutulacak. Kullanılan hizmetlerin hepsi ücretsiz katmanda: Firebase Cloud Messaging, Expo EAS ücretsiz plan, GitHub Actions.
- Hesaplar kişisel açılacak: Apple Developer (yıllık 99 $), Google Play (bir kerelik 25 $). İkisi de henüz yok. Apple'ın kimlik onayı 1-2 gün sürebiliyor, mağazaya gönderme bu onaya bağlı. Geliştirme onay beklenirken başlayabilir.
- Yeni kişisel Google Play hesaplarında, uygulama herkese açılmadan önce 12 test kullanıcısıyla 14 günlük kapalı test zorunlu. Android yayın takvimi buna göre planlanmalı.

## Yaklaşımlar
1. Mevcut Swift uygulaması (`ios/`): hazır, ama Mac gerektiriyor, Android için ayrıca yazılması gerekiyor ve bildirim saatleri garanti değil. **Seçilmedi.**
2. **React Native (Expo): seçildi.** Tek kod iki platformda çalışıyor, bulutta derleniyor, arayüz telefona özel. Seçen: Ali.
3. Sunucusuz yerel bildirimler: bildirimde gerçek manşet olmuyor, geri getirme gücü zayıf. **Seçilmedi.**

## Tasarım
**Kod yeri:** Repoda yeni `mobile/` klasörü. Expo (güncel SDK), TypeScript, expo-router. Eski `ios/` klasörü, yeni uygulama mağazaya çıkınca silinecek.

**Veri:** Uygulama mevcut `/uygulama/son-haberler.json` akışını kullanacak. Akışa görsel adresi eklenecek. Haber gövdesi için `/uygulama/haber/<id>.json` adlı yeni statik uç noktalar açılacak: başlık, spot, gövde, görsel, kaynaklar, kategori ve tarih. Hepsi Astro derlemesinde üretilecek, sunucu gerekmeyecek.

**Ekranlar:**
- **Gündem:** En üstte manşet kartı. Altında görselli haber listesi, kategori çipleri ve aşağı çekince yenileme.
- **Haber:** Haber telefona özel ekranda gösterilecek. Kaydet ve paylaş düğmeleri olacak. Kaynak bağlantıları tarayıcıda açılacak.
- **Kaydedilenler:** Haberin tamamı telefonda saklanacak, internet olmadan okunabilecek.
- **Ayarlar:** Bildirim aç/kapa, site, künye ve gizlilik bağlantıları.

Renkler ve yazı tipleri sitenin DESIGN.md dosyasından gelecek.

**Bildirim:** Uygulama, Firebase Cloud Messaging'de `haberler` konusuna abone olacak. Böylece kullanıcı kaydı için veritabanı gerekmeyecek. cron-job.org günde 3 kez yeni `app-push.yml` workflow'unu tetikleyecek. Workflow son manşeti alıp FCM HTTP v1 ile gönderecek. Gönderilen son haberin kimliği `data/app-push-son.json` dosyasında tutulacak. Yeni haber yoksa o turda bildirim gönderilmeyecek.

**Ölçüm:** Firebase Analytics ile geri dönme oranı (D1/D7/D30) ve bildirim açılma oranı ölçülecek. Hedefin ölçüsü bu iki sayı. Ölçüm, kullanıcının izin vermesine bağlı olacak.

**Derleme ve yayın:** EAS Build ile derlenecek, EAS Submit ile App Store Connect'e ve Google Play'e gönderilecek. Mac gerekmeyecek.

## Ali'nin yapacakları
- Apple Developer ve Google Play hesaplarını açmak.
- Firebase projesi ve Expo hesabı oluşturmak.
- APNs anahtarını Firebase'e yüklemek.
- cron-job.org'a 3 bildirim işi eklemek.

## Uygulayıcıya kalanlar
Kütüphane sürümleri, liste performansı, boş, hata ve yükleniyor durumları, uygulama simgesi ve açılış ekranı (sitedeki logodan).
