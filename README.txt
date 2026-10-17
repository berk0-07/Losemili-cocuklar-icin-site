NETLIFY KURULUM (GitHub'dan)
1) Bu klasörün TÜM içeriğini GitHub reposunun ana dizinine yükle (netlify.toml, package.json, public/, netlify/ ...).
2) Netlify > Site configuration > Environment variables > ADMIN_KEY ekle (kendi belirlediğin uzun gizli bir kelime).
3) Deploy et. Ayarlar netlify.toml'dan okunur: publish = public, functions = netlify/functions. Build command boş kalabilir.

KAYITLARI GÖRMEK: https://SITEN.netlify.app/api/kayit?anahtar=ADMIN_KEY_DEGERIN
  -> isim, IP, saat ve bitis (12 saat sonrası) listesi (JSON)
Süre: netlify/functions/destek.mjs içindeki DAY (12 saat).
