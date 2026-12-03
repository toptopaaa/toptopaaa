# TOPTOPAAA.COM

Website portofolio Moh. Nurul Mustofa. Situs ini statis: tidak ada admin, database, atau server. Semua konten diedit langsung di GitHub lewat browser.

## Alur kerja

1. Edit file di GitHub (tombol pensil ✏️ di pojok kanan atas file).
2. Klik **Commit changes** lalu pilih **Commit directly to the main branch**.
3. Cloudflare Pages otomatis membangun ulang situs dalam beberapa menit.

## Yang bisa diedit

- `data/site.ts`: nama, email, WhatsApp, teks hero, dan link sosial media.
- `data/projects.ts`: daftar karya. Untuk gambar baru, upload ke folder `public/work/`.
- `data/expertise.ts`: daftar layanan.
- `data/toolkit.ts`: daftar tools.
- `data/testimonials.ts`, `data/posts.ts`: testimoni dan post. Masih berisi placeholder.

## Deploy

Situs dibangun oleh Cloudflare Pages. Pengaturan build:

- Build command: `npm run build`
- Build output directory: `out`
- Environment variable: `NODE_VERSION` = `22`

## Rute

- `/` beranda
- `/work`, `/services`, `/toolkit`, `/contact` memakai isi beranda, lalu menggulir ke bagian yang sesuai
- `/work/[slug]` halaman detail project
- `/sitemap.xml` dan `/robots.txt` dibuat otomatis saat build

## TODO pemilik

- Isi Instagram URL di `data/site.ts`, atau kosongkan.
- Isi detail project di `data/projects.ts`: client, tahun, role, overview, deliverables, dan alt text cover. Judul dan kategori masih diambil dari nama file, jadi cek ulang.
- Tambahkan project dan testimoni asli.
- Ganti favicon placeholder.
- Verifikasi klaim brand identity, logo design, dan international clients.
