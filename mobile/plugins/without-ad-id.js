// iOS: Firebase Analytics'i IDFA (reklam kimliği) kodu olmadan derler. Gizlilik sayfası: "Reklam kimliği kullanılmaz".
const { withPodfile } = require('expo/config-plugins');

const FLAG = '$RNFirebaseAnalyticsWithoutAdIdSupport = true';
const addFlag = (src) => (src.includes(FLAG) ? src : `${FLAG}\n${src}`);

const withoutAdId = (config) => withPodfile(config, (c) => {
  c.modResults.contents = addFlag(c.modResults.contents);
  return c;
});

module.exports = withoutAdId;
module.exports.addFlag = addFlag;
