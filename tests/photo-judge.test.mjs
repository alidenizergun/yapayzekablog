import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { makeJudge, previewOf } from '../scripts/photo-judge.mjs';

const IMG = fs.readdirSync('public/foto').find((f) => f.endsWith('-480.webp'));
const c = (text) => ({ text, image: `public/foto/${IMG}` });
const fake = (answers) => {
  const calls = [];
  return { calls, messages: { create: async (req) => { calls.push(req); return { content: [{ type: 'text', text: answers.shift() }] }; } } };
};

test('seçim görselin kendisiyle yapılır ve ikinci denetimden geçer', async () => {
  const a = fake(['1', 'Bir araç dış görünümü.\nUYGUN']);
  assert.equal(await makeJudge(a)('haber', [c('x'), c('y')]), 1);
  assert.equal(a.calls[0].messages[0].content.filter((b) => b.type === 'image').length, 2);
});

test('denetimden geçemeyen aday elenir, kalanlardan yeniden seçilir', async () => {
  const a = fake(['0', 'Direksiyon görünüyor.\nUYGUNSUZ', '0', 'Sorun yok.\nUYGUN']);
  assert.equal(await makeJudge(a)('haber', [c('x'), c('y')]), 1);
});

test('görseli alınamayan aday seçilemez', async () => {
  const a = fake([]);
  assert.equal(await makeJudge(a)('haber', [{ text: 'x', image: 'public/foto/yok.webp' }]), -1);
  assert.equal(a.calls.length, 0);
});

test('önizleme adresi: Pixabay yerel dosya, Unsplash küçük boy', () => {
  assert.equal(previewOf({ url: '/foto/px-1' }), 'public/foto/px-1-800.webp');
  assert.match(previewOf({ url: 'https://images.unsplash.com/photo-1?ixid=a' }), /&w=640/);
});
