# Pengaturan keamanan saat deploy

Halaman CV tetap publik. Proteksi tambahan diarahkan ke API, preview deployment, dan akun hosting supaya pengunjung biasa tidak diminta melewati challenge.

## Jika deploy di Vercel

1. **Lindungi preview.** Aktifkan Standard Deployment Protection untuk preview dan URL deployment; biarkan domain produksi tetap bisa dibuka publik.
2. **Batasi API di Firewall.** Buat aturan terpisah untuk `/api/chat-ai`, `/api/session`, dan `/api/challenge`. Pilih hitungan berdasarkan IP dan mulai dengan aksi **Log**. Pantau trafik normal, lalu ubah aksi ke **Rate Limit** dan gunakan 429 saat melewati ambang. Jangan pasang challenge pada seluruh situs atau halaman CV.
3. **Awasi AI.** Aktifkan notifikasi pemakaian/biaya pada layanan AI, serta peringatan Firewall untuk lonjakan trafik. Batas `Map` di aplikasi hanya berlaku pada satu proses/wilayah; jangan mengandalkannya sebagai batas global biaya.
4. **Simpan log jangka panjang.** Jika tersedia, kirim log melalui Log Drains ke penyimpanan yang aksesnya dibatasi.
5. **Simpan rahasia per lingkungan.** Atur `COOKIE_SECRET` dengan nilai acak minimal 32 karakter. Jika memakai `INTERNAL_API_SECRET` terpisah, gunakan nilai acak minimal 32 karakter juga. Atur Production, Preview, dan Development secara terpisah; jangan beri awalan `NEXT_PUBLIC_` pada rahasia.

Vercel menyediakan mitigasi DDoS di tingkat platform; aturan rate limit WAF perlu diatur pada Firewall proyek. [DDoS Vercel](https://vercel.com/docs/vercel-firewall/ddos-mitigation) · [Rate limiting WAF](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting) · [Deployment Protection](https://vercel.com/docs/deployment-protection)

## DNS dan subdomain

- Aktifkan DNSSEC pada penyedia DNS/registrar, lalu pastikan status tanda tangan DNS sudah terkonfirmasi.
- HSTS aplikasi memakai `includeSubDomains`. Pastikan semua subdomain yang masih dipakai, termasuk layanan lama, mendukung HTTPS sebelum mengandalkan pengaturan ini.
- Jika memakai Cloudflare sebagai proxy, batasi akses origin agar trafik hanya datang melalui Cloudflare. Hindari membuka alamat origin atau URL deployment alternatif tanpa proteksi.

[Panduan DNSSEC Cloudflare](https://developers.cloudflare.com/registrar/get-started/enable-dnssec/) · [Panduan origin dan DDoS Cloudflare](https://developers.cloudflare.com/ddos-protection/best-practices/proactive-defense/)

## GitHub

- Aktifkan **Dependabot alerts** dan **Dependabot security updates** pada Settings → Security and analysis. `.github/dependabot.yml` sudah mengatur pembaruan mingguan untuk npm dan GitHub Actions.
- Pastikan workflow CodeQL dan Quality checks aktif di tab Actions. Jangan gabungkan perubahan dependency yang gagal lint, typecheck, build, atau CodeQL.
- Lindungi branch `main`: wajibkan pull request dan hasil **Quality checks** serta CodeQL lulus sebelum merge, supaya deploy produksi tidak mendahului pemeriksaan.
- Aktifkan secret scanning/push protection jika tersedia, lalu ganti rahasia jika pernah masuk ke Git atau log.

## Kode frontend

- Build produksi meng-obfuscate nama lokal pada chunk JavaScript milik proyek yang tercatat di manifest client Next.js. Chunk vendor dan runtime framework dilewati.
- Ini hanya mempersulit pembacaan; browser tetap harus bisa menjalankan JavaScript. Jangan pernah menaruh API key, rahasia, atau keputusan otorisasi hanya di frontend.
- Source map browser produksi dinonaktifkan. Encoding string tidak dipakai karena uji lokal membuat bundle bertambah besar; anti-debug tetap mati agar tidak mengganggu browser dan DevTools.
