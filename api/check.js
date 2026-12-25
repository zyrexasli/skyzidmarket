export default async function handler(req, res) {
  const apiKey = process.env.HERO_PAY_APIKEY;
  if (!apiKey) {
    return res.status(500).json({ error: "HERO_PAY_APIKEY belum diset di Environment Variables Vercel" });
  }
  const idtrx = String(req.query.idtrx || "").trim();
  if (!idtrx) {
    return res.status(400).json({ error: "Parameter idtrx wajib diisi" });
  }
  try {
    const url = `https://pay.malawalipayment.web.id/payment/check?apikey=${encodeURIComponent(apiKey)}&idtrx=${encodeURIComponent(idtrx)}`;
    const upstream = await fetch(url);
    const data = await upstream.json();
    return res.status(upstream.ok ? 200 : 502).json(data);
  } catch (err) {
    return res.status(502).json({ error: "Gagal memeriksa transaksi", detail: String(err.message || err) });
  }
}
