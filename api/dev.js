export default async function handler(req, res) {
  const adminPw = process.env.ADMIN_PASSWORD;
  const suppliedPw = req.headers["x-admin-password"] || "";
  if (!adminPw || suppliedPw !== adminPw) {
    return res.status(401).json({ error: "Akses ditolak: password admin salah atau ADMIN_PASSWORD belum diset" });
  }
  const apiKey = process.env.HERO_PAY_APIKEY;
  if (!apiKey) {
    return res.status(500).json({ error: "HERO_PAY_APIKEY belum diset" });
  }
  const action = String(req.query.action || "").trim();

  try {
    if (action === "mutasi") {
      const limit = Math.min(Math.max(Number(req.query.limit || 10), 1), 50);
      const url = `https://pay.malawalipayment.web.id/payment/mutasi-user?apikey=${encodeURIComponent(apiKey)}&limit=${limit}`;
      const upstream = await fetch(url);
      const data = await upstream.json();
      return res.status(upstream.ok ? 200 : 502).json(data);
    }

    if (action === "alias" && req.method === "POST") {
      const aliasPw = process.env.HERO_PAY_ALIAS_PASSWORD;
      if (!aliasPw) {
        return res.status(500).json({ error: "HERO_PAY_ALIAS_PASSWORD belum diset" });
      }
      const invoice = String(req.body?.invoice || "").trim().toUpperCase();
      if (!invoice || !/^[A-Z0-9]{2,12}$/.test(invoice)) {
        return res.status(400).json({ error: "Prefix invoice hanya boleh huruf/angka (2-12 karakter)" });
      }
      const url = `https://pay.malawalipayment.web.id/payment/alias/update?apikey=${encodeURIComponent(apiKey)}&pw=${encodeURIComponent(aliasPw)}&invoice=${encodeURIComponent(invoice)}`;
      const upstream = await fetch(url);
      const data = await upstream.json();
      return res.status(upstream.ok ? 200 : 502).json(data);
    }

    return res.status(400).json({ error: "Action tidak valid (gunakan mutasi atau alias)" });
  } catch (err) {
    return res.status(502).json({ error: "Gagal menghubungi Hero Payment", detail: String(err.message || err) });
  }
}
