KURULUM (Node.js 18+ gerekir)
1) Bu klasörde:  npm install
2) Başlat:       IP_SALT=kendi-gizli-kelimen node server.js     (varsayılan adres: http://localhost:3000)
3) Proxy (Nginx/Cloudflare) arkasındaysan:  TRUST_PROXY=1 node server.js

KAYIT: data/destekler.json  -> isim, IP (düz), saat ve bitis (12 saat sonrası)
IP varsayılan olarak düz yazılır. Karma (hash) istersen: STORE_RAW_IP=0 node server.js
Sınırı sıfırlamak için data/destekler.json dosyasındaki ilgili kayıtları sil.
