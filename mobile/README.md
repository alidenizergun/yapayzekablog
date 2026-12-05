# YZ Gündemi mobil uygulaması

iPhone ve Android için tek kod (Expo, React Native). Site uygulamanın içinde açılmaz; haberler telefona özel ekranlarda gösterilir.

- **Gündem:** Manşet, görselli haber listesi, kategori süzme, aşağı çekip yenileme. İnternet yoksa son indirilen liste gösterilir.
- **Haber:** Başlık, spot, "Kısaca", gövde, kaynaklar (tarayıcıda açılır), kaydet, paylaş.
- **Kaydedilenler:** Haberin tamamı telefonda saklanır, internet olmadan okunur.
- **Ayarlar:** Manşet bildirimleri, izinli kullanım istatistiği, site bağlantıları.
- **Bildirim:** Her gün 09:00, 12:30, 18:30'da (İstanbul) son manşet. Yeni manşet yoksa gönderilmez.

Veri: `https://www.yzgundemi.com/uygulama/son-haberler.json` ve `/uygulama/haber/<id>.json` (site derlemesinde üretilir).

## Ali'nin yapacakları (bir kez)

1. **Apple Developer** (bireysel, 99 $/yıl): onay e-postasını bekle.
2. **Expo hesabı:** expo.dev'de ücretsiz hesap aç.
3. **Firebase projesi** (console.firebase.google.com, ücretsiz):
   - "YZ Gündemi" adlı proje aç (Google Analytics: açık).
   - iOS uygulaması ekle, paket kimliği `com.yzgundemi.app` → `GoogleService-Info.plist` dosyasını indir.
   - Android uygulaması ekle, paket adı `com.yzgundemi.app` → `google-services.json` dosyasını indir.
   - İki dosyayı Claude'a ver (ya da `mobile/` klasörüne koy). Bu dosyalar gizli değildir, repoda durabilir.
4. **APNs anahtarı** (Apple onayından sonra): developer.apple.com › Certificates, IDs & Profiles › Keys › "+" › Apple Push Notifications service (APNs) → `.p8` dosyasını indir. Firebase › Proje ayarları › Cloud Messaging › Apple uygulaması › APNs kimlik doğrulama anahtarı'na yükle (Key ID ve Team ID ile).
5. **Servis hesabı secret'ı:** Firebase › Proje ayarları › Hizmet hesapları › "Yeni özel anahtar oluştur" → JSON iner. GitHub › Settings › Secrets and variables › Actions › `FCM_SERVICE_ACCOUNT` adıyla JSON'un tamamını yapıştır. Bu dosya **gizlidir**; sohbete ya da repoya koyma.
6. **cron-job.org:** 3 iş ekle (Europe/Istanbul saatiyle 09:00, 12:30, 18:30). Her biri:
   - URL: `https://api.github.com/repos/alidenizergun/yapayzekablog/actions/workflows/app-push.yml/dispatches`
   - Yöntem: POST, gövde: `{"ref":"main"}`
   - Başlıklar: haber turu işlerindekiyle aynı (`Authorization: Bearer <token>`, `Accept: application/vnd.github+json`).

## Derleme ve yayın (bulutta, Mac gerekmez)

```sh
cd mobile
npm ci
npx eas-cli@latest login
npx eas-cli@latest init            # projeyi Expo hesabına bağlar
npx expo install --fix             # SDK uyumlu sürümleri doğrular
npx eas-cli@latest build -p android --profile preview      # telefona kurulacak APK (deneme)
npx eas-cli@latest build -p ios --profile production       # App Store derlemesi (Apple hesabı ister)
npx eas-cli@latest submit -p ios                           # App Store Connect'e gönderir
```

Firebase yerel modül kullandığı için uygulama **Expo Go'da çalışmaz**; denemek için `--profile development` ya da `preview` derlemesi kurulur.

**Android:** Yeni kişisel Google Play hesaplarında herkese açık yayından önce 12 test kullanıcısıyla 14 günlük kapalı test zorunlu.

## App Store bilgileri

- **İnceleme notu:** "YZ Gündemi, Türkçe yapay zeka haberlerini okumak için yerel bir uygulamadır. Haberler telefona özel ekranlarda gösterilir; uygulamaya özel özellikler: günde 3 manşet bildirimi, internet olmadan okunabilen kaydedilen haberler, kategori süzme ve paylaşım. Giriş gerekmez."
- **Gizlilik etiketi:** Takip yok. "Kullanım verisi › Ürün etkileşimi" ve "Tanımlayıcılar › Cihaz kimliği" (bildirim ve izinli analiz için), kimlikle eşleştirilmez, takip için kullanılmaz.
- **Gizlilik politikası:** https://www.yzgundemi.com/gizlilik/
- **Kategori:** Haberler. Yaş sınırı: 4+.

## Geliştirme

```sh
npm test            # jest
npm run typecheck
```
