const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
require('./public/filter.js');
const F = globalThis.NameFilter;

const PORT = process.env.PORT || 3000;
const DAY = 12 * 60 * 60 * 1000; // 12 saat
const FILE = path.join(__dirname, 'data', 'destekler.json');
const SALT = process.env.IP_SALT || 'bunu-degistir';
const RAW_IP = process.env.STORE_RAW_IP !== '0'; // varsayılan: IP düz yazılır. Karma (hash) istersen STORE_RAW_IP=0

const app = express();
// Nginx / Cloudflare gibi bir proxy arkasındaysan TRUST_PROXY=1 yap, yoksa IP'ler hep aynı görünür.
if (process.env.TRUST_PROXY === '1') app.set('trust proxy', true);
app.use(express.json({ limit: '2kb' }));

function load() {
  try { return JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch (e) { return []; }
}
function save(list) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE + '.tmp', JSON.stringify(list, null, 1));
  fs.renameSync(FILE + '.tmp', FILE);
}
function keyOf(req) {
  const ip = req.ip || req.socket.remoteAddress || 'bilinmiyor';
  return RAW_IP ? ip : crypto.createHash('sha256').update(SALT + ip).digest('hex').slice(0, 24);
}
function leftMs(list, k) {
  const last = list.filter(x => x.ip === k).reduce((m, x) => Math.max(m, x.time), 0);
  return Math.max(0, DAY - (Date.now() - last));
}
function view(list, k) {
  return { names: list.slice(-40).map(x => x.name), count: list.length, leftMs: leftMs(list, k) };
}

app.get('/api/destek', (req, res) => {
  res.json(view(load(), keyOf(req)));
});

app.post('/api/destek', (req, res) => {
  const list = load(), k = keyOf(req);
  const name = String((req.body && req.body.name) || '').trim().replace(/\s+/g, ' ');
  if (leftMs(list, k) > 0) return res.status(429).json(Object.assign(view(list, k), { error: 'Zaten destek oldun.' }));
  if (name.length < 2 || name.length > 24) return res.status(400).json({ error: 'Lütfen 2 ile 24 harf arasında bir ad yaz.' });
  if (F.bad(name)) return res.status(400).json({ error: 'Utanman yok mu? Lütfen kibar bir isim yaz.' });
  if (F.gib(name)) return res.status(400).json({ error: 'Bu bir isim gibi görünmüyor. Lütfen gerçek adını yaz.' });
  const now = Date.now();
  list.push({ name, ip: k, time: now, saat: new Date(now).toISOString(), bitis: new Date(now + DAY).toISOString() });
  save(list);
  res.json(view(list, k));
});

app.use(express.static(path.join(__dirname, 'public')));
app.listen(PORT, () => console.log('Site hazır: http://localhost:' + PORT));
