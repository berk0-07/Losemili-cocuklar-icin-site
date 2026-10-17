import { getStore } from "@netlify/blobs";
import "../../public/filter.js"; // küfür ve anlamsız isim filtresi (globalThis.NameFilter)

const DAY = 12 * 60 * 60 * 1000; // 12 saat
const json = (d, s = 200) =>
  new Response(JSON.stringify(d), {
    status: s,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

export default async (req, context) => {
  const F = globalThis.NameFilter;
  const store = getStore("destekler");
  const url = new URL(req.url);
  const ip = context.ip || req.headers.get("x-nf-client-connection-ip") || "bilinmiyor";
  const ipKey = "ip/" + ip.replace(/[^a-zA-Z0-9.:-]/g, "_");

  const liste = (await store.get("liste", { type: "json" })) || [];

  // Yönetici: tüm kayıtları (isim, IP, saat, bitiş) görmek için
  if (url.pathname === "/api/kayit") {
    const key = process.env.ADMIN_KEY;
    if (!key || url.searchParams.get("anahtar") !== key) return json({ error: "Yetkisiz" }, 403);
    return json(liste);
  }

  const last = await store.get(ipKey, { type: "json" });
  const leftMs = last ? Math.max(0, DAY - (Date.now() - last.time)) : 0;
  const view = () => ({ names: liste.slice(-40).map((x) => x.name), count: liste.length, leftMs });

  if (req.method === "GET") return json(view());
  if (req.method !== "POST") return json({ error: "Geçersiz istek" }, 405);

  let body = {};
  try { body = await req.json(); } catch (e) {}
  const name = String(body.name || "").trim().replace(/\s+/g, " ");

  if (leftMs > 0) return json({ ...view(), error: "Zaten destek oldun." }, 429);
  if (name.length < 2 || name.length > 24) return json({ error: "Lütfen 2 ile 24 harf arasında bir ad yaz." }, 400);
  if (F.bad(name)) return json({ error: "Utanman yok mu? Lütfen kibar bir isim yaz." }, 400);
  if (F.gib(name)) return json({ error: "Bu bir isim gibi görünmüyor. Lütfen gerçek adını yaz." }, 400);

  const now = Date.now();
  await store.setJSON(ipKey, { time: now }); // önce sınırı yaz
  liste.push({ name, ip, time: now, saat: new Date(now).toISOString(), bitis: new Date(now + DAY).toISOString() });
  await store.setJSON("liste", liste);

  return json({ names: liste.slice(-40).map((x) => x.name), count: liste.length, leftMs: DAY });
};

export const config = { path: ["/api/destek", "/api/kayit"] };
