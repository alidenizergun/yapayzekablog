# YZ Gündemi Mobil Uygulaması Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** iPhone ve Android'de çalışan, yzgundemi.com haberlerini telefona özel ekranlarda gösteren ve günde 3 kez manşet bildirimi gönderen Expo uygulaması.

**Architecture:** Site (Astro) derlemede `/uygulama/son-haberler.json` (liste) ve `/uygulama/haber/<id>.json` (gövde) statik dosyalarını üretir. `mobile/` altındaki Expo uygulaması bunları okur; kaydedilenleri AsyncStorage'da tam haliyle saklar; FCM `haberler` konusuna abone olur. `app-push.yml` workflow'u cron-job.org tetiklemesiyle son manşeti FCM HTTP v1 ile yollar.

**Tech Stack:** Astro 7 (mevcut), Expo (güncel SDK) + expo-router + TypeScript, @react-native-firebase/app + messaging + analytics, @react-native-async-storage/async-storage, react-native-markdown-display, expo-image, jest-expo + @testing-library/react-native, Node `node:test` (site ve push betiği), EAS Build/Submit.

**Spec:** `docs/superpowers/specs/2026-12-05-mobil-uygulama-design.md`

## Global Constraints

- Bildirim saatleri: 09:00, 12:30, 18:30 (Europe/Istanbul); yalnızca cron-job.org tetikler (`workflow_dispatch`), workflow'da `schedule:` yok.
- Yeni haber yoksa bildirim yok; aynı haber iki kez gönderilmez (`data/app-push-son.json`).
- Site uygulamada WebView ile gösterilmez; dış bağlantılar sistem tarayıcısında açılır.
- İlk sürüm yalnızca Türkçe; üyelik, yorum, widget, reklam yok.
- Ücretli hizmet yok (FCM, EAS free, GitHub Actions).
- Renkler/yazı tipleri DESIGN.md'den: `--bg #FFFFFF/#121212`, `--fg #141414/#F2F1EE`, `--muted #5A5753/#A9A6A0`, `--soft #F4F3F0/#1D1C1B`, `--line #E6E4E0/#2E2D2B`, `--accent #CF2E13/#E5452A`, `--accent-text #B32610/#FF7A62`; başlık Schibsted Grotesk, arayüz Inter, gövde Source Serif 4. Açık ve koyu tema.
- Analytics yalnızca kullanıcı izin verirse açılır (varsayılan kapalı).
- Paket kimliği: `com.yzgundemi.app` (iOS ve Android).
- Sitede görsel kuralı: illüstrasyon yok, yalnızca gerçek foto/logo — uygulama da sitenin seçtiği görseli kullanır, kendi görsel üretmez.

## Review Focus

1. İnternet yokken uygulama açılır → boş ekran değil, "Bağlantı yok" + son başarılı listenin önbelleği gösterilmeli (Task 3 testi).
2. Bildirimdeki haber kimliği artık akışta yoksa (silinmiş/yeniden adlandırılmış) → haber ekranı hata durumu gösterip çökmemeli (Task 4 testi).
3. Akışta görseli olmayan haber (`image: null`) → kart görselsiz düzgün çizilmeli (Task 3 testi).
4. FCM gönderimi hata verirse (`401/500`) → `app-push-son.json` güncellenmemeli, workflow kırmızı bitmeli ki tekrar denensin (Task 6 testi).
5. Aynı kimliğe sahip haber iki kez kaydedilirse → Kaydedilenler'de tek kayıt olmalı (Task 5 testi).

---

### Task 1: Site — uygulama veri uçları

**Files:**
- Modify: `src/pages/uygulama/son-haberler.json.js`
- Create: `src/pages/uygulama/haber/[id].json.js`
- Create: `src/lib/app-feed.js`
- Test: `tests/app-feed.test.mjs`
- Modify: `package.json` (`"test": "node --test tests/"`)

**Interfaces:**
- Produces: `toListItem(entry, site): {id, title, spot, category, categorySlug, url, date, image: string|null}`; `toDetail(entry, site): ListItem & {body: string, sources: {title,url,publisher?}[], keyPoints: string[]}`. Akış JSON: `{version: 2, leadId: string|null, items: ListItem[]}`. `leadId` = `pickLead(news)` kimliği.

- [ ] **Step 1: Test yaz** — `toListItem` için sahte entry (`id: '2026-11-05-ornek.md'`, `data` alanları, `photo.url` dahil): `id === 'ornek'`, `image` mutlak URL, `photo`/`brand` yoksa `image === null` değil `ogImageFor` sonucu; `toDetail` `body` = `entry.body`, `sources` aynen.
- [ ] **Step 2: `npm test` → FAIL (modül yok).**
- [ ] **Step 3: `src/lib/app-feed.js` yaz** — `image` için `ogImageFor(entry)` kullan, göreliyse `new URL(x, site).href`. `ogImageFor` `fs` kullandığından testte `public/` yolu yoksa `null` döner; buna göre beklenti `/og/site.png` mutlak hali.
- [ ] **Step 4: Uçları güncelle** — liste: `version: 2`, `leadId`, `items` 40 haber. Detay: `getStaticPaths` tüm haberler için, `GET` → `toDetail`.
- [ ] **Step 5: `npm test` ve `npm run build` → PASS; `dist/uygulama/haber/<bir-id>.json` var.**
- [ ] **Step 6: Commit** `feat(site): mobil uygulama için liste ve haber JSON uçları`

> Not: Eski Swift uygulaması `version`'ı okumuyor; `items` alanları geriye uyumlu kalır.

### Task 2: Expo iskeleti ve tema

**Files:**
- Create: `mobile/` (`npx create-expo-app@latest mobile -t default` sonra örnek ekranlar silinir), `mobile/app.json`, `mobile/eas.json`, `mobile/src/theme.ts`, `mobile/app/_layout.tsx`, `mobile/app/(tabs)/_layout.tsx`
- Test: `mobile/src/__tests__/theme.test.ts`

**Interfaces:**
- Produces: `colors(scheme: 'light'|'dark'): Record<'bg'|'fg'|'muted'|'soft'|'line'|'accent'|'accentText', string>`; `fonts = {display, body, serif}`; sekmeler `index` (Gündem), `kaydedilenler`, `ayarlar`; yığın rotası `haber/[id]`.

- [ ] **Step 1: Test** — `colors('light').accent === '#CF2E13'`, `colors('dark').bg === '#121212'`.
- [ ] **Step 2: `cd mobile && npx jest` → FAIL.**
- [ ] **Step 3: theme.ts, layout'lar, `app.json`** (`name: "YZ Gündemi"`, `slug: "yzgundemi"`, `ios.bundleIdentifier` ve `android.package` = `com.yzgundemi.app`, simge `../public/icon-512.png`'den, `scheme: "yzgundemi"`), fontlar `expo-font` ile. `eas.json`: `development`, `preview`, `production` profilleri.
- [ ] **Step 4: `npx jest` PASS; `npx expo export --platform ios` hatasız.**
- [ ] **Step 5: Commit** `feat(mobile): Expo iskeleti, tema ve sekmeler`

### Task 3: Gündem ekranı

**Files:**
- Create: `mobile/src/api.ts`, `mobile/src/components/NewsCard.tsx`, `mobile/app/(tabs)/index.tsx`
- Test: `mobile/src/__tests__/api.test.ts`, `mobile/src/__tests__/gundem.test.tsx`

**Interfaces:**
- Produces: `type ListItem` (Task 1 ile aynı alanlar); `fetchFeed(): Promise<{leadId: string|null, items: ListItem[], fromCache: boolean}>` — başarılı yanıtı AsyncStorage `feed:v2`'ye yazar, ağ hatasında önbelleği `fromCache: true` ile döner, önbellek de yoksa fırlatır. `fetchDetail(id: string): Promise<Detail>`. `BASE = 'https://yzgundemi.com'`.

- [ ] **Step 1: Testler** — fetch mock'uyla: başarıda `fromCache false`; ağ hatası + önbellek → `fromCache true` ve aynı items; ağ hatası + boş önbellek → reject. Ekran: `leadId` haberi en üstte büyük kartta; `image: null` olan kart görselsiz render olur; `fromCache` iken "Bağlantı yok, kayıtlı liste gösteriliyor" yazısı görünür; kategori çipine dokununca yalnızca o kategori listelenir.
- [ ] **Step 2: FAIL.**
- [ ] **Step 3: Uygula** — FlatList, aşağı çek yenile, `expo-image`, tarih yalnızca gün (saat yok, site kuralı). Karta dokununca `router.push('/haber/' + id)`.
- [ ] **Step 4: PASS.**
- [ ] **Step 5: Commit** `feat(mobile): Gündem ekranı, önbellekli akış`

### Task 4: Haber ekranı

**Files:**
- Create: `mobile/app/haber/[id].tsx`
- Test: `mobile/src/__tests__/haber.test.tsx`

**Interfaces:**
- Consumes: `fetchDetail`, `isSaved/toggleSave` (Task 5 — bu task'ta Task 5'ten önce yapılıyorsa düğme Task 5'te bağlanır).
- Produces: derin bağlantı `yzgundemi://haber/<id>` ve `https://yzgundemi.com/haber/<id>/` bu ekranı açar.

- [ ] **Step 1: Test** — detay mock'u: başlık, spot, markdown gövde, kaynak listesi görünür; kaynak bağlantısına dokununca `Linking.openURL` çağrılır; `fetchDetail` 404 ile reddederse "Bu haber bulunamadı" ve "Gündeme dön" görünür, çökmez; paylaş düğmesi `Share.share({url})`.
- [ ] **Step 2: FAIL. Step 3: Uygula** (gövde `react-native-markdown-display`, Source Serif). **Step 4: PASS.**
- [ ] **Step 5: Commit** `feat(mobile): haber okuma ekranı`

### Task 5: Kaydedilenler

**Files:**
- Create: `mobile/src/saved.ts`, `mobile/app/(tabs)/kaydedilenler.tsx`
- Modify: `mobile/app/haber/[id].tsx` (kaydet düğmesi)
- Test: `mobile/src/__tests__/saved.test.ts`

**Interfaces:**
- Produces: `listSaved(): Promise<Detail[]>` (yeniden eskiye), `isSaved(id): Promise<boolean>`, `toggleSave(d: Detail): Promise<boolean>` (yeni durum). Depo anahtarı `saved:v1`. Kayıtlı haber açılırken ağ yoksa `Detail` depodan okunur.

- [ ] **Step 1: Test** — kaydet → listede 1; aynı id ikinci `toggleSave` → kaldırır; aynı id iki farklı nesneyle art arda kaydetme denemesi tek kayıt bırakır; ağ yokken kayıtlı haber ekranı depodan gösterir.
- [ ] **Step 2–4: FAIL → uygula → PASS. Step 5: Commit** `feat(mobile): çevrimdışı kaydedilenler`

### Task 6: Push gönderimi (sunucu tarafı)

**Files:**
- Create: `scripts/app-push.mjs`, `.github/workflows/app-push.yml`, `data/app-push-son.json` (`{"id": null}`)
- Test: `tests/app-push.test.mjs`

**Interfaces:**
- Produces: `decide(feed, last): {send: false} | {send: true, id, title, body}` — `feed.leadId` yoksa `items[0]`; `id === last.id` ise `send: false`. Mesaj: `title` = haber başlığı, `body` = spot (≤ 150 karakter, kelime sınırında `…`), `data: {id}`, `topic: 'haberler'`, iOS `sound: default`, Android kanal `haberler`.
- `main()`: akışı `https://yzgundemi.com/uygulama/son-haberler.json`'dan alır, `decide`, gönderir (FCM HTTP v1, `google-auth-library` ile servis hesabı `FCM_SERVICE_ACCOUNT` secret'ı), başarıdaysa dosyayı yazar; HTTP hatasında dosyaya dokunmadan `process.exit(1)`.

- [ ] **Step 1: Testler** — aynı id → `send:false`; yeni id → `send:true` ve body 150 karakteri aşmaz; `leadId` null → `items[0]`; gönderim fonksiyonu mock 500 döndürünce dosya değişmez ve hata fırlar.
- [ ] **Step 2–4: FAIL → uygula → PASS.**
- [ ] **Step 5: Workflow** — yalnızca `workflow_dispatch`; `permissions: contents: write`; `concurrency: app-push`; betiği çalıştırır, `data/app-push-son.json` değiştiyse commit+push (news.yml'deki commit adımı kalıbını kullan). Aksiyonlar mevcut workflow'lar gibi SHA ile sabitlenir.
- [ ] **Step 6: Commit** `feat: manşet push bildirimi workflow'u`

### Task 7: Bildirim aboneliği, Ayarlar ve ölçüm (uygulama tarafı)

**Files:**
- Create: `mobile/src/push.ts`, `mobile/src/consent.ts`, `mobile/app/(tabs)/ayarlar.tsx`
- Modify: `mobile/app/_layout.tsx` (bildirime dokununca yönlendirme, ilk açılışta izin akışı), `mobile/app.json` (firebase eklentileri, `GoogleService-Info.plist` / `google-services.json` yolları)
- Test: `mobile/src/__tests__/push.test.ts`

**Interfaces:**
- Produces: `enablePush(): Promise<boolean>` (izin ister, verilirse `subscribeToTopic('haberler')`), `disablePush()`, `pushEnabled(): Promise<boolean>`; `routeFromNotification(data): string|null` → `'/haber/' + data.id`; `setAnalyticsConsent(on: boolean)` (`setAnalyticsCollectionEnabled`), varsayılan `false`.

- [ ] **Step 1: Test** — firebase mock: izin reddedilince abone olunmaz ve `false`; `disablePush` `unsubscribeFromTopic('haberler')` çağırır; `routeFromNotification({id:'x'}) === '/haber/x'`, `{}` → `null`; analytics varsayılan kapalı.
- [ ] **Step 2–4: FAIL → uygula → PASS.** Ayarlar: bildirim anahtarı, "Kullanım istatistiği paylaş" anahtarı, site/künye/gizlilik bağlantıları, sürüm.
- [ ] **Step 5: Commit** `feat(mobile): bildirim aboneliği, ayarlar, izinli ölçüm`

### Task 8: Derleme, doküman ve teslim

**Files:**
- Create: `mobile/README.md` (Ali'nin adımları: Expo hesabı, Firebase projesi + iki uygulama, APNs anahtarı yükleme, `FCM_SERVICE_ACCOUNT` secret, cron-job.org'da 3 iş: 09:00, 12:30, 18:30 → `app-push.yml` workflow_dispatch; App Store inceleme notu ve gizlilik etiketi metni)
- Modify: `src/pages/gizlilik.astro` (uygulama bölümü: bildirim konusu aboneliği, izinli Firebase Analytics)

- [ ] **Step 1: `cd mobile && npx jest` ve kökte `npm test && npm run build` → hepsi PASS.**
- [ ] **Step 2: `npx expo-doctor` → sorun yok.**
- [ ] **Step 3: `eas build --platform ios --profile preview`** (Apple hesabı onaylanınca; onaydan önce `--platform android --profile preview` APK ile test).
- [ ] **Step 4: Commit** `docs(mobile): kurulum ve yayın adımları`
