import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toListItem, toDetail } from '../src/lib/app-feed.js';

const site = 'https://www.yzgundemi.com';
const ctx = {
  site,
  slugOf: (e) => e.id.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, ''),
  newsUrl: (e) => `/haber/${ctx.slugOf(e)}/`,
  catName: (s) => ({ ajanlar: 'Ajanlar' }[s] ?? s),
  imageOf: (e) => e._img,
};
const entry = (over = {}) => ({
  id: '2026-11-05-ornek.md',
  body: 'Gövde **metni**.',
  _img: '/og/haber/ornek.jpg',
  data: {
    title: 'Örnek başlık burada', spot: 'Örnek spot', category: 'ajanlar',
    date: new Date('2026-11-05T09:00:00Z'),
    sources: [{ title: 'Kaynak', url: 'https://ornek.com/a', publisher: 'Örnek' }],
    keyPoints: ['Bir'],
  },
  ...over,
});

test('toListItem alanları ve mutlak adresler', () => {
  const it = toListItem(entry(), ctx);
  assert.deepEqual(it, {
    id: 'ornek', title: 'Örnek başlık burada', spot: 'Örnek spot',
    category: 'Ajanlar', categorySlug: 'ajanlar',
    url: 'https://www.yzgundemi.com/haber/ornek/',
    date: '2026-11-05T09:00:00.000Z',
    image: 'https://www.yzgundemi.com/og/haber/ornek.jpg',
  });
});

test('mutlak görsel adresi korunur, görsel yoksa null', () => {
  assert.equal(toListItem(entry({ _img: 'https://images.unsplash.com/x' }), ctx).image, 'https://images.unsplash.com/x');
  assert.equal(toListItem(entry({ _img: null }), ctx).image, null);
});

test('toDetail gövde, kaynaklar ve kısaca maddeleri', () => {
  const d = toDetail(entry(), ctx);
  assert.equal(d.id, 'ornek');
  assert.equal(d.body, 'Gövde **metni**.');
  assert.deepEqual(d.sources, [{ title: 'Kaynak', url: 'https://ornek.com/a', publisher: 'Örnek' }]);
  assert.deepEqual(d.keyPoints, ['Bir']);
});

test('keyPoints yoksa boş dizi', () => {
  const e = entry(); delete e.data.keyPoints;
  assert.deepEqual(toDetail(e, ctx).keyPoints, []);
});
