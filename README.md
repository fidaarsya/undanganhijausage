# Undangan Pernikahan: Sage Royal Enchanted Garden (React + Vite + Motion)

## Menjalankan
    npm install
    npm run dev          # http://localhost:5173/?to=Nama+Tamu
    npm run build        # hasil di folder dist

## Mengedit data
Semua data (nama, tanggal, acara, Maps, Instagram, galeri, love story, live, rekening, QRIS, musik, fitur on/off) ada di
`src/config/wedding.js`. Data di sana masih CONTOH. Ganti dengan data asli Anda.
- Foto mempelai: `groom` dan `bride` dipotong dari satu foto contoh. Ganti dengan foto masing-masing di `public/images/`.
- Galeri/story: taruh foto di `public/images/`, lalu ubah daftar di config.
- Musik: ganti `public/music/lagu.mp3` (nama file harus sama dengan `music` di config).
- QRIS: taruh gambar QRIS asli di `public/images/qris.png`, lalu isi `qris: "/images/qris.png"`.
- Live streaming: isi `live.url` dengan link YouTube (otomatis di-embed) atau link Instagram Live.

## RSVP & Ucapan online (Supabase, gratis)
1. Buat project di supabase.com, buka SQL Editor, jalankan isi `supabase/schema.sql`.
2. Salin `.env.example` menjadi `.env`, isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` (anon public key, bukan service key).
3. Di Vercel: Settings > Environment Variables, isi dua variabel yang sama, lalu Redeploy.
Tanpa env, RSVP dan ucapan berjalan dalam MODE DEMO (tersimpan di browser tamu saja) dan ada label peringatan di form.
Data RSVP tidak bisa dibaca publik; lihat lewat dashboard Supabase (Table Editor). Moderasi ucapan: ubah default kolom `approved` menjadi false di schema.

## Deploy ke Vercel
Push ke GitHub (pastikan ada `.gitignore` berisi `node_modules` dan `dist`), lalu Vercel > Add New Project > pilih repo.
Framework: Vite, Build: `npm run build`, Output: `dist`.

## Alur opening (mengikuti video referensi)
1. Cover: foto berdua (oval), nama, nama tamu (`?to=Nama+Tamu`), tombol Buka Undangan.
2. Tombol ditekan: musik fade-in, kanopi pohon (disusun dari aset pohon Anda, `canopy-g` hijau lalu `canopy-y` emas) menutupi layar.
3. Kanopi terbelah membuka ke kiri dan kanan; taman air terjun terungkap (air mengalir, pohon dan merak bergoyang, bunga naik dari bawah).
4. Teks "The Wedding Of" + nama muncul di dalam bingkai.
Aset pohon/kanopi dibuat ulang lewat skrip (lihat folder `public/images`: `*-g.webp` hijau, `*-y.webp` emas, `canopy-*.webp`, `hero-bg.webp`).
