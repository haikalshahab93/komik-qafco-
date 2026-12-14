# QAFCO — Website Organisasi

Situs resmi organisasi QAFCO: berita, agenda, profil departemen, dan portal anggota.
Dibangun dengan React 18, Vite 6, Tailwind CSS 4, React Router, dan Firebase.

## Fitur

**Publik**

- Beranda dengan hero, ticker kabar terbaru, nilai organisasi, berita unggulan, agenda, dan visi.
- Berita & pengumuman dengan filter, pencarian, dan halaman detail (penghitung waktu baca).
- Profil enam departemen beserta ketua dan fokus kerjanya.
- Agenda kegiatan dengan penanda agenda terdekat.
- Pencarian cepat lintas halaman, berita, departemen, dan agenda — tekan `Ctrl/⌘ + K`.
- Bilah progres baca, tombol kembali ke atas, dan animasi angka statistik.

**Portal (perlu akun)**

- Login dan pendaftaran anggota.
- Ringkasan dashboard, kelola berita (editor Markdown), agenda, departemen, dan pengguna.
- Hak akses bertingkat: publik, semua anggota, dan internal departemen.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3002
```

Build produksi:

```bash
npm run build
npm run preview
```

## Konfigurasi Firebase

Tanpa konfigurasi, situs berjalan dalam **mode demo**: data contoh tersimpan di peramban,
sehingga semua halaman bisa dicoba tanpa backend.

Untuk memakai Firestore sungguhan:

1. Salin `.env.example` menjadi `.env`.
2. Isi nilai dari Firebase Console → Project settings → Your apps.
3. Deploy aturan dan indeks: `npx firebase deploy --only firestore:rules,firestore:indexes`.

Aturan keamanan Firestore ada di `firestore.rules`, indeks di `firestore.indexes.json`.

## Struktur

```
src/
  components/   komponen bersama (navbar, kartu, pencarian cepat, dsb.)
  context/      AuthContext, DataContext, ToastContext
  lib/          api.js (Firestore + demo store), ui.js (format & tema)
  pages/        halaman publik
  pages/dashboard/  halaman portal anggota
```

## Deploy

Situs adalah aplikasi satu halaman (SPA). Untuk hosting statis seperti Firebase Hosting,
Netlify, atau Vercel, arahkan semua rute ke `index.html` agar `/berita/123` dan
`/departemen/bph` bisa dibuka langsung.
