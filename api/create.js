export default async function handler(req, res) {
  if (req.method !== "POST" && req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  const apiKey = process.env.HERO_PAY_APIKEY;
  if (!apiKey) {
    return res.status(500).json({ error: "HERO_PAY_APIKEY belum diset di Environment Variables Vercel" });
  }
  const amount = Number(req.query.amount || req.body?.amount || 0);
  if (!Number.isFinite(amount) || amount <= 0) {
    return res.status(400).json({ error: "Nominal pembayaran tidak valid" });
  }
  try {
    const url = `https://pay.malawalipayment.web.id/payment/create?apikey=${encodeURIComponent(apiKey)}&amount=${encodeURIComponent(amount)}`;
    const upstream = await fetch(url);
    const data = await upstream.json();
    return res.status(upstream.ok ? 200 : 502).json(data);
  } catch (err) {
    return res.status(502).json({ error: "Gagal menghubungi Hero Payment", detail: String(err.message || err) });
  }
}
