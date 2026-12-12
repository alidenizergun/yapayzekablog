// Gizlilik sayfası "reklam kimliği kullanılmaz" diyor; yapılandırma bunu sağlamalı.
const app = require('../../app.json').expo;
const fb = require('../../firebase.json')['react-native'];
const withoutAdId = require('../../plugins/without-ad-id');

test('Firebase reklam kimliği toplamaz', () => {
  expect(fb.google_analytics_adid_collection_enabled).toBe(false);
  expect(fb.analytics_auto_collection_enabled).toBe(false);
});

test('Android AD_ID izni engellenir', () => {
  expect(app.android.blockedPermissions).toContain('com.google.android.gms.permission.AD_ID');
});

test('iOS Podfile IDFA desteği olmadan derlenir', () => {
  expect(app.plugins).toContain('./plugins/without-ad-id');
  const src = "platform :ios, '15.1'\ntarget 'YZGundemi' do\nend\n";
  const out = withoutAdId.addFlag(src);
  expect(out).toMatch(/^\$RNFirebaseAnalyticsWithoutAdIdSupport = true$/m);
  expect(withoutAdId.addFlag(out)).toBe(out);
});

test('iOS: Firebase SPM için dinamik framework bağlama (static desteklenmiyor)', () => {
  const bp = app.plugins.find((p: unknown) => Array.isArray(p) && p[0] === 'expo-build-properties');
  expect(bp[1].ios.useFrameworks).toBe('dynamic');
  expect(bp[1].ios.forceStaticLinking).toBeUndefined();
});
