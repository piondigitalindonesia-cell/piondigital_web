# PionDigital Website

Website Next.js untuk PionDigital dengan struktur modular monolith dan WordPress sebagai headless CMS.

## Struktur inti

- `src/app`: route dan layout Next.js App Router
- `src/modules`: domain aplikasi seperti blog dan konten
- `src/components`: komponen UI lintas route
- `src/infrastructure`: adapter eksternal, termasuk WordPress REST API
- `src/lib`: utilitas lintas aplikasi

## Jalankan lokal

```bash
cp .env.example .env.local
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Hubungkan WordPress

Isi `WORDPRESS_API_URL` dengan endpoint REST API WordPress, misalnya:

```text
https://cms.piondigital.id/wp-json/wp/v2
```

Repository blog memetakan respons WordPress ke tipe internal `BlogPost`. UI tidak membaca payload WordPress secara langsung.

## Deploy ke cPanel dengan PM2

Aplikasi ini memerlukan server Node.js; jangan deploy sebagai website statis. Gunakan Node.js 22 (minimum 20.9) dan pastikan provider mengizinkan proses PM2 berjalan terus-menerus serta mengatur reverse proxy domain `piondigital.id` ke `127.0.0.1:3000`. PM2 menjaga proses tetap hidup, tetapi tidak menghubungkan domain ke port aplikasi.

1. Upload source project ke application root di luar `public_html`, termasuk `package-lock.json`, `src`, `public`, `profile-assets`, dan file konfigurasi. Jangan upload `.git`, `node_modules`, `.next`, file `.env*`, atau private key.
2. Dari cPanel Terminal, aktifkan Node.js 22 sesuai konfigurasi hosting. Buat `.env.production` di application root dengan nilai yang diperlukan:

   ```text
   NEXT_PUBLIC_SITE_URL=https://piondigital.id
   WORDPRESS_API_URL=https://cms.piondigital.id/wp-json/wp/v2
   ```

   `WORDPRESS_API_URL` hanya diperlukan jika WordPress dipakai. Jangan commit atau upload file environment yang berisi rahasia ke repository publik.
3. Dari application root, install dependency dan build:

   ```bash
   npm ci
   npm run build
   ```

4. Install PM2 pada environment Node.js yang sama, lalu jalankan aplikasi:

   ```bash
   npm install --global pm2
   pm2 start ecosystem.config.cjs
   pm2 save
   pm2 status
   ```

   Konfigurasi `ecosystem.config.cjs` menjalankan `next start` pada `127.0.0.1:3000`. Ubah port dengan environment variable `PION_PORT` bila port tersebut tidak tersedia, dan minta provider menyesuaikan reverse proxy ke port yang sama.
5. Untuk deploy pembaruan:

   ```bash
   npm ci
   npm run build
   pm2 restart piondigital --update-env
   ```

PM2 mungkin perlu dipulihkan setelah reboot server. Karena perintah `pm2 startup` biasanya memerlukan hak root, minta provider mengatur startup/resurrect untuk akun cPanel Anda. Verifikasi akses domain dan SSL setelah reverse proxy diaktifkan.

## Perintah

```bash
npm run dev
npm run lint
npm run build
npm run start
```
