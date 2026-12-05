import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { decide, run } from '../scripts/app-push.mjs';

const item = (id, spot = 'Kısa spot') => ({ id, title: `Başlık ${id}`, spot });
const feed = { leadId: 'b', items: [item('a'), item('b')] };

test('aynı manşet ikinci kez gönderilmez', () => {
  assert.deepEqual(decide(feed, { id: 'b' }), { send: false });
});

test('yeni manşet gönderilir, leadId esas alınır', () => {
  const r = decide(feed, { id: 'a' });
  assert.equal(r.send, true);
  assert.equal(r.id, 'b');
  assert.equal(r.title, 'Başlık b');
});

test('leadId yoksa ilk haber', () => {
  assert.equal(decide({ leadId: null, items: [item('a')] }, { id: null }).id, 'a');
});

test('leadId akışta yoksa ilk haber', () => {
  assert.equal(decide({ leadId: 'x', items: [item('a')] }, { id: null }).id, 'a');
});

test('boş akışta gönderim yok', () => {
  assert.deepEqual(decide({ leadId: null, items: [] }, { id: null }), { send: false });
});

test('gövde 150 karakteri aşmaz ve kelime sınırında …', () => {
  const long = 'kelime '.repeat(60).trim();
  const r = decide({ leadId: 'a', items: [item('a', long)] }, { id: null });
  assert.ok(r.body.length <= 150, r.body.length);
  assert.ok(r.body.endsWith('…'));
  assert.ok(!r.body.endsWith(' …'));
  assert.match(r.body, /kelime…$/);
});

const tmp = () => { const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'push-')), 'son.json'); fs.writeFileSync(f, '{"id":"a"}\n'); return f; };

test('gönderim hata verirse durum dosyası değişmez ve hata fırlar', async () => {
  const f = tmp();
  await assert.rejects(run({ stateFile: f, getFeed: async () => feed, send: async () => { throw new Error('FCM 500'); } }));
  assert.equal(JSON.parse(fs.readFileSync(f, 'utf8')).id, 'a');
});

test('başarılı gönderimde durum dosyası güncellenir', async () => {
  const f = tmp();
  const sent = [];
  const r = await run({ stateFile: f, getFeed: async () => feed, send: async (m) => sent.push(m) });
  assert.equal(r, 'sent');
  assert.equal(sent[0].data.id, 'b');
  assert.equal(sent[0].topic, 'haberler');
  assert.equal(JSON.parse(fs.readFileSync(f, 'utf8')).id, 'b');
});

test('yeni haber yoksa send çağrılmaz', async () => {
  const f = tmp(); fs.writeFileSync(f, '{"id":"b"}');
  let called = false;
  assert.equal(await run({ stateFile: f, getFeed: async () => feed, send: async () => { called = true; } }), 'skipped');
  assert.equal(called, false);
});

test('bozuk servis hesabı JSON içeriği hata mesajına sızmaz', async () => {
  const { parseServiceAccount } = await import('../scripts/app-push.mjs');
  assert.throws(() => parseServiceAccount('{"private_key":"GIZLI-PARCA'), (e) => !e.message.includes('GIZLI') && /geçerli JSON değil/.test(e.message));
  assert.equal(parseServiceAccount('{"a":1}').a, 1);
});
