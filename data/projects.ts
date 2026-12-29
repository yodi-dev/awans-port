export type ProjectKind = 'product' | 'custom' | 'archive'

export type ProjectCategory =
  | 'Produk Digital'
  | 'Bisnis & UMKM'
  | 'Pendidikan & Sekolah'
  | 'Layanan & Institusi Daerah'

export interface ProjectModule {
  code: string
  title: string
  status: 'Live Preview' | 'Demo Soon' | 'Active' | 'Panel Privat'
  description: string
  url?: string
  urlLabel?: string
}

export interface ProjectSeo {
  title?: string
  description?: string
  ogImage?: string
  ogImageAlt?: string
  locale?: string
}

export interface Project {
  id: string
  title: string
  tagline?: string
  subtitle: string
  kind: ProjectKind
  category: ProjectCategory
  badge: string
  featured: boolean
  status: 'Digunakan Aktif' | 'Live Demo' | 'Implementasi Klien' | 'Dalam Proses' | 'Arsip' | 'Segera Hadir'
  year: string
  banner?: string
  clientView: {
    targetAudience: string
    problem: string
    solution: string
    keyBenefits: string[]
  }
  techView: {
    stack: string[]
    architecture: string
    technicalHighlights: string[]
  }
  links: {
    demo?: string
    demoLabel?: string
    mirror?: string
    mirrorLabel?: string
    github?: string
    docs?: string
    docsLabel?: string
  }
  legalLinks?: {
    privacy?: string
    terms?: string
  }
  modules?: ProjectModule[]
  screenshots: string[]
  screenshotLabels?: Record<string, string>
  seo?: ProjectSeo
}

export const projectKindMeta: Record<
  ProjectKind,
  { label: string; shortLabel: string; description: string }
> = {
  product: {
    label: 'Produk Digital',
    shortLabel: 'Produk',
    description: 'Aplikasi & layanan mandiri yang dibangun dan dikelola langsung di ekosistem Awanbeo.'
  },
  custom: {
    label: 'Web Custom & Klien',
    shortLabel: 'Custom',
    description: 'Website & sistem web pesanan khusus untuk klien.'
  },
  archive: {
    label: 'Eksplorasi & Arsip',
    shortLabel: 'Arsip',
    description: 'Arsip proyek terdahulu, sistem institusi, dan prototipe eksplorasi.'
  }
}

/**
 * Katalog ringkas Showcase Hub Awanbeo.
 * Panduan panjang, FAQ, paket harga, dan entri Pesany versi lama diarsipkan di
 * `docs/archive/projects-full-2026.ts`.
 */
export const projects: Project[] = [
  // =========================================================================
  // 1. PRODUK DIGITAL (BY AWANBEO)
  // =========================================================================
  {
    id: 'kasiry',
    title: 'Kasiry',
    tagline: 'Kasir, buku utang & layanan konter.',
    subtitle: 'Aplikasi kasir warung pintar, konter pulsa/PLN, & buku utang digital yang jalan lancar tanpa internet.',
    kind: 'product',
    category: 'Produk Digital',
    badge: 'PWA Offline-First',
    featured: true,
    status: 'Digunakan Aktif',
    year: '2026',
    banner: '/images/kasiry/banner.webp',
    clientView: {
      targetAudience: 'Warung kelontong, toko ritel UMKM, konter pulsa & agen tarik tunai',
      problem: 'Banyak aplikasi kasir mewajibkan pendaftaran rumit, koneksi internet stabil, dan biaya langganan bulanan, tapi belum mendukung kebutuhan khas warung seperti buku utang dan tarik tunai.',
      solution: 'Aplikasi kasir berbasis web yang langsung siap dipakai tanpa bikin akun, tetap berjalan meski internet mati, dan dilengkapi cadangan data opsional ke Google Drive & Sheets.',
      keyBenefits: [
        'Langsung pakai tanpa bikin akun dan tetap jalan meski internet mati',
        '300 katalog awal barang warung, scan barcode USB/kamera, & harga Ecer–Grosir–Agen',
        'Catat buku utang, pulsa/token PLN, tarik tunai + belanja, & cetak struk thermal',
        'Tutup buku shift kasir, 5 kantong uang toko, laporan Excel, & cadangan Google Drive'
      ]
    },
    techView: {
      stack: ['Vue 3.5', 'Vite 8', 'Tailwind CSS v4', 'Dexie 4 (IndexedDB)', 'Workbox PWA'],
      architecture: 'Offline-first PWA v2.31.11 dengan layout adaptif mobile/desktop, schema IndexedDB v8, dan sinkronisasi opsional Google Drive & Sheets.',
      technicalHighlights: [
        '109 automated test (19 suite Vitest + fake-indexeddb + happy-dom, 100% pass)',
        'Thermal printer engine universal (Bluetooth BLE, WebUSB chunked + stall recovery, Serial COM)',
        'Hybrid barcode scanner (HID keyboard + kamera iOS PWA-safe @zxing/library)'
      ]
    },
    links: {
      demo: 'https://kasiry.awanbeo.my.id/',
      demoLabel: 'Buka Kasiry'
    },
    legalLinks: {
      privacy: 'https://kasiry.awanbeo.my.id/privacy',
      terms: 'https://kasiry.awanbeo.my.id/terms'
    },
    screenshots: [
      '/images/kasiry/banner.webp',
      '/images/kasiry/ss-kasa.webp',
      '/images/kasiry/ss-checkout.webp',
      '/images/kasiry/ss-layanan.webp',
      '/images/kasiry/ss-laporan.webp'
    ],
    screenshotLabels: {
      '/images/kasiry/ss-kasa.webp': 'Layar Kasa Utama',
      '/images/kasiry/ss-checkout.webp': 'Pembayaran & Struk 58mm',
      '/images/kasiry/ss-layanan.webp': 'Tarik Tunai & Transfer',
      '/images/kasiry/ss-laporan.webp': 'Laporan Harian & Shift'
    },
    seo: {
      title: 'Kasiry by Awanbeo — Aplikasi Kasir Warung PWA Offline',
      description: 'Aplikasi kasir warung, konter pulsa/PLN, dan buku utang digital yang ringan dan tetap jalan tanpa internet. Produk digital Awanbeo.',
      ogImage: '/images/kasiry/banner.webp',
      ogImageAlt: 'Kasiry by Awanbeo — Aplikasi Kasir Warung PWA Offline'
    }
  },
  {
    id: 'cataty',
    title: 'Cataty',
    tagline: 'Arus kas, anggaran & backup Drive.',
    subtitle: 'Aplikasi catatan keuangan pribadi yang cepat di HP, privat, dan terhubung ke Google Drive Anda.',
    kind: 'product',
    category: 'Produk Digital',
    badge: 'PWA Offline-First',
    featured: true,
    status: 'Digunakan Aktif',
    year: '2026',
    banner: '/images/cataty/banner.webp',
    clientView: {
      targetAudience: 'Individu, pekerja, mahasiswa, & keluarga yang ingin mencatat keuangan secara privat',
      problem: 'Banyak aplikasi keuangan mewajibkan bikin akun, penuh iklan atau langganan, dan mencampur uang siap pakai harian dengan tabungan.',
      solution: 'Aplikasi keuangan ringan tanpa iklan yang menyimpan data langsung di perangkat Anda—memisahkan uang siap pakai harian dari tabungan, akurat di setiap mutasi, dan bisa dicadangkan kapan saja ke Google Drive pribadi.',
      keyBenefits: [
        'Langsung pakai tanpa akun, bebas iklan, & tetap jalan tanpa koneksi internet',
        'Uang siap pakai terpisah dari tabungan + 6 pilihan tema warna (termasuk Mode Malam)',
        'Catat cepat dengan keypad Rupiah khusus (tombol 000 & kalkulator) + format ringkas k/jt/M',
        'Grafik ringkas pemasukan & pengeluaran, catatan utang/anggaran, panduan di dalam aplikasi, & cadangan Google Drive'
      ]
    },
    techView: {
      stack: ['Vue 3.5', 'Vite 8', 'Tailwind CSS v4', 'Dexie 4 (IndexedDB)', 'Google Drive API', 'Cloudflare Pages'],
      architecture: 'Offline-first PWA v1.6.0 tanpa server backend: UX 5 tab (Transaksi, Akun, Laporan, Utang, Lainnya) dengan swipe terproteksi, floating dock portal, 6 tema semantik (114/114 kontras WCAG AA), dan OAuth Redirect Mode untuk standalone PWA.',
      technicalHighlights: [
        '92 automated test (Vitest + fake-indexeddb + happy-dom, 100% pass: ledger, DB, sync, tema, keypad, & onboarding)',
        'Ledger-first calculation engine dengan Reconcile & ekspor snapshot JSON/CSV',
        'Donut chart SVG murni tanpa library grafik, keypad Rupiah global, & optimasi ringan tanpa blur GPU berlebih'
      ]
    },
    links: {
      demo: 'https://cataty.awanbeo.my.id',
      demoLabel: 'Buka Cataty'
    },
    legalLinks: {
      privacy: 'https://cataty.awanbeo.my.id/privacy.html',
      terms: 'https://cataty.awanbeo.my.id/terms.html'
    },
    screenshots: [
      '/images/cataty/banner.webp',
      '/images/cataty/ss-beranda.webp',
      '/images/cataty/ss-catat.webp',
      '/images/cataty/ss-akun.webp',
      '/images/cataty/ss-laporan.webp'
    ],
    screenshotLabels: {
      '/images/cataty/ss-beranda.webp': 'Beranda Terang & Mode Malam',
      '/images/cataty/ss-catat.webp': 'Catat Cepat & Pilih Akun',
      '/images/cataty/ss-akun.webp': 'Dompet, Tabungan & Utang',
      '/images/cataty/ss-laporan.webp': 'Laporan Visual & Pengaturan'
    },
    seo: {
      title: 'Cataty by Awanbeo — Catatan Keuangan Pribadi Offline-First',
      description: 'Catat keuangan harian lebih rapi, cepat di HP, privat di perangkat Anda, dan tercadangkan ke Google Drive pribadi. Produk digital Awanbeo.',
      ogImage: '/images/cataty/banner.webp',
      ogImageAlt: 'Cataty by Awanbeo — Catatan Keuangan Pribadi Offline-First PWA'
    }
  },
  {
    id: 'undangy',
    title: 'Undangy',
    tagline: 'Undangan web personal tanpa iklan.',
    subtitle: 'Undangan digital berbasis web yang personal, elegan, dan bebas iklan maupun watermark.',
    kind: 'product',
    category: 'Produk Digital',
    badge: 'Undangan Digital',
    featured: true,
    status: 'Digunakan Aktif',
    year: '2026',
    banner: '/images/undangy/banner.webp',
    clientView: {
      targetAudience: 'Calon pengantin, keluarga penyelenggara acara, & event organizer',
      problem: 'Banyak undangan digital terasa kaku, penuh iklan atau watermark, dan membatasi jumlah tautan tamu.',
      solution: 'Undangan web dengan tampilan rapi di berbagai layar HP—nama tamu tampil otomatis di setiap tautan undangan, lengkap dengan peta lokasi, galeri foto, amplop digital, dan buku ucapan tanpa iklan.',
      keyBenefits: [
        'Tautan personal untuk setiap tamu dengan pratinjau WhatsApp rapi tanpa batas kuota',
        'Pilihan tema siap pakai (Maroon Elegance, Warm Ivory, Klasik) hingga desain custom',
        'Hitung mundur acara, profil mempelai, galeri foto, peta lokasi, & musik latar',
        'Amplop digital 1-tap salin rekening, form RSVP, & buku ucapan bebas iklan atau watermark'
      ]
    },
    techView: {
      stack: ['Nuxt 3', 'Vue 3', 'Tailwind CSS', 'Supabase'],
      architecture: 'Modular Starter Architecture yang memisahkan komponen inti dari folder tema dan konfigurasi terpusat per acara.',
      technicalHighlights: [
        'Dynamic Open Graph & Meta Title per nama tamu',
        'Optimasi gambar WebP & galeri lightbox ringan',
        'Dukungan buku tamu/ucapan berbasis Supabase'
      ]
    },
    links: {
      demo: 'https://undangy-ella-yono.vercel.app',
      demoLabel: 'Lihat Contoh'
    },
    screenshots: [
      '/images/undangy/banner.webp',
      '/images/undangy/ss-tema.webp',
      '/images/undangy/ss-countdown.webp',
      '/images/undangy/ss-galeri-gift.webp',
      '/images/undangy/ss-rsvp-penutup.webp'
    ],
    screenshotLabels: {
      '/images/undangy/ss-tema.webp': 'Pilihan Tema & Cover Personal',
      '/images/undangy/ss-countdown.webp': 'Hitung Mundur & Profil Mempelai',
      '/images/undangy/ss-galeri-gift.webp': 'Galeri Foto & Amplop Digital',
      '/images/undangy/ss-rsvp-penutup.webp': 'Ucapan RSVP & Variasi Tema'
    },
    seo: {
      title: 'Undangy by Awanbeo — Undangan Digital Web Personal',
      description: 'Layanan & template undangan digital berbasis web yang elegan, personal, dan bebas iklan dari Awanbeo.',
      ogImage: '/images/undangy/banner.webp',
      ogImageAlt: 'Undangy by Awanbeo — Undangan Digital Web'
    }
  },

  // =========================================================================
  // 2. WEB CUSTOM & PESANAN KLIEN
  // =========================================================================
  {
    id: 'jeff-photography',
    title: 'Jef Lee',
    tagline: 'Galeri foto & tulisan editorial Jepang.',
    subtitle: 'Website personal fotografi & tulisan bernuansa editorial Jepang, dilengkapi dashboard admin mandiri (Australia).',
    kind: 'custom',
    category: 'Bisnis & UMKM',
    badge: 'Klien · Web Publik Live',
    featured: true,
    status: 'Live Demo',
    year: '2026',
    banner: '/images/jeff/banner.webp',
    clientView: {
      targetAudience: 'Jef Lee (Australia) — penulis & fotografer, serta pembaca tulisan dan pengunjung galeri',
      problem: 'Klien membutuhkan ruang personal yang tenang untuk berbagi fotografi dan tulisan dengan estetika editorial minimalis Jepang, sekaligus dashboard mandiri yang mudah dipakai tanpa menyentuh kode.',
      solution: 'Website personal fotografi dan tulisan (halaman photography, writing, about, dan contact) yang dipadukan dengan dashboard admin khusus—ringan, cepat diakses, dan mudah dikelola sendiri kapan saja.',
      keyBenefits: [
        'Desain editorial minimalis bernuansa Jepang yang tenang dan nyaman dibaca di HP maupun desktop',
        'Galeri fotografi beresolusi tajam & ruang baca esai yang rapi serta ramah pencarian Google',
        'Pengaturan foto banner utama 21:9 langsung dari dashboard admin dengan kontrol titik fokus',
        'Form kontak terintegrasi yang langsung meneruskan pesan ke email dan WhatsApp pemilik'
      ]
    },
    techView: {
      stack: ['Nuxt 3', 'Vue 3', 'Laravel 12', 'Tailwind CSS', 'Cloudflare R2', 'TiDB Cloud'],
      architecture: 'Decoupled Headless: frontend SSG/Edge di Cloudflare Pages, REST API & CMS Laravel 12 (Docker FrankenPHP Render), database TiDB Serverless, dan media permanen di Cloudflare R2.',
      technicalHighlights: [
        'REST API & CMS Laravel 12 terpisah untuk mengelola seri fotografi, esai, profil publik, dan pesan masuk',
        'Notifikasi email berbasis HTTPS REST API (Resend & Brevo) dengan fail-fast timeout',
        'Integrasi penyimpanan media permanen Cloudflare R2 (custom domain HTTPS) & 58+ skenario feature test Laravel'
      ]
    },
    links: {
      demo: 'https://jef-lee.pages.dev/',
      demoLabel: 'Kunjungi Web Publik'
    },
    modules: [
      {
        code: '01',
        title: 'Website Fotografi & Tulisan',
        status: 'Live Preview',
        description: 'Website publik berdesain editorial Jepang yang memuat galeri foto, ruang tulisan, profil, dan halaman kontak.',
        url: 'https://jef-lee.pages.dev/',
        urlLabel: 'Buka Web Publik'
      },
      {
        code: '02',
        title: 'Dashboard Admin CMS',
        status: 'Panel Privat',
        description: 'Panel khusus pemilik untuk mengunggah seri foto, menulis esai, mengatur titik fokus banner 21:9, dan membalas pesan masuk.'
      }
    ],
    screenshots: [
      '/images/jeff/ss-beranda.webp',
      '/images/jeff/ss-galeri.webp',
      '/images/jeff/ss-dashboard.webp',
      '/images/jeff/ss-kelola.webp'
    ],
    screenshotLabels: {
      '/images/jeff/ss-beranda.webp': 'Web Publik — Beranda & Hero 21:9',
      '/images/jeff/ss-galeri.webp': 'Web Publik — Galeri Fotografi',
      '/images/jeff/ss-dashboard.webp': 'Admin CMS — Ringkasan & Pesan',
      '/images/jeff/ss-kelola.webp': 'Admin CMS — Kelola Galeri & Highlight'
    },
    seo: {
      locale: 'en_AU',
      ogImage: '/images/jeff/banner.webp',
      ogImageAlt: 'Jef Lee — Writing & Photography Platform by Awanbeo'
    }
  },
  {
    id: 'cynest-creative-studio',
    title: 'Cynest Creative Studio',
    tagline: 'Etalase craft & kalkulator HPP.',
    subtitle: 'Website katalog produk custom dan dashboard admin internal dengan kalkulator HPP.',
    kind: 'custom',
    category: 'Bisnis & UMKM',
    badge: 'Klien · Live Web & PWA',
    featured: true,
    status: 'Live Demo',
    year: '2026',
    banner: '/images/cynest/banner.webp',
    clientView: {
      targetAudience: 'Cynest Creative Studio (Banjarnegara) — studio produksi custom craft & pelanggan produk custom',
      problem: 'Studio membutuhkan etalase katalog yang kuat mencerminkan karakter brand, sekaligus dashboard internal untuk mencatat order, arus kas, dan menghitung harga pokok produksi (HPP) secara cepat.',
      solution: 'Satu sistem terpadu yang ringan diakses pelanggan lewat web publik—mulai dari katalog hingga pemesanan custom—sekaligus nyaman dipakai tim internal di laptop maupun tablet untuk kelola order, keuangan, dan hitung HPP.',
      keyBenefits: [
        'Tampilan web berkarakter kuat yang langsung mencerminkan identitas visual studio',
        'Etalase katalog kategori & halaman profil studio yang hidup dengan video serta karya nyata',
        'Dashboard admin siap laptop & tablet untuk memantau order aktif, tagihan, dan arus kas',
        'Kalkulator harga & HPP otomatis yang terhubung dengan daftar bahan dan biaya mesin produksi'
      ]
    },
    techView: {
      stack: ['Vue 3.5', 'TypeScript', 'Tailwind CSS v4', 'Hono', 'Cloudflare D1 & R2', 'Dexie PWA'],
      architecture: 'Hybrid Cloudflare Pages + Pages Functions (Hono API), database Cloudflare D1, storage media R2, serta offline cache & sync_queue via Dexie.js (IndexedDB).',
      technicalHighlights: [
        'Single-owner auth aman (PBKDF2-SHA256 + HMAC-SHA256 cookie) di edge runtime',
        'Code-splitting rute admin & optimasi PWA iOS/iPad untuk operasional harian',
        '15/15 unit test Vitest lulus (6 suite: auth, pricing, orders, cart, format, validate)'
      ]
    },
    links: {
      demo: 'https://cynest.my.id/',
      demoLabel: 'Kunjungi Web Publik'
    },
    modules: [
      {
        code: '01',
        title: 'Web Publik & Katalog Studio',
        status: 'Live Preview',
        description: 'Landing page, katalog kategori, alur custom order, dan halaman tentang studio dengan tampilan visual khas brand.',
        url: 'https://cynest.my.id/',
        urlLabel: 'Buka cynest.my.id'
      },
      {
        code: '02',
        title: 'Dashboard Admin & Kalkulator HPP',
        status: 'Panel Privat',
        description: 'Panel internal pemilik untuk mengelola katalog, order, arus kas bulanan, master bahan/mesin, dan simulasi HPP.'
      }
    ],
    screenshots: [
      '/images/cynest/ss-beranda.webp',
      '/images/cynest/ss-katalog.webp',
      '/images/cynest/ss-ringkasan.webp',
      '/images/cynest/ss-kalkulator.webp'
    ],
    screenshotLabels: {
      '/images/cynest/ss-beranda.webp': 'Web Publik — Beranda Studio',
      '/images/cynest/ss-katalog.webp': 'Web Publik — Katalog Kategori',
      '/images/cynest/ss-ringkasan.webp': 'Admin PWA — Ringkasan & Order',
      '/images/cynest/ss-kalkulator.webp': 'Admin PWA — Kalkulator Harga & HPP'
    },
    seo: {
      title: 'Cynest Creative Studio | Web Publik & Dashboard PWA — Awanbeo',
      description: 'Studi kasus web publik, katalog custom, dan dashboard admin PWA dengan kalkulator HPP untuk Cynest Creative Studio, dibangun oleh Awanbeo.',
      ogImage: '/images/cynest/banner.webp',
      ogImageAlt: 'Cynest Creative Studio — Custom Web & PWA Dashboard by Awanbeo'
    }
  },

  // =========================================================================
  // 3. EKSPLORASI & ARSIP BELAJAR
  // =========================================================================
  {
    id: 'sipensi-skagata',
    title: 'Sipensi Skagata',
    subtitle: 'Sistem presensi & piket KBM berbasis GPS untuk mahasiswa PK, PPL, dan Guru Tidak Tetap.',
    kind: 'archive',
    category: 'Pendidikan & Sekolah',
    badge: 'Arsip · SMKN 3 Yogyakarta',
    featured: false,
    status: 'Arsip',
    year: '2024',
    banner: '/images/og/sipensi-skagata.png',
    clientView: {
      targetAudience: 'SMK Negeri 3 Yogyakarta, mahasiswa praktikan (PK & PPG), dan guru tidak tetap',
      problem: 'Presensi manual rawan tercecer dan menyulitkan sekolah saat merekap laporan kedinasan bulanan.',
      solution: 'Sistem presensi web dengan geofencing GPS real-time dan dokumentasi piket otomatis. Berawal dari uji coba di Jurusan Informatika, lalu diperluas ke seluruh jurusan di SMKN 3 Yogyakarta.',
      keyBenefits: [
        'Validasi radius lokasi presensi GPS (Formula Haversine)',
        'Kompresi foto dokumentasi sisi klien & watermark kedinasan',
        'Ekspor laporan bulanan siap cetak berkop resmi & Excel'
      ]
    },
    techView: {
      stack: ['CodeIgniter 4', 'PHP 8.2', 'MySQL', 'Leaflet.js', 'HTML5 Canvas'],
      architecture: 'Modular MVC Architecture dengan Geofencing Engine dan 44 automated integration tests (100% pass).',
      technicalHighlights: [
        'Proteksi peran & sanitasi XSS/SQL Injection teruji otomatis',
        'Peta Leaflet.js interaktif untuk kalibrasi radius 10m–1000m',
        'Kompresi gambar di browser untuk menghemat kuota & server'
      ]
    },
    links: {
      github: 'https://github.com/yodi-dev/sipensi-skagata'
    },
    screenshots: [
      '/images/perpus/banner.png',
      '/images/perpus/ss1.webp',
      '/images/perpus/ss2.png'
    ]
  },
  {
    id: 'sibenka-skagata',
    title: 'Sibenka Skagata',
    subtitle: 'Sistem inventaris digital & sirkulasi peminjaman alat bengkel kejuruan SMK.',
    kind: 'archive',
    category: 'Pendidikan & Sekolah',
    badge: 'Arsip · Lead Developer',
    featured: false,
    status: 'Arsip',
    year: '2024',
    banner: '/images/og/sibenka-skagata.png',
    clientView: {
      targetAudience: 'SMK Negeri 3 Yogyakarta (seluruh bengkel & laboratorium kejuruan)',
      problem: 'Alat praktik kejuruan rawan tertukar atau hilang akibat pencatatan peminjaman manual antar-bengkel.',
      solution: 'Sistem inventaris & sirkulasi alat bertingkat dengan persetujuan toolman dan rekap kondisi barang berkala.',
      keyBenefits: [
        'Pelacakan lokasi & ketersediaan alat di setiap bengkel',
        'Alur pinjam–kembali tertib dengan riwayat kondisi alat',
        'Laporan mutasi & inventaris rusak siap ekspor'
      ]
    },
    techView: {
      stack: ['Laravel', 'MySQL', 'Tailwind CSS', 'Blade'],
      architecture: 'Lead Developer & penghubung sekolah: perancangan skema database multi-bengkel dan pengujian bersama guru kejuruan.',
      technicalHighlights: [
        'Relasi database untuk tracking mutasi aset antar-bengkel',
        'Validasi sirkulasi untuk mencegah bentrok data',
        'Hak akses multi-peran (Superadmin, Toolman, Peminjam)'
      ]
    },
    links: {
      github: 'https://github.com/yodi-dev/sibenka-skagata'
    },
    screenshots: [
      '/images/sibenka/pinjam.jpg',
      '/images/sibenka/kembali.jpg'
    ]
  },
  {
    id: 'pos-habiba-store',
    title: 'POS App — Habiba Store',
    subtitle: 'Prototipe aplikasi kasir web responsif & kontrol stok real-time berbasis Laravel Livewire.',
    kind: 'archive',
    category: 'Bisnis & UMKM',
    badge: 'Arsip Belajar',
    featured: false,
    status: 'Arsip',
    year: '2024',
    banner: '/images/og/pos-habiba-store.png',
    clientView: {
      targetAudience: 'Contoh implementasi aplikasi kasir untuk toko ritel & UMKM',
      problem: 'Dibangun sebagai proyek eksplorasi aplikasi kasir cepat tanpa ketergantungan software berlangganan dan menjadi cikal bakal ide Kasiry.',
      solution: 'Antarmuka kasir berbasis web yang ringan dengan pembaruan keranjang reaktif, peringatan stok menipis, dan laporan laba kotor harian.',
      keyBenefits: [
        'Checkout kasir reaktif tanpa reload halaman penuh',
        'Peringatan otomatis stok minimum produk',
        'Tampilan mobile-first nyaman untuk tablet & laptop'
      ]
    },
    techView: {
      stack: ['Laravel', 'Livewire', 'Tailwind CSS', 'Alpine.js'],
      architecture: 'Single-Page Application experience memanfaatkan Laravel Livewire tanpa API terpisah.',
      technicalHighlights: [
        'Keranjang belanja event-driven berbasis Livewire',
        'Kalkulasi total & diskon real-time di sisi server',
        'Fondasi eksplorasi sebelum melahirkan Kasiry PWA'
      ]
    },
    links: {
      github: 'https://github.com/yodi-dev/pos-app'
    },
    screenshots: [
      '/images/shop/ss1.png',
      '/images/shop/ss2.png',
      '/images/shop/ss3.png',
      '/images/shop/ss4.png'
    ]
  },
  {
    id: 'sim-klinik',
    title: 'SIM Pelayanan Faskes & Klinik Pratama',
    subtitle: 'Sistem manajemen terintegrasi dari loket pendaftaran, rekam medis, apotek, hingga kasir.',
    kind: 'archive',
    category: 'Layanan & Institusi Daerah',
    badge: 'Arsip · Kesehatan Daerah',
    featured: false,
    status: 'Arsip',
    year: '2023',
    banner: '/images/og/sim-klinik.png',
    clientView: {
      targetAudience: 'Klinik pratama, puskesmas pembantu, & praktik bersama tenaga kesehatan',
      problem: 'Antrean menumpuk, rekam medis kertas rawan terselip, dan stok obat apotek belum sinkron dengan pembayaran.',
      solution: 'Alur manajemen klinik terpadu lintas unit: pendaftaran, pemeriksaan dokter, penebusan obat apotek, dan kasir.',
      keyBenefits: [
        'Riwayat rekam medis digital cepat diakses dokter',
        'Stok obat apotek berkurang otomatis saat resep ditebus',
        'Rekap pendapatan harian transparan lintas unit'
      ]
    },
    techView: {
      stack: ['Laravel', 'MySQL', 'Bootstrap', 'Blade'],
      architecture: 'Modular Multi-Unit Flow: Pendaftaran → Poliklinik → Apotek → Kasir dengan database transactions.',
      technicalHighlights: [
        'Pencatatan batch tanggal kedaluwarsa obat & kartu stok',
        'Integritas transaksi berantai via database transactions',
        'Pemisahan hak akses ketat per profesi nakes & kasir'
      ]
    },
    links: {
      github: 'https://github.com/yodi-dev/sipdkam-now'
    },
    screenshots: [
      '/images/kam/ss1.webp',
      '/images/kam/ss2.webp',
      '/images/kam/ss3.webp',
      '/images/kam/ss4.webp'
    ]
  }
]

export const digitalProducts = projects.filter((p) => p.kind === 'product')
export const customProjects = projects.filter((p) => p.kind === 'custom')
export const archiveProjects = projects.filter((p) => p.kind === 'archive')

export const featuredProjects = projects.filter(
  (project) => project.featured && Boolean(project.links.demo)
)

export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id)
}
