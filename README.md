# Maison Aurum — Website Penjualan Parfum Mewah

Project Web Technology (Next.js 15 + Node.js + PostgreSQL). Tema hitam, emas, dan krem.

Kelompok:
- Adit Ramadhan (S3420230033)
- Dendi Yusro Romadon (S3420230013)
- Dimas Malikusshaleh (S3420230025)

## Fitur
- Katalog parfum, kategori Pria / Wanita / Unisex, cari, urutkan, halaman
- Detail parfum: piramida aroma (nada atas/tengah/dasar), stok, rating
- Keranjang belanja, wishlist, checkout, riwayat pesanan, batalkan pesanan
- Ulasan dan rating pelanggan
- Login, daftar, logout (NextAuth, kata sandi di-hash bcrypt)
- Panel admin `/admin`: dashboard (kartu ringkasan, grafik pendapatan bulanan naik/turun, status pesanan, parfum terlaris, stok menipis, riset bulanan), CRUD produk + stok, kelola transaksi dan status

## Menjalankan di laptop
```
npm install
npm run setup      # membuat file .env + AUTH_SECRET
# buka .env, isi POSTGRES_URL, simpan
npm run seed       # membuat tabel + 13 parfum contoh + akun
npm run dev        # buka http://localhost:3000
```

Akun contoh (dari seed):
- Admin: `admin@parfum.id` / `Admin12345`
- Pelanggan: `customer@parfum.id` / `Customer123`

## Data demo untuk grafik dashboard
```
npm run seed:demo          # menambah ~87 pesanan demo Januari - bulan ini
npm run seed:demo:hapus    # menghapus semua pesanan demo (pesanan asli aman)
```
Grafik dihitung dari pesanan berstatus Dibayar / Dikirim / Selesai. Bulan yang pendapatannya naik berwarna emas, yang turun berwarna rose.

## Deploy ke Vercel
1. Push ke GitHub (file `.env` tidak ikut karena ada di `.gitignore`).
2. Import repo di Vercel, lalu isi Environment Variables: `POSTGRES_URL` dan `AUTH_SECRET`.
3. Deploy. Jalankan `npm run seed` sekali dari laptop ke database yang sama.

## Mengganti nama toko / anggota
Edit `app/lib/site.ts`.

## Foto produk
Secara bawaan botol digambar dengan SVG. Untuk foto asli, buka Admin > Produk > Ubah, lalu isi "Link Foto Produk".
