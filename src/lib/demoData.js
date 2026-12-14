/**
 * Seed data for demo mode and for the "isi data contoh" action in the admin
 * dashboard. Every record is a plain object so it maps 1:1 to Firestore.
 */

const now = new Date()
const daysAgo = (n) => new Date(now.getTime() - n * 86400000).toISOString()
const daysAhead = (n) => new Date(now.getTime() + n * 86400000).toISOString()

export const demoDepartments = [
  {
    id: 'bph',
    slug: 'bph',
    name: 'Badan Pengurus Harian',
    short: 'BPH',
    tagline: 'Arah gerak dan kebijakan organisasi',
    description:
      'Badan Pengurus Harian mengoordinasikan seluruh departemen, menyusun program kerja tahunan, dan menjadi penghubung utama antara pengurus, anggota, serta mitra organisasi.',
    color: 'indigo',
    icon: 'Compass',
    order: 1,
    leaderName: 'Rangga Pratama',
  },
  {
    id: 'media',
    slug: 'media-informasi',
    name: 'Departemen Media & Informasi',
    short: 'Media',
    tagline: 'Suara dan wajah organisasi',
    description:
      'Media & Informasi mengelola kanal publikasi, dokumentasi kegiatan, desain komunikasi visual, dan memastikan setiap informasi organisasi sampai dengan jelas kepada anggota maupun publik.',
    color: 'sky',
    icon: 'Megaphone',
    order: 2,
    leaderName: 'Nadia Putri',
  },
  {
    id: 'pendidikan',
    slug: 'pendidikan-riset',
    name: 'Departemen Pendidikan & Riset',
    short: 'Pendidikan',
    tagline: 'Belajar, meneliti, membagikan',
    description:
      'Pendidikan & Riset menjalankan kelas internal, diskusi keilmuan, pendampingan kompetisi, serta publikasi riset ringan yang relevan bagi anggota dan masyarakat.',
    color: 'emerald',
    icon: 'GraduationCap',
    order: 3,
    leaderName: 'Alya Rahman',
  },
  {
    id: 'sosial',
    slug: 'sosial',
    name: 'Departemen Sosial & Pengabdian',
    short: 'Sosial',
    tagline: 'Kontribusi nyata di sekitar kita',
    description:
      'Sosial & Pengabdian merancang program bakti masyarakat, penggalangan donasi, dan kolaborasi dengan komunitas lokal agar organisasi memberi manfaat yang terukur.',
    color: 'rose',
    icon: 'HeartHandshake',
    order: 4,
    leaderName: 'Fajar Nugraha',
  },
  {
    id: 'kreatif',
    slug: 'event-kreatif',
    name: 'Departemen Event & Kreatif',
    short: 'Event',
    tagline: 'Ide segar, acara berkesan',
    description:
      'Event & Kreatif menyiapkan rangkaian acara organisasi, mulai dari perencanaan konsep, produksi, hingga evaluasi pasca-acara.',
    color: 'amber',
    icon: 'Sparkles',
    order: 5,
    leaderName: 'Kirana Dewi',
  },
  {
    id: 'olahraga',
    slug: 'olahraga-seni',
    name: 'Departemen Olahraga & Seni',
    short: 'Olahraga',
    tagline: 'Sehat, solid, dan berekspresi',
    description:
      'Olahraga & Seni mengelola latihan rutin, turnamen internal, dan panggung seni sebagai wadah kebersamaan antaranggota.',
    color: 'violet',
    icon: 'Trophy',
    order: 6,
    leaderName: 'Dimas Ardhana',
  },
]

export const demoUsers = [
  {
    id: 'u-admin',
    uid: 'u-admin',
    name: 'Admin QAFCO',
    email: 'admin@qafco.org',
    password: 'admin123',
    role: 'admin',
    status: 'active',
    departmentId: 'bph',
    position: 'Administrator Sistem',
    bio: 'Mengelola akses, data organisasi, dan konten publik.',
    createdAt: daysAgo(120),
  },
  {
    id: 'u-ketua',
    uid: 'u-ketua',
    name: 'Rangga Pratama',
    email: 'ketua@qafco.org',
    password: 'ketua123',
    role: 'leader',
    status: 'active',
    departmentId: 'bph',
    position: 'Ketua Umum',
    bio: 'Memimpin arah organisasi periode 2026.',
    createdAt: daysAgo(110),
  },
  {
    id: 'u-media',
    uid: 'u-media',
    name: 'Nadia Putri',
    email: 'media@qafco.org',
    password: 'media123',
    role: 'leader',
    status: 'active',
    departmentId: 'media',
    position: 'Ketua Departemen Media & Informasi',
    bio: 'Mengelola publikasi dan dokumentasi organisasi.',
    createdAt: daysAgo(100),
  },
  {
    id: 'u-anggota',
    uid: 'u-anggota',
    name: 'Bagas Saputra',
    email: 'anggota@qafco.org',
    password: 'anggota123',
    role: 'member',
    status: 'active',
    departmentId: 'media',
    position: 'Anggota Departemen Media',
    bio: 'Fokus pada fotografi kegiatan.',
    createdAt: daysAgo(60),
  },
  {
    id: 'u-anggota2',
    uid: 'u-anggota2',
    name: 'Sinta Maharani',
    email: 'sinta@qafco.org',
    password: 'sinta123',
    role: 'member',
    status: 'active',
    departmentId: 'pendidikan',
    position: 'Anggota Departemen Pendidikan',
    bio: 'Menyukai riset dan diskusi keilmuan.',
    createdAt: daysAgo(45),
  },
  {
    id: 'u-baru',
    uid: 'u-baru',
    name: 'Yusuf Hidayat',
    email: 'yusuf@qafco.org',
    password: 'yusuf123',
    role: 'member',
    status: 'pending',
    departmentId: 'sosial',
    position: '',
    bio: '',
    createdAt: daysAgo(1),
  },
]

export const demoPosts = [
  {
    id: 'p-1',
    slug: 'laporan-umum-program-kerja-2026',
    title: 'Laporan Umum Program Kerja 2026: Tiga Prioritas Tahun Ini',
    excerpt:
      'Ketua Umum memaparkan tiga prioritas organisasi: penguatan departemen, publikasi terpadu, dan program pengabdian yang berdampak terukur.',
    content: `## Tiga prioritas utama

Pada rapat kerja tahunan, kepengurusan menetapkan tiga prioritas yang akan menjadi arah seluruh departemen sepanjang periode ini.

- **Penguatan departemen** melalui standar koordinasi dan pelaporan bulanan.
- **Publikasi terpadu** agar setiap kegiatan terdokumentasi dan tersampaikan kepada publik.
- **Program pengabdian** dengan indikator keberhasilan yang jelas.

## Peran setiap departemen

Setiap ketua departemen menyusun rencana kerja turunan. BPH akan meninjau progres setiap bulan dan membuka ruang konsultasi bagi anggota yang ingin mengusulkan program baru.

> Kolaborasi antar departemen menjadi kunci. Satu kegiatan boleh melibatkan lebih dari satu departemen selama pembagian tugasnya jelas.

## Langkah berikutnya

Seluruh ketua departemen mengumpulkan rencana kerja paling lambat akhir bulan ini. Dokumen tersebut akan menjadi lampiran pada laporan publik berikutnya.`,
    audience: 'public',
    type: 'berita',
    departmentId: 'bph',
    authorId: 'u-ketua',
    authorName: 'Rangga Pratama',
    authorPosition: 'Ketua Umum',
    published: true,
    pinned: true,
    createdAt: daysAgo(2),
    updatedAt: daysAgo(2),
  },
  {
    id: 'p-2',
    slug: 'jadwal-liputan-dan-dokumentasi-semester',
    title: 'Jadwal Liputan dan Dokumentasi Semester Ini',
    excerpt:
      'Tim dokumentasi membagi jadwal liputan per kegiatan. Anggota media dapat mengambil slot sesuai ketersediaan.',
    content: `## Pembagian jadwal

Jadwal liputan dibagi menjadi tiga kelompok agar beban kerja tetap seimbang.

1. Kelompok foto dan video acara besar.
2. Kelompok penulisan rilis dan laporan.
3. Kelompok pengelolaan kanal media sosial.

## Hal yang perlu disiapkan

Setiap anggota membawa perangkat sesuai kebutuhan dan mengunggah hasil dokumentasi paling lambat dua hari setelah kegiatan.

Jika ada kendala jadwal, hubungi koordinator departemen agar slot bisa dialihkan.`,
    audience: 'department',
    type: 'pengumuman',
    departmentId: 'media',
    authorId: 'u-media',
    authorName: 'Nadia Putri',
    authorPosition: 'Ketua Departemen Media & Informasi',
    published: true,
    pinned: false,
    createdAt: daysAgo(4),
    updatedAt: daysAgo(3),
  },
  {
    id: 'p-3',
    slug: 'kelas-riset-terbuka-untuk-anggota',
    title: 'Kelas Riset Terbuka: Menyusun Proposal yang Layak Didanai',
    excerpt:
      'Departemen Pendidikan & Riset membuka kelas terbuka untuk seluruh anggota. Materi mencakup perumusan masalah hingga penyusunan anggaran.',
    content: `## Tentang kelas

Kelas ini dirancang untuk anggota yang ingin mengikuti kompetisi riset atau mengajukan program pendanaan.

Materi yang dibahas:

- Perumusan masalah dan tujuan penelitian
- Metode yang sesuai dengan pertanyaan riset
- Penyusunan anggaran dan lini masa
- Cara mempresentasikan proposal

## Pendaftaran

Kelas terbuka untuk seluruh anggota aktif. Kuota terbatas dan pendaftaran ditutup saat kuota terpenuhi.`,
    audience: 'members',
    type: 'berita',
    departmentId: 'pendidikan',
    authorId: 'u-anggota2',
    authorName: 'Sinta Maharani',
    authorPosition: 'Anggota Departemen Pendidikan',
    published: true,
    pinned: false,
    createdAt: daysAgo(6),
    updatedAt: daysAgo(6),
  },
  {
    id: 'p-4',
    slug: 'bakti-sosial-desa-sukamaju',
    title: 'Bakti Sosial Desa Sukamaju Terbuka untuk Umum',
    excerpt:
      'Program bakti sosial tahun ini menghadirkan pemeriksaan kesehatan gratis, kelas literasi digital, dan perbaikan fasilitas belajar.',
    content: `## Rangkaian kegiatan

Bakti sosial berlangsung dua hari dan terbuka bagi masyarakat sekitar.

- Pemeriksaan kesehatan gratis bersama tenaga kesehatan mitra.
- Kelas literasi digital untuk pelajar.
- Perbaikan ruang belajar dan pengadaan buku.

## Dukungan yang dibutuhkan

Panitia membuka donasi buku layak pakai serta relawan untuk membantu jalannya acara. Informasi lebih lanjut dapat ditanyakan melalui kanal resmi organisasi.

> Terima kasih kepada seluruh mitra dan anggota yang telah berkontribusi.`,
    audience: 'public',
    type: 'berita',
    departmentId: 'sosial',
    authorId: 'u-admin',
    authorName: 'Admin QAFCO',
    authorPosition: 'Administrator',
    published: true,
    pinned: false,
    createdAt: daysAgo(9),
    updatedAt: daysAgo(9),
  },
  {
    id: 'p-5',
    slug: 'open-recruitment-kepanitiaan',
    title: 'Open Recruitment Kepanitiaan Acara Tahunan',
    excerpt:
      'Pendaftaran kepanitiaan acara tahunan dibuka untuk seluruh anggota. Tersedia divisi acara, publikasi, dan logistik.',
    content: `## Divisi yang dibuka

- Acara dan konsep
- Publikasi dan media
- Logistik dan operasional
- Hubungan mitra

## Alur seleksi

Pendaftaran dilakukan melalui ketua departemen masing-masing. Seleksi berupa wawancara singkat dan peninjauan kesediaan waktu.`,
    audience: 'members',
    type: 'pengumuman',
    departmentId: 'kreatif',
    authorId: 'u-admin',
    authorName: 'Admin QAFCO',
    authorPosition: 'Administrator',
    published: true,
    pinned: false,
    createdAt: daysAgo(12),
    updatedAt: daysAgo(12),
  },
  {
    id: 'p-6',
    slug: 'turnamen-internal-futsal',
    title: 'Turnamen Internal Futsal: Daftar Tim Sekarang',
    excerpt:
      'Pendaftaran tim futsal antar departemen dibuka. Setiap departemen dapat mengirimkan maksimal dua tim.',
    content: `## Ketentuan

Setiap tim berisi minimal lima dan maksimal delapan pemain. Pendaftaran melalui koordinator olahraga departemen.

## Jadwal

Pertandingan digelar setiap akhir pekan selama tiga minggu. Juara akan mendapatkan trofi bergilir organisasi.`,
    audience: 'members',
    type: 'berita',
    departmentId: 'olahraga',
    authorId: 'u-admin',
    authorName: 'Admin QAFCO',
    authorPosition: 'Administrator',
    published: true,
    pinned: false,
    createdAt: daysAgo(15),
    updatedAt: daysAgo(15),
  },
  {
    id: 'p-7',
    slug: 'panduan-publikasi-konten',
    title: 'Panduan Publikasi Konten dan Kode Etik Media Sosial',
    excerpt:
      'Aturan ringkas penulisan judul, penggunaan foto, dan izin publikasi sebelum konten ditayangkan di kanal resmi.',
    content: `## Sebelum publikasi

Pastikan judul informatif, foto memiliki izin, dan narasumber sudah dikonfirmasi.

## Bahasa

Gunakan bahasa yang jelas, singkat, dan tidak melebih-lebihkan. Hindari istilah yang sulit dipahami publik.`,
    audience: 'department',
    type: 'pengumuman',
    departmentId: 'media',
    authorId: 'u-media',
    authorName: 'Nadia Putri',
    authorPosition: 'Ketua Departemen Media & Informasi',
    published: true,
    pinned: true,
    createdAt: daysAgo(20),
    updatedAt: daysAgo(20),
  },
  {
    id: 'p-8',
    slug: 'draf-program-kerja-media',
    title: 'Draf Program Kerja Media Tahun Depan',
    excerpt: 'Draf awal yang masih dalam peninjauan BPH.',
    content: `Draf ini belum diterbitkan. Gunakan untuk demonstrasi status draf pada dashboard.`,
    audience: 'department',
    type: 'berita',
    departmentId: 'media',
    authorId: 'u-media',
    authorName: 'Nadia Putri',
    authorPosition: 'Ketua Departemen Media & Informasi',
    published: false,
    pinned: false,
    createdAt: daysAgo(1),
    updatedAt: daysAgo(1),
  },
]

export const demoEvents = [
  {
    id: 'e-1',
    title: 'Rapat Koordinasi Bulanan',
    description:
      'Evaluasi progres program kerja tiap departemen dan penetapan agenda bulan berikutnya.',
    date: daysAhead(4),
    time: '19.00',
    location: 'Ruang Sekretariat & Google Meet',
    audience: 'members',
    departmentId: 'bph',
    createdAt: daysAgo(5),
  },
  {
    id: 'e-2',
    title: 'Kelas Riset Terbuka',
    description:
      'Pelatihan menyusun proposal riset yang layak didanai, terbuka untuk seluruh anggota.',
    date: daysAhead(9),
    time: '15.30',
    location: 'Aula Utama',
    audience: 'members',
    departmentId: 'pendidikan',
    createdAt: daysAgo(7),
  },
  {
    id: 'e-3',
    title: 'Bakti Sosial Desa Sukamaju',
    description:
      'Pemeriksaan kesehatan gratis, kelas literasi digital, dan perbaikan fasilitas belajar.',
    date: daysAhead(16),
    time: '08.00',
    location: 'Desa Sukamaju',
    audience: 'public',
    departmentId: 'sosial',
    createdAt: daysAgo(9),
  },
  {
    id: 'e-4',
    title: 'Malam Keakraban Anggota',
    description: 'Ajang silaturahmi seluruh anggota dan pengurus dengan sesi penampilan seni.',
    date: daysAhead(25),
    time: '18.30',
    location: 'Lapangan Serbaguna',
    audience: 'members',
    departmentId: 'kreatif',
    createdAt: daysAgo(3),
  },
]
