# SKYZID MARKET — Vercel Serverless + Hero Payment

Paket siap deploy ke **Vercel** tanpa menaruh API key di kode HTML/JS frontend.

## Environment Variables di Vercel
Masuk ke **Project Settings -> Environment Variables**, lalu tambahkan:
- `HERO_PAY_APIKEY`: API key akun Hero Payment kamu
- `HERO_PAY_ALIAS_PASSWORD`: Password untuk update prefix alias invoice
- `ADMIN_PASSWORD`: Password akses panel **Hero Payment** di Area Admin

## Endpoint Serverless
- `POST /api/create?amount=...` -> `https://pay.malawalipayment.web.id/payment/create`
- `GET /api/check?idtrx=...` -> `https://pay.malawalipayment.web.id/payment/check`
- `DELETE /api/delete?idtrx=...` -> `https://pay.malawalipayment.web.id/payment/delete`
- `GET /api/dev?action=mutasi&limit=10` -> `https://pay.malawalipayment.web.id/payment/mutasi-user`
- `POST /api/dev?action=alias` -> `https://pay.malawalipayment.web.id/payment/alias/update?apikey=...&pw=...&invoice=...`

*Catatan: format URL `alias/update` sudah dirapikan dari typo pada panduan awal.*
*Disarankan segera rotasi/ganti API key jika sebelumnya sempat dibagikan secara terbuka.*
