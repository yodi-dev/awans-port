export interface ProjectGuideImage {
  src: string
  alt: string
  caption?: string
  shortLabel?: string
}

export interface ProjectGuideCallout {
  label: string
  text: string
}

export interface ProjectGuideStep {
  title: string
  description: string
  tips?: string
  callouts?: ProjectGuideCallout[]
  images?: ProjectGuideImage[]
}

export interface ProjectFeatureSection {
  code: string
  title: string
  group: 'core' | 'master'
  points: string[]
}

export interface ProjectFaqItem {
  question: string
  answer: string
}

export interface ProjectGuide {
  intro: string
  quickStartNote?: string
  steps: ProjectGuideStep[]
  faq?: ProjectFaqItem[]
}

export interface ProjectPackage {
  name: string
  price: string
  eta: string
  description: string
  features: string[]
  revisions: string
  highlighted?: boolean
}

export interface ProjectTheme {
  name: string
  description: string
  palette: string[]
  previewImage?: string
  demoUrl?: string
  status: 'Tersedia' | 'Segera Hadir'
}

export interface ProjectModule {
  code: string
  title: string
  status: 'Live Preview' | 'Demo Soon' | 'Active'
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

export type ProjectCategory =
  | 'Produk Digital'
  | 'Bisnis & UMKM'
  | 'Pendidikan & Sekolah'
  | 'Layanan & Institusi Daerah'

export interface Project {
  id: string
  title: string
  subtitle: string
  category: ProjectCategory
  badge: string
  featured: boolean
  status: 'Digunakan Aktif' | 'Live Demo' | 'Implementasi Klien' | 'Segera Hadir'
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
  modelSummary?: string
  featureSections?: ProjectFeatureSection[]
  screenshots: string[]
  guide?: ProjectGuide
  themes?: ProjectTheme[]
  modules?: ProjectModule[]
  pricing?: ProjectPackage[]
  orderFormUrl?: string
  seo?: ProjectSeo
}

export const projects: Project[] = [
  {
    id: 'kasiry',
    title: 'Kasiry by Awanbeo',
    subtitle: 'Aplikasi kasir warung pintar, konter pulsa/PLN, & buku utang digital (PWA 100% Offline-First)',
    category: 'Produk Digital',
    badge: 'Produk Utama · PWA Offline',
    featured: true,
    status: 'Digunakan Aktif',
    year: '2026',
    banner: '/images/og/kasiry.png',
    clientView: {
      targetAudience: 'Warung Kelontong, Toko Ritel UMKM, Konter Pulsa & Agen Tarik Tunai/Transfer',
      problem: 'Banyak pemilik warung dan UMKM enggan memakai aplikasi kasir karena wajib login/daftar akun rumit, butuh koneksi internet stabil, terbebani biaya langganan bulanan, serta tidak mencakup pencatatan khas warung seperti buku utang, tarik tunai, dan 5 kantong dana usaha.',
      solution: 'Aplikasi kasir PWA (Progressive Web App) tanpa dinding login (Zero Login Wall) yang langsung siap transaksi dalam hitungan detik, 100% berjalan offline di perangkat dengan penyimpanan IndexedDB lokal, serta mendukung cadangan cloud gratis Rp 0 ke Google Drive & Google Sheets.',
      keyBenefits: [
        'Zero Login Wall & 100% Offline-First: buka web langsung jualan tanpa internet maupun biaya langganan',
        '300 katalog awal barang warung populer Indonesia siap isi harga cepat, plus dukungan scanner barcode USB/OTG & kamera HP',
        'Multi-Harga cerdas (Ecer, Grosir otomatis berdasar Min. Qty, & Agen) serta pembayaran Tunai, QRIS, dan Buku Utang/Bon',
        'Layanan Konter & Keuangan Terpadu: Tarik Tunai/Transfer, Pulsa & Token PLN, Buka/Tutup Shift, dan 5 Kantong Dana Toko',
        'Cetak struk thermal 58mm/80mm via Bluetooth BLE, USB OTG, Serial COM, atau printer biasa, plus ekspor Excel 10-sheet'
      ]
    },
    techView: {
      stack: ['Vue 3.5', 'Vite 8', 'Tailwind CSS v4', 'Dexie 4 (IndexedDB)', 'Workbox PWA', 'SheetJS'],
      architecture: 'Offline-First PWA dengan Dual-Layout Adaptif (Mobile Thumb-Zone & Desktop Bento Workstation), penyimpanan lokal IndexedDB schema v8 (jendela aktif 90 hari + arsip tahunan), serta sinkronisasi dua arah ke Google Drive & Sheets.',
      technicalHighlights: [
        '64 skenario automated test (11 suite Vitest + fake-indexeddb + happy-dom) mencakup migrasi DB v1–v8, pricing, 5 kantong dana, dan printer',
        'ESC/POS Thermal Printer engine universal: Web Bluetooth, WebUSB, Web Serial COM, dan fallback hidden iframe @page',
        'Hybrid Barcode Scanner menggabungkan hardware HID keyboard listener global + kamera @zxing/library & BarcodeDetector native',
        'Skalabilitas multi-tahun dengan shallowRef 90-hari aktif dan fitur Arsip Data Tahunan ke JSON + Google Drive'
      ]
    },
    links: {
      demo: 'https://kasiry.awanbeo.my.id/'
    },
    screenshots: [
      '/images/kasiry/banner.webp'
    ],
    guide: {
      intro: 'Kasiry dirancang agar bisa langsung dipakai berjualan dalam 1 menit tanpa perlu membuat akun. Semua data tersimpan aman di perangkat Anda sendiri.',
      quickStartNote: 'Buka https://kasiry.awanbeo.my.id/ di Chrome/Edge (HP Android atau Laptop), lalu pilih "Install App" atau "Tambahkan ke Layar Utama" agar bisa berjalan penuh layaknya aplikasi native tanpa internet.',
      steps: [
        {
          title: '1. Langsung Transaksi atau Sesuaikan Profil Toko',
          description: 'Saat pertama dibuka, Warung Kasiry sudah menyediakan 300 nama barang populer warung dengan harga Rp 0. Anda bisa langsung mengetuk barang di kasa untuk mengisi harganya sekali saja, atau masuk ke menu Kelola Barang untuk mengisi harga secara massal.',
          tips: 'Jika ingin memulai dari nol tanpa 300 katalog bawaan, buka Pengaturan → klik "Mulai Toko Kosong".'
        },
        {
          title: '2. Gunakan Barcode Scanner atau Pencarian Cepat',
          description: 'Tekan tombol "/" di keyboard (atau tap kolom cari di HP) untuk mencari barang. Jika memiliki scanner barcode USB/Bluetooth OTG, cukup arahkan dan scan langsung; barang baru yang belum terdaftar akan otomatis memunculkan modal input kilat.',
          tips: 'Di desktop, tekan tombol F2 untuk langsung membuka layar Pembayaran.'
        },
        {
          title: '3. Pilih Metode Bayar: Tunai, QRIS, atau Buku Utang',
          description: 'Untuk pelanggan umum, gunakan Tunai atau QRIS. Untuk pelanggan langganan yang mencatat bon/cicilan, pilih atau daftarkan nama pelanggan terlebih dahulu agar sisa tagihan masuk ke Buku Utang.',
          tips: 'Akun "Umum" otomatis dilindungi agar tidak bisa dipakai mencatat utang.'
        },
        {
          title: '4. Buka/Tutup Shift & Pantau 5 Kantong Keuangan',
          description: 'Aktifkan Shift di awal hari dengan mengisi modal awal laci. Di akhir hari, gunakan Tutup Shift untuk mencocokkan uang fisik laci dengan catatan sistem dan kirim laporannya ke WhatsApp.',
          tips: 'Gunakan menu Keuangan untuk memantau saldo terpisah antara Uang Laci, Uang Kas, Rekening/QRIS, Tabungan, dan Saldo Pihak Ketiga (Pulsa/PLN).'
        },
        {
          title: '5. Hubungkan Printer Thermal & Cadangan Google Cloud',
          description: 'Buka Pengaturan → Tab Printer untuk menyambungkan printer thermal 58mm/80mm (Bluetooth/USB) dan melakukan Tes Cetak. Aktifkan sinkronisasi Google Drive & Sheets di menu Sistem agar data aman jika perangkat berganti.',
          tips: 'Cadangan Google Cloud berjalan dengan biaya Rp 0 menggunakan akun Google pribadi Anda.'
        }
      ],
      faq: [
        {
          question: 'Apakah data transaksi hilang jika internet mati atau browser ditutup?',
          answer: 'Tidak. Seluruh data disimpan secara lokal di IndexedDB browser dengan persistent storage, sehingga tetap aman meski offline atau tab ditutup.'
        },
        {
          question: 'Apakah ada biaya langganan bulanan?',
          answer: 'Tidak ada. Kasiry gratis digunakan secara mandiri tanpa biaya sewa server maupun potongan komisi transaksi.'
        },
        {
          question: 'Printer thermal apa saja yang didukung?',
          answer: 'Mendukung printer thermal 58mm dan 80mm melalui Web Bluetooth (Android/PC), WebUSB (kabel OTG/PC), Web Serial, serta printer OS biasa lewat dialog cetak browser.'
        }
      ]
    }
  },
  {
    id: 'cataty',
    title: 'Cataty by Awanbeo',
    subtitle: 'Catatan keuangan pribadi offline-first (PWA) dengan ledger akurat, pemisahan saldo siap pakai, & backup Google Drive pribadi',
    category: 'Produk Digital',
    badge: 'Produk Utama · PWA Offline',
    featured: true,
    status: 'Digunakan Aktif',
    year: '2026',
    banner: '/images/og/cataty.png',
    clientView: {
      targetAudience: 'Individu, Pekerja, Mahasiswa, & Keluarga yang Ingin Mencatat Keuangan Harian secara Rapi & Privat',
      problem: 'Banyak aplikasi pencatat keuangan mewajibkan pembuatan akun, bergantung pada koneksi internet, penuh iklan atau langganan, serta mencampurkan uang siap pakai harian dengan tabungan sehingga saldo operasional sulit dipantau.',
      solution: 'Aplikasi PWA catatan keuangan pribadi 100% gratis (tanpa iklan, tanpa langganan) dan offline-first. Seluruh catatan disimpan lokal di perangkat (IndexedDB) tanpa server backend, memakai perhitungan ledger-first akurat, memisahkan Available Balance vs Total Aset & Net Worth, dan mendukung backup opsional ke Google Drive pribadi.',
      keyBenefits: [
        '100% Offline-First & Bisa Di-install (PWA): langsung jalan di browser HP/desktop dan dapat dipasang ke Home Screen Android & iOS Safari tanpa internet',
        'Privasi Penuh (Data Milik Sendiri): seluruh data tersimpan lokal di IndexedDB browser tanpa akun wajib maupun pelacakan, dengan backup opsional Google Drive pribadi (drive.file)',
        'Ledger-First & Akurat: saldo akun dihitung otomatis dari saldo awal + pemasukan − pengeluaran + transfer ± reconcile + mutasi utang/piutang',
        'Pisahkan Available Balance vs Total Aset & Net Worth: uang siap pakai harian terpisah dari tabungan/investasi, lengkap dengan tombol ikon mata untuk menyembunyikan nominal',
        'Multi-Item dalam Satu Struk & Otomatisasi: pecah satu struk menjadi beberapa item/kategori, saran auto-fill pintar, transaksi berulang 1-tap, serta pencatatan utang & piutang'
      ]
    },
    techView: {
      stack: ['PWA (Offline-First)', 'IndexedDB (12 Tabel)', 'Google Drive API (drive.file)', 'JSON & CSV Export', 'Cloudflare Pages'],
      architecture: 'Arsitektur Offline-First PWA tanpa server backend: seluruh data ledger (12 tabel) tersimpan lokal di IndexedDB browser dengan preferensi tampilan privasi di localStorage, serta pencadangan opsional langsung ke Google Drive pribadi pengguna (cataty-backup.json).',
      technicalHighlights: [
        'Ledger-first calculation engine tanpa edit saldo langsung; penyesuaian saldo menggunakan fitur Cocokkan Saldo (Reconcile) yang tercatat rapi di riwayat',
        'Google Drive Sync (scope terbatas drive.file) dengan Smart Auto-Backup saat online, proteksi konflik perangkat baru, dan Riwayat Versi Google Drive',
        'Ekspor & Impor snapshot lengkap JSON (seluruh 12 tabel data) serta ekspor transaksi ke format CSV',
        'Proteksi saldo kurang pada transaksi berulang untuk jenis Pengeluaran dan Transfer guna mencegah saldo minus tak sengaja'
      ]
    },
    links: {
      demo: 'https://cataty.awanbeo.my.id',
      demoLabel: 'Buka Aplikasi',
      mirror: 'https://cataty.pages.dev',
      mirrorLabel: 'Mirror Cloudflare Pages (cataty.pages.dev)'
    },
    legalLinks: {
      privacy: 'https://cataty.awanbeo.my.id/privacy.html',
      terms: 'https://cataty.awanbeo.my.id/terms.html'
    },
    modelSummary: '100% gratis (tanpa iklan, tanpa langganan), offline-first (data tersimpan lokal di IndexedDB browser perangkat), tanpa server backend pelacakan, dan cadangan cloud opsional langsung ke Google Drive pribadi (cataty-backup.json, scope terbatas drive.file).',
    featureSections: [
      {
        code: 'A',
        title: 'Beranda (Dashboard)',
        group: 'core',
        points: [
          'Hero Card Saldo: menampilkan Available Balance sebagai fokus utama, serta Total Aset dan Net Worth yang dapat disembunyikan/ditampilkan (Rp ••••••) lewat tombol ikon mata (tersimpan di localStorage).',
          'Arus Kas Hari Ini: ringkasan Pemasukan Hari Ini dan Pengeluaran Hari Ini secara real-time.',
          'Aksi Cepat (Quick Actions): tombol pintas Pengeluaran, Pemasukan, dan Transfer, plus tombol tengah + di navigasi bawah.',
          'Pengingat Transaksi Berulang: muncul otomatis saat jadwal jatuh tempo lengkap dengan tombol Catat 1-tap dan peringatan jika saldo akun sumber kurang.',
          'Transaksi Terbaru: daftar 6 transaksi terakhir dengan pintasan Lihat Semua ke tab Riwayat.'
        ]
      },
      {
        code: 'B',
        title: 'Pencatatan Transaksi (+ Catat)',
        group: 'core',
        points: [
          'Mendukung 3 jenis transaksi: Pengeluaran, Pemasukan, dan Transfer Antar Akun.',
          'Auto-Fill Pintar: saat mengetik judul transaksi, Cataty menyarankan template dari histori sebelumnya (mengisi otomatis akun, merchant, kategori, hingga rincian item).',
          'Mode Single-Item & Multi-Item: pecah satu transaksi/struk menjadi beberapa baris rincian dengan kategori dan nominal masing-masing.',
          'Tambah Merchant Cepat: langsung tambahkan toko atau warung baru tanpa keluar dari form transaksi.'
        ]
      },
      {
        code: 'C',
        title: 'Riwayat Transaksi',
        group: 'core',
        points: [
          'Pencarian transaksi berdasarkan judul, catatan, item, kategori, atau merchant.',
          'Panel filter lengkap: Jenis transaksi, Rentang tanggal, Akun, Kategori, dan Merchant.',
          'Kartu riwayat dapat diperluas (expandable) untuk melihat rincian item pada transaksi multi-item dan catatan transaksi, lengkap dengan aksi Edit dan Hapus (otomatis menghitung ulang saldo).'
        ]
      },
      {
        code: 'D',
        title: 'Laporan & Anggaran',
        group: 'core',
        points: [
          'Ringkasan Periode: pilihan Bulan Ini, Bulan Lalu, Tahun Ini, atau Rentang Tanggal Kustom.',
          'Rincian Per Kategori: breakdown pengeluaran dan pemasukan per kategori beserta persentasenya. Mengetuk salah satu kategori langsung membuka Riwayat yang sudah terfilter ke kategori tersebut.',
          'Grafik Tren 6 Bulan: visualisasi perbandingan pemasukan vs pengeluaran 6 bulan terakhir (bisa diketuk per bulan).',
          'Anggaran (Budget): tetapkan batas pengeluaran bulanan per kategori dan pantau progres pemakaiannya.'
        ]
      },
      {
        code: 'E.1',
        title: 'Kelola Akun',
        group: 'master',
        points: [
          'Mendukung jenis akun Tunai, Bank, E-Wallet, Tabungan, Investasi, dan Lainnya.',
          'Pengaturan per akun untuk ikut atau tidak ke dalam hitungan Available Balance.',
          'Ringkasan Total Available vs Total Non-Available.',
          'Cocokkan Saldo (Reconcile): menyamakan saldo aplikasi dengan saldo asli di rekening/dompet lewat transaksi penyesuaian otomatis yang tercatat rapi di riwayat.'
        ]
      },
      {
        code: 'E.2',
        title: 'Kelola Kategori & Subkategori',
        group: 'master',
        points: [
          'Kategori bawaan Bahasa Indonesia lengkap untuk Pemasukan dan Pengeluaran.',
          'Mendukung pembuatan kategori kustom dan subkategori (1 tingkat di bawah induk).',
          'Arsip otomatis untuk kategori yang sudah pernah dipakai transaksi.'
        ]
      },
      {
        code: 'E.3',
        title: 'Daftar Merchant',
        group: 'master',
        points: [
          'Kelola daftar toko, warung, atau pihak transaksi.',
          'Mendukung tambah merchant langsung dari form pencatatan tanpa berpindah tab.'
        ]
      },
      {
        code: 'E.4',
        title: 'Utang & Pinjaman',
        group: 'master',
        points: [
          'Terdiri dari 2 tab: Utang Saya dan Orang Berutang (Piutang/Talangan).',
          'Mendukung pencatatan pembayaran cicilan berkala/parsial hingga lunas.',
          'Pada pembayaran utang memisahkan pokok utang vs bunga/biaya admin (bunga otomatis tercatat sebagai pengeluaran Biaya Keuangan).'
        ]
      },
      {
        code: 'E.5',
        title: 'Transaksi Berulang',
        group: 'master',
        points: [
          'Jadwalkan transaksi rutin (Harian, Mingguan, Bulanan, Tahunan) untuk Pengeluaran, Pemasukan, maupun Transfer.',
          'Konfirmasi 1-tap saat jatuh tempo memajukan jadwal berikutnya otomatis.',
          'Proteksi Saldo Kurang: Pengeluaran dan Transfer berulang diblokir jika saldo akun sumber tidak mencukupi (mencegah saldo minus tak sengaja).'
        ]
      },
      {
        code: 'E.6',
        title: 'Pencadangan & Ekspor Data',
        group: 'master',
        points: [
          'Google Drive Sync (Sinkronkan Sekarang) langsung ke Google Drive pribadi (cataty-backup.json, scope terbatas drive.file) dengan Smart Auto-Backup saat online.',
          'Proteksi konflik agar perangkat baru tidak menimpa cadangan Drive secara tidak sengaja, serta Riwayat Versi Google Drive untuk pemulihan darurat.',
          'Ekspor/Impor Manual: unduh & pulihkan snapshot lengkap JSON (seluruh 12 tabel data) dan ekspor CSV transaksi.'
        ]
      }
    ],
    screenshots: [
      '/images/cataty/banner.webp',
      '/images/cataty/ss-beranda.webp',
      '/images/cataty/ss-akun.webp',
      '/images/cataty/ss-catat.webp',
      '/images/cataty/ss-berulang.webp',
      '/images/cataty/ss-laporan.webp',
      '/images/cataty/ss-anggaran.webp',
      '/images/cataty/ss-backup.webp'
    ],
    seo: {
      title: 'Cataty — Catatan Keuangan Pribadi | Detail & Panduan | Awanbeo',
      description: 'Catat keuangan harian lebih rapi, cepat di HP, tanpa server, dan tetap tersinkron ke Google Drive pribadi. 100% gratis & offline-first PWA oleh Awanbeo.',
      ogImage: '/images/og/cataty.png',
      ogImageAlt: 'Cataty — Catatan Keuangan Pribadi Offline-First PWA oleh Awanbeo'
    },
    guide: {
      intro: 'Cataty siap digunakan dalam 3 menit langsung dari browser HP atau desktop tanpa membuat akun, tanpa iklan, dan tanpa biaya langganan.',
      quickStartNote: 'Buka https://cataty.awanbeo.my.id (atau cerminan Cloudflare Pages di https://cataty.pages.dev). Di Chrome Android pilih "Tambahkan ke Layar Utama / Install App", atau di Safari iPhone/iPad tekan Share → Add to Home Screen.',
      steps: [
        {
          title: '1. Buka & Pasang di HP (Opsional)',
          description: 'Buka https://cataty.awanbeo.my.id di browser HP atau desktop. Pasang ke Home Screen agar dapat dipakai layaknya aplikasi native meski tanpa koneksi internet.',
          callouts: [
            {
              label: 'Chrome Android',
              text: 'Buka menu browser (⋮) lalu pilih Tambahkan ke Layar Utama atau Install App.'
            },
            {
              label: 'Safari iPhone / iPad',
              text: 'Ketuk tombol Share (ikon kotak panah atas), lalu pilih Add to Home Screen.'
            }
          ],
          images: [
            {
              src: '/images/cataty/ss-beranda.webp',
              shortLabel: 'Beranda',
              alt: 'Tampilan Beranda Cataty menampilkan Available Balance, Total Aset, Net Worth, Arus Kas Hari Ini, dan transaksi terbaru',
              caption: 'Beranda: Available Balance, ikon mata privasi, & tombol +'
            }
          ]
        },
        {
          title: '2. Atur Akun & Saldo Awal',
          description: 'Masuk ke Lainnya → Kelola Akun. Edit atau tambah rekening, tunai, e-wallet, tabungan, maupun investasi kamu, lalu tentukan mana yang masuk Available Balance (uang siap pakai) dan mana yang dipisah.',
          tips: 'Gunakan tombol Timbangan (Cocokkan Saldo / Reconcile) jika ingin menyamakan saldo awal dengan kondisi rekening sekarang.',
          images: [
            {
              src: '/images/cataty/ss-akun.webp',
              shortLabel: 'Kelola Akun',
              alt: 'Tampilan menu Kelola Akun Cataty menampilkan Total Available, Total Non-Available, daftar akun, dan tombol Timbangan Reconcile',
              caption: 'Kelola Akun: Available vs Non-Available & ikon Timbangan'
            }
          ]
        },
        {
          title: '3. Catat Transaksi Harian',
          description: 'Tekan tombol + di tengah bawah (atau pintasan di Beranda). Pilih Pengeluaran, Pemasukan, atau Transfer. Saat mengetik judul, Cataty juga memberi saran auto-fill dari histori transaksi sebelumnya.',
          tips: 'Jika satu struk berisi beberapa jenis barang atau kategori berbeda, aktifkan mode Multi-Item.',
          images: [
            {
              src: '/images/cataty/ss-catat.webp',
              shortLabel: 'Form + Catat',
              alt: 'Form Catat Transaksi Cataty dalam Mode Multi-Item dengan dua baris item dan kategori berbeda',
              caption: 'Form + Catat: Mode Multi-Item dalam satu struk'
            }
          ]
        },
        {
          title: '4. Jadwalkan Tagihan Rutin & Pantau Laporan',
          description: 'Tambahkan rutinitas harian, mingguan, bulanan, atau tahunan di Lainnya → Transaksi Berulang, lalu pantau arus kas, grafik tren 6 bulan, serta anggaran bulanan di tab Laporan.',
          images: [
            {
              src: '/images/cataty/ss-berulang.webp',
              shortLabel: 'Transaksi Berulang',
              alt: 'Daftar Transaksi Berulang Cataty dengan jadwal rutin dan tombol konfirmasi 1-tap Catat',
              caption: 'Transaksi Berulang: jadwal rutin & konfirmasi 1-tap'
            },
            {
              src: '/images/cataty/ss-laporan.webp',
              shortLabel: 'Laporan Keuangan',
              alt: 'Halaman Laporan Keuangan Cataty menampilkan ringkasan periode, breakdown kategori, dan grafik tren 6 bulan terakhir',
              caption: 'Laporan: breakdown kategori & tren 6 bulan'
            },
            {
              src: '/images/cataty/ss-anggaran.webp',
              shortLabel: 'Anggaran',
              alt: 'Tab Anggaran (Budget) Cataty menampilkan progres batas pengeluaran bulanan per kategori',
              caption: 'Anggaran: pantau progres batas pengeluaran bulanan'
            }
          ]
        },
        {
          title: '5. Aktifkan Cadangan Google Drive',
          description: 'Buka Lainnya → Pencadangan & Ekspor Data (atau ketuk indikator status di kanan atas), lalu hubungkan akun Google kamu. Data cadangan tersimpan aman di Google Drive pribadi (cataty-backup.json).',
          tips: 'Kamu juga bisa mengunduh cadangan JSON lengkap (12 tabel) atau ekspor CSV kapan saja.',
          images: [
            {
              src: '/images/cataty/ss-backup.webp',
              shortLabel: 'Pencadangan',
              alt: 'Menu Pencadangan & Ekspor Data Cataty menampilkan Google Drive Backup serta Ekspor JSON, Impor JSON, dan Ekspor CSV',
              caption: 'Pencadangan: Google Drive Backup & Ekspor/Impor JSON/CSV'
            }
          ]
        }
      ],
      faq: [
        {
          question: 'Apakah Cataty berbayar atau ada iklannya?',
          answer: 'Tidak. Cataty 100% gratis dan bebas iklan serta tanpa biaya langganan.'
        },
        {
          question: 'Di mana data keuangan saya disimpan?',
          answer: 'Di browser perangkat kamu sendiri (IndexedDB). Jika kamu menghubungkan Google Drive, salinan cadangannya hanya disimpan di Google Drive pribadi kamu.'
        },
        {
          question: 'Apakah pengembang bisa melihat isi catatan keuangan atau file Google Drive saya?',
          answer: 'Tidak. Cataty tidak punya server backend untuk membaca data pengguna, dan integrasi Google Drive memakai izin terbatas drive.file sehingga hanya bisa menyentuh file cataty-backup.json yang dibuat oleh Cataty sendiri.'
        },
        {
          question: 'Bagaimana jika saya ganti HP atau membersihkan data browser?',
          answer: 'Sebelum reset/ganti HP, pastikan sudah menekan Sinkronkan Sekarang di menu Pencadangan Google Drive atau mengunduh file cadangan JSON. Di perangkat baru, cukup buka Cataty dan pulihkan dari Google Drive atau file JSON tersebut.'
        },
        {
          question: 'Kenapa saldo akun saya tidak bisa diedit langsung?',
          answer: 'Cataty memakai prinsip ledger-first supaya setiap perubahan saldo punya jejak yang jelas. Gunakan fitur Cocokkan Saldo (Reconcile) di menu Kelola Akun untuk menyesuaikan saldo aktual.'
        }
      ]
    }
  },
  {
    id: 'undangy',
    title: 'Undangy by Awanbeo',
    subtitle: 'Klik. Bagikan. Rayakan. Layanan & template undangan digital berbasis web yang personal, elegan, dan bebas ribet',
    category: 'Produk Digital',
    badge: 'Template & Layanan Undangan',
    featured: true,
    status: 'Digunakan Aktif',
    year: '2026',
    banner: '/images/og/undangy.png',
    clientView: {
      targetAudience: 'Calon Pengantin, Keluarga Penyelenggara Acara, & Event Organizer',
      problem: 'Banyak undangan digital terasa kaku, penuh iklan/watermark, atau membatasi jumlah link tamu. Berawal dari proyek perdana untuk sahabat (undangan-reza) dan berkembang ke proyek komersial pertama (undangy-ella-yono), lahirlah sistem template Undangy Starter.',
      solution: 'Undangan digital berbasis web modern (Nuxt 3 + Tailwind CSS) yang dikemas dalam arsitektur template modular. Tamu cukup klik tautan personal (?to=Nama+Tamu), membaca detail acara, mengirim ucapan/RSVP, dan membuka lokasi Google Maps dengan cepat di HP.',
      keyBenefits: [
        'Tautan personal otomatis per nama tamu (?to=Nama+Tamu) dengan pratinjau WhatsApp (OG Meta) yang rapi',
        'Fitur lengkap sesuai kebutuhan: Countdown Hari H, Peta Google Maps, Galeri Foto, Love Story, Digital Gift, & Musik Latar',
        'Evolusi teruji di lapangan: dari proyek perdana undangan-reza hingga implementasi berbayar undangy-ella-yono',
        'Tanpa batas jumlah sebar tautan dan bebas iklan pihak ketiga'
      ]
    },
    techView: {
      stack: ['Nuxt 3', 'Vue 3', 'Tailwind CSS', 'Supabase', 'Splide.js', 'AOS'],
      architecture: 'Modular Starter Architecture (undangy-starter): memisahkan komponen inti (shared/ seperti AudioPlayer & composables useGuest) dari folder tema (themes/maroon) serta konfigurasi terpusat di data/invitation.ts.',
      technicalHighlights: [
        'Dynamic Open Graph & Meta Title per nama tamu undangan saat dibagikan ke WhatsApp',
        'Buku tamu & ucapan digital berbasis Supabase (untuk demo publik & arsip, data ucapan klien dijaga privasinya dan tidak diekspos mentah)',
        'Optimasi aset WebP, Google Fonts preload/swap, dan galeri foto interaktif dengan vue-easy-lightbox'
      ]
    },
    links: {
      demo: 'https://undangy-ella-yono.vercel.app'
    },
    orderFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdjaZyjCx4FnpPk14gJi9Cg1Jk-5GFq4NE3lc3_mXLc77hvPA/viewform?usp=header',
    screenshots: [
      '/images/undangy/banner.jpg',
      '/images/undangy/landing.webp',
      '/images/undangy/ivory-cover.webp',
      '/images/undangy/countdown.webp'
    ],
    themes: [
      {
        name: 'Maroon Elegance',
        description: 'Nuansa burgundy/maroon yang hangat, formal, dan berkelas dengan tipografi klasik.',
        palette: ['#2A0D14', '#5B1A26', '#F8F4F3'],
        previewImage: '/images/undangy/landing.webp',
        demoUrl: 'https://undangy-ella-yono.vercel.app',
        status: 'Tersedia'
      },
      {
        name: 'Warm Ivory',
        description: 'Nuansa krem lembut & emas hangat yang romantis, ringan, dan cocok untuk acara intim maupun outdoor.',
        palette: ['#EEE9DF', '#403C32', '#E8DECB'],
        previewImage: '/images/undangy/ivory-cover.webp',
        demoUrl: 'https://undangy-okta-anto.vercel.app/',
        status: 'Tersedia'
      },
      {
        name: 'Katalog Tema Lainnya',
        description: 'Koleksi tema tambahan sedang dalam pengembangan. Untuk Paket Sultan, desain bisa dibuat 100% custom dari nol.',
        palette: ['#1B2C45', '#4874A8', '#F0F4F9'],
        status: 'Segera Hadir'
      }
    ],
    guide: {
      intro: 'Undangy by Awanbeo hadir sebagai layanan pembuatan undangan digital siap pakai maupun kustom penuh. Anda cukup memilih paket, mengirimkan data acara, dan tautan undangan siap disebar dalam 2–7 hari kerja sesuai paket.',
      quickStartNote: 'Contoh nyata Tema Maroon dapat dilihat melalui tombol Live Demo. Data ucapan/RSVP klien asli dilindungi privasinya dan disiapkan agar tidak bergantung pada database gratis yang mudah suspend.',
      steps: [
        {
          title: '1. Pilih Paket & Tema Undangan',
          description: 'Tentukan paket yang sesuai kebutuhan acara Anda: Paket Hemat (ilustrasi simpel), Paket Pas (foto galeri, musik, buku tamu & amplop digital), atau Paket Sultan (100% desain kustom & video pre-wedding).'
        },
        {
          title: '2. Kirim Data Mempelai, Jadwal, & Foto via Form',
          description: 'Isi formulir data undangan (nama mempelai, nama orang tua, jadwal & link Google Maps acara, pilihan lagu, serta unggah foto) melalui Google Form resmi Undangy agar data tersusun rapi tanpa salah ketik.'
        },
        {
          title: '3. Pratinjau & Revisi Desain',
          description: 'Tim Awanbeo akan mengirimkan tautan pratinjau agar Anda bisa mengecek teks, tata letak, musik, dan tampilan di HP sebelum disebarkan.'
        },
        {
          title: '4. Sebar Tautan Personal ke Daftar Tamu',
          description: 'Tambahkan parameter ?to=Nama+Tamu di ujung tautan (misalnya ?to=Budi+Santoso) agar nama tamu tampil langsung di sampul depan undangan saat dibuka.',
          tips: 'Kami juga menyediakan panduan format pesan WhatsApp siap salin untuk memudahkan penyebaran ke grup keluarga dan kerabat.'
        }
      ],
      faq: [
        {
          question: 'Berapa lama proses pengerjaan undangan?',
          answer: 'Paket Hemat siap dalam 2–3 hari kerja, Paket Pas dalam 3–5 hari kerja, dan Paket Sultan (desain kustom penuh) dalam 5–7 hari kerja setelah seluruh data dan foto diterima.'
        },
        {
          question: 'Apakah jumlah tamu yang bisa diundang dibatasi?',
          answer: 'Tidak dibatasi. Anda bebas membagikan tautan personal ke sebanyak mungkin tamu undangan tanpa biaya tambahan.'
        },
        {
          question: 'Bagaimana dengan revisi jika ada perubahan jadwal atau typo?',
          answer: 'Setiap paket sudah termasuk jatah revisi (1x untuk Paket Hemat, 2x untuk Paket Pas, dan 3x termasuk layout untuk Paket Sultan).'
        }
      ]
    },
    pricing: [
      {
        name: 'Paket HEMAT',
        price: 'Rp 50K',
        eta: 'Siap 2–3 Hari',
        description: 'Pilihan cerdas untuk undangan yang simpel namun tetap elegan.',
        features: [
          'Pilihan tema tersedia: Maroon Elegance atau Warm Ivory',
          'Visual menggunakan ilustrasi cantik (Tanpa Foto)',
          'Informasi Mempelai & Detail Acara (Maks. 2 Acara)',
          'Navigasi Lokasi (Google Maps) & Countdown Timer',
          'RSVP (Konfirmasi Kehadiran) via tombol WhatsApp'
        ],
        revisions: 'Maksimal 1x revisi minor (teks/typo)'
      },
      {
        name: 'Paket PAS',
        price: 'Rp 150K',
        eta: 'Siap 3–5 Hari',
        description: 'Fiturnya lengkap, harganya masuk akal. Paling pas untuk sebagian besar acara!',
        highlighted: true,
        features: [
          'Semua fitur Paket Hemat + Pilihan tema siap pakai (Maroon Elegance / Warm Ivory)',
          'Galeri Foto (Maksimal 10 Foto) & Cover Foto',
          'Background Music (Lagu bisa request)',
          'Buku Tamu / Kolom Ucapan Digital & Love Story',
          'Fitur Digital Gift (Amplop/kado digital via QRIS/Rekening)'
        ],
        revisions: 'Maksimal 2x revisi minor'
      },
      {
        name: 'Paket SULTAN',
        price: 'Rp 350K',
        eta: 'Siap 5–7 Hari',
        description: 'Undangan eksklusif didesain 100% custom dari nol untuk mewujudkan imajinasimu.',
        features: [
          'Semua fitur Paket Pas + 100% Custom Design dari nol',
          'Layout bebas, jumlah foto fleksibel + Video Pre-Wedding',
          'Animasi khusus yang lebih smooth & interaktif',
          'Info Multi-Event tak terbatas (Pengajian, Siraman, Akad, Resepsi)',
          'Kolom "Turut Mengundang" & Denah Custom / Patokan Jalan'
        ],
        revisions: 'Maksimal 3x revisi (termasuk layout/desain)'
      }
    ]
  },
  {
    id: 'pesany',
    title: 'Pesany by Awanbeo',
    subtitle: 'Sistem pemesanan & katalog digital praktis untuk membantu UMKM menerima order pelanggan lebih rapi',
    category: 'Produk Digital',
    badge: 'Coming Soon',
    featured: false,
    status: 'Segera Hadir',
    year: '2026',
    banner: '/images/og/pesany.png',
    clientView: {
      targetAudience: 'UMKM Kuliner, Toko Lokal, & Pelaku Usaha Jasa',
      problem: 'Pesanan yang masuk lewat chat sering tercecer, format pesanan tidak seragam, dan pemilik usaha kesulitan merekap order harian secara rapi.',
      solution: 'Platform pemesanan digital mandiri dari Awanbeo yang merapikan alur katalog produk, keranjang pesanan, dan pengiriman ringkasan order langsung ke pemilik usaha.',
      keyBenefits: [
        'Katalog produk ringan yang mudah diakses pelanggan dari tautan langsung',
        'Format rekap pesanan otomatis yang jelas dan mengurangi salah catat',
        'Dirancang ramah pengguna awam tanpa proses instalasi yang rumit'
      ]
    },
    techView: {
      stack: ['Vue / Nuxt', 'Tailwind CSS', 'Web Platform'],
      architecture: 'Sedang dalam tahap pengembangan aktif di ekosistem Awanbeo.',
      technicalHighlights: [
        'Dirancang terintegrasi mulus dengan alur kerja UMKM lokal Indonesia',
        'Detail arsitektur dan panduan penggunaan akan dipublikasikan saat rilis'
      ]
    },
    links: {},
    screenshots: [],
    guide: {
      intro: 'Pesany by Awanbeo sedang dalam tahap pengembangan aktif. Halaman ini akan diperbarui dengan live demo serta panduan operasional saat versi publik dirilis.',
      quickStartNote: 'Tertarik menjadi pengguna awal (early adopter) Pesany? Sampaikan kebutuhan usahamu melalui WhatsApp.',
      steps: [
        {
          title: 'Segera Hadir (Coming Soon)',
          description: 'Panduan pembuatan katalog, pengaturan format order, dan pengelolaan pesanan pelanggan akan tersedia di sini setelah peluncuran.'
        }
      ]
    }
  },
  {
    id: 'jeff-photography',
    title: 'Jef Lee Photography',
    subtitle: 'Platform portofolio fotografi editorial & sistem booking headless untuk fotografer profesional Australia',
    category: 'Bisnis & UMKM',
    badge: 'Web Publik Live · Dashboard Soon',
    featured: false,
    status: 'Live Demo',
    year: '2025',
    banner: '/images/og/jeff-photography.png',
    clientView: {
      targetAudience: 'Jef Lee (Fotografer Australia), Calon Klien Photoshoot Keluarga, Portrait, & Acara',
      problem: 'Fotografer membutuhkan showcase karya berkelas editorial bernuansa minimalis Jepang dengan 11 kategori pemotretan, form booking langsung dengan notifikasi cepat, serta biaya operasional bulanan nol rupiah (Rp 0).',
      solution: 'Platform decoupled modern menggabungkan Nuxt 3 frontend ultra-cepat di Cloudflare Pages (web publik sudah dapat diakses) dengan Laravel 12 Headless CMS di Render, Cloudflare R2 storage permanen, dan TiDB Cloud Serverless (saat ini dalam tahap pembahasan lanjutan sebelum peluncuran penuh).',
      keyBenefits: [
        'Galeri 11 tema terkurasi dengan Lightbox keyboard-friendly & grid seimbang kelipatan 3',
        'Studio Banner 21:9 interaktif dengan Rule-of-Thirds focal point slider',
        'Sistem notifikasi booking otomatis ganda (HTTPS Email API + 1-Click WhatsApp)',
        'Biaya operasional infrastruktur Rp 0 per bulan dengan uptime cloud terjaga'
      ]
    },
    techView: {
      stack: ['Nuxt 3', 'Vue 3', 'Laravel 12', 'Tailwind CSS', 'Cloudflare R2', 'TiDB Cloud'],
      architecture: 'Decoupled Headless Architecture. Frontend SSG/Edge di Cloudflare Pages, RESTful API di Docker FrankenPHP Render, database MySQL SSL TiDB Serverless, dan R2 Object Storage.',
      technicalHighlights: [
        '60 Automated Feature Tests (224 assertions) mencakup autentikasi, CRUD, dan API',
        'Driver notifikasi email berbasis HTTPS REST API (Resend & Brevo) kebal blokir port SMTP',
        'Penyimpanan foto terdistribusi di Cloudflare R2 via custom subdomain cdn.awanbeo.my.id'
      ]
    },
    links: {
      demo: 'https://jef-lee.pages.dev/',
      docs: '/docs/jeff-photography'
    },
    modules: [
      {
        code: '01',
        title: 'Public Portfolio Website',
        status: 'Live Preview',
        description: 'Frontend Nuxt 3 SSG di Cloudflare Pages. Menampilkan 11 tema fotografi editorial, galeri lightbox keyboard-friendly, dan formulir booking langsung.',
        url: 'https://jef-lee.pages.dev/',
        urlLabel: 'Kunjungi Web Publik'
      },
      {
        code: '02',
        title: 'Admin Dashboard CMS',
        status: 'Demo Soon',
        description: 'Panel manajemen headless Laravel 12 untuk mengelola album, mengatur focal point banner 21:9 (Rule of Thirds), dan memproses booking. Demo publik segera hadir (masih dalam tahap pembahasan klien).'
      }
    ],
    seo: {
      locale: 'en_AU',
      ogImage: '/images/og/jeff-photography.png',
      ogImageAlt: 'Jef Lee Photography — Editorial Portfolio & Booking Platform by Awanbeo'
    },
    screenshots: [
      '/images/jeff/preview1.jpeg',
      '/images/jeff/preview2.jpeg',
      '/images/jeff/preview3.jpeg',
      '/images/jeff/jeff-portrait.jpeg'
    ],
    guide: {
      intro: 'This platform consists of two separate applications: the Public Portfolio Website (live on Cloudflare Pages) and the Headless Admin Dashboard CMS (Laravel 12, currently in client discussion before public demo release).',
      quickStartNote: 'Public Website (Live): https://jef-lee.pages.dev/ · Admin Dashboard Demo: Coming Soon. Full English client handover guide is available on the Documentation page.',
      steps: [
        {
          title: '1. Public Portfolio Website (Live)',
          description: 'Visitors can browse 11 curated photography categories, open full-resolution lightbox galleries with keyboard navigation, and submit photoshoot booking requests directly.',
          tips: 'Hosted on Cloudflare Pages for instant global edge delivery.'
        },
        {
          title: '2. Admin Dashboard CMS (Demo Coming Soon)',
          description: 'Built with Laravel 12 so Jef can independently manage albums, toggle Publish/Highlight status, adjust the 21:9 Studio Banner focal point (Rule of Thirds), and restore deleted items from Trash.',
          tips: 'Public demo access for the Admin Dashboard is marked Coming Soon while final workflow details are being discussed with the client.'
        },
        {
          title: '3. Booking Notifications & 1-Click WhatsApp',
          description: 'Every booking submission triggers an HTTPS REST email notification (Resend/Brevo) containing client details and a 1-Click WhatsApp button to start chatting immediately without saving contacts.'
        }
      ],
      faq: [
        {
          question: 'Is the public portfolio website live?',
          answer: 'Yes, the public frontend is live and can be previewed at https://jef-lee.pages.dev/.'
        },
        {
          question: 'Can I try the Admin Dashboard demo?',
          answer: 'Not yet. The Admin Dashboard CMS is built, but its public demo is currently marked Coming Soon while finalizing requirements with the client.'
        }
      ]
    }
  },
  {
    id: 'pos-habiba-store',
    title: 'POS App - Habiba Store',
    subtitle: 'Solusi kasir modern dan manajemen stok real-time untuk toko ritel & UMKM',
    category: 'Bisnis & UMKM',
    badge: 'Point of Sale Mandiri',
    featured: false,
    status: 'Live Demo',
    year: '2024',
    banner: '/images/og/pos-habiba-store.png',
    clientView: {
      targetAudience: 'Toko Kelontong Modern, Toko Fashion, Distributor/Grosir, & UMKM Ritel',
      problem: 'Pemilik toko kesulitan memantau sisa stok barang, antrean kasir lambat, dan terbebani biaya langganan software kasir bulanan yang memotong margin usaha.',
      solution: 'Aplikasi kasir web modern yang responsif dan cepat memproses transaksi pelanggan tanpa perlu membayar biaya sewa software atau potongan komisi transaksi.',
      keyBenefits: [
        'Proses checkout kasir cepat tanpa loading halaman lambat',
        'Peringatan otomatis saat stok barang mulai menipis di gudang',
        'Laporan laba kotor harian dan produk terlaris (best-seller) transparan',
        'Dapat dioperasikan melalui tablet kasir maupun laptop toko'
      ]
    },
    techView: {
      stack: ['Laravel', 'Livewire', 'Tailwind CSS', 'Alpine.js'],
      architecture: 'Single-Page Application (SPA) experience memanfaatkan Laravel Livewire untuk reaktivitas instan tanpa setup API terpisah.',
      technicalHighlights: [
        'Komponen keranjang belanja interaktif berbasis event-driven Livewire',
        'Kueri kalkulasi total & diskon instan secara realtime di sisi server',
        'Desain antarmuka mobile-first yang nyaman untuk kasir layar sentuh'
      ]
    },
    links: {
      demo: 'https://demo.habiba-store.my.id/',
      github: 'https://github.com/yodi-dev/pos-app'
    },
    screenshots: [
      '/images/shop/ss1.png',
      '/images/shop/ss2.png',
      '/images/shop/ss3.png',
      '/images/shop/ss4.png',
      '/images/shop/ss5.png',
      '/images/shop/ss6.png',
      '/images/shop/ss7.png'
    ],
    guide: {
      intro: 'Aplikasi POS berbasis web untuk operasional kasir toko ritel dengan pembaruan stok real-time.',
      steps: [
        {
          title: '1. Kelola Master Produk & Stok Awal',
          description: 'Tambahkan kategori, harga beli, harga jual, dan jumlah stok minimum agar sistem dapat memberikan peringatan saat stok menipis.'
        },
        {
          title: '2. Layani Transaksi di Halaman Kasir',
          description: 'Pilih produk ke keranjang, atur jumlah/diskon, lalu selesaikan pembayaran untuk mencatat transaksi dan memotong stok secara otomatis.'
        },
        {
          title: '3. Pantau Laporan Penjualan Harian',
          description: 'Buka menu laporan untuk melihat omzet harian, laba kotor, dan daftar produk paling laris.'
        }
      ]
    }
  },
  {
    id: 'sipensi-skagata',
    title: 'Sipensi Skagata',
    subtitle: 'Sistem informasi presensi dan piket KBM untuk mahasiswa PK, PPL, dan Guru Tidak Tetap',
    category: 'Pendidikan & Sekolah',
    badge: 'Adopsi Menyeluruh Sekolah',
    featured: false,
    status: 'Implementasi Klien',
    year: '2024',
    banner: '/images/og/sipensi-skagata.png',
    clientView: {
      targetAudience: 'SMK Negeri 3 Yogyakarta, Mahasiswa Praktikan (PK & PPG), dan Guru Tidak Tetap',
      problem: 'Pencatatan presensi manual praktikan dan guru pembimbing KBM sering tercecer, rawan manipulasi jam hadir, dan menyulitkan pihak sekolah saat menyusun laporan kedinasan bulanan.',
      solution: 'Sistem presensi digital berbasis geofencing GPS real-time dan dokumentasi piket KBM otomatis. Awalnya diuji coba di Jurusan Informatika, pihak sekolah kemudian memperluas penggunaannya ke seluruh jurusan di SMKN 3 Yogyakarta.',
      keyBenefits: [
        'Penegakan radius presensi GPS Geofencing (Formula Haversine) di area sekolah',
        'Dokumentasi piket KBM otomatis dengan kompresi gambar sisi klien & watermark kedinasan',
        'Laporan bulanan siap cetak berkop resmi dinas SMKN 3 Yogyakarta dan ekspor Excel',
        'Adopsi organik sukses dari satu jurusan meluas ke seluruh jurusan sekolah'
      ]
    },
    techView: {
      stack: ['CodeIgniter 4', 'PHP 8.2', 'MySQL', 'Leaflet.js', 'HTML5 Canvas'],
      architecture: 'Solo Developer. Modular MVC Architecture dengan Geofencing Engine, Dynamic School Schedule Sync, dan 44 Automated Integration Tests (100% Pass).',
      technicalHighlights: [
        '44 automated tests mencakup proteksi peran, sanitasi XSS/SQL Injection, dan toleransi darurat',
        'Peta Leaflet.js interaktif untuk kalibrasi radius geofence (10m - 1000m) admin',
        'Kompresi kamera sisi klien via HTML5 Canvas menghemat kuota dan memori server'
      ]
    },
    links: {
      github: 'https://github.com/yodi-dev/sipensi-skagata'
    },
    screenshots: [
      '/images/perpus/banner.png',
      '/images/perpus/ss1.webp',
      '/images/perpus/ss2.png'
    ],
    guide: {
      intro: 'Sistem presensi internal sekolah berbasis lokasi GPS untuk memastikan kehadiran praktikan dan guru piket tercatat akurat.',
      steps: [
        {
          title: '1. Kalibrasi Radius Sekolah oleh Admin',
          description: 'Admin menentukan titik koordinat sekolah dan radius toleransi (10m–1000m) menggunakan peta interaktif Leaflet.js.'
        },
        {
          title: '2. Presensi & Foto Piket KBM',
          description: 'Pengguna melakukan check-in di dalam radius yang diizinkan dan mengunggah foto dokumentasi yang otomatis dikompresi serta diberi watermark kedinasan.'
        },
        {
          title: '3. Ekspor Laporan Bulanan',
          description: 'Koordinator dapat mengunduh rekap kehadiran bulanan siap cetak dengan kop resmi sekolah maupun format Excel.'
        }
      ]
    }
  },
  {
    id: 'sibenka-skagata',
    title: 'Sibenka Skagata',
    subtitle: 'Pencatatan inventaris digital dan sirkulasi peminjaman alat bengkel kejuruan SMK',
    category: 'Pendidikan & Sekolah',
    badge: 'Lead Developer',
    featured: false,
    status: 'Implementasi Klien',
    year: '2024',
    banner: '/images/og/sibenka-skagata.png',
    clientView: {
      targetAudience: 'SMK Negeri 3 Yogyakarta (Seluruh Bengkel & Laboratorium Kejuruan)',
      problem: 'Peralatan praktik kejuruan sering tertukar atau hilang, sirkulasi peminjaman alat antar-bengkel tidak terdokumentasi rapi, dan pelaporan kondisi alat rusak memakan waktu lama.',
      solution: 'Sistem inventarisasi aset digital dan manajemen sirkulasi alat praktik bertingkat dengan alur persetujuan toolman dan rekap kartu stok otomatis.',
      keyBenefits: [
        'Pelacakan lokasi dan status ketersediaan alat di setiap bengkel secara akurat',
        'Alur peminjaman & pengembalian tertib dengan bukti tanda terima sistem',
        'Laporan mutasi alat, inventaris rusak, dan kartu barang siap ekspor berkala',
        'Meminimalisir kerugian anggaran sekolah akibat alat praktik yang hilang'
      ]
    },
    techView: {
      stack: ['Laravel', 'MySQL', 'Tailwind CSS', 'Blade'],
      architecture: 'Lead Developer & Client Liaison. Perancangan skema database inventaris multi-bengkel, alur sirkulasi alat bertingkat, dan pengujian keandalan bersama guru kejuruan.',
      technicalHighlights: [
        'Relasi database kompleks untuk tracking mutasi aset antar-bengkel kejuruan',
        'Validasi sirkulasi ketat guna mencegah bentrok data antar-laboratorium',
        'Hak akses multi-peran: Superadmin, Toolman/Kepala Bengkel, dan Siswa Peminjam'
      ]
    },
    links: {
      github: 'https://github.com/yodi-dev/sibenka-skagata'
    },
    screenshots: [
      '/images/sibenka/pinjam.jpg',
      '/images/sibenka/kembali.jpg'
    ],
    guide: {
      intro: 'Alur digitalisasi peminjaman dan pengembalian alat praktik antar-bengkel kejuruan.',
      steps: [
        {
          title: '1. Pendataan Aset per Bengkel',
          description: 'Toolman atau kepala bengkel mendaftarkan daftar peralatan, kondisi awal, dan jumlah stok pada masing-masing laboratorium.'
        },
        {
          title: '2. Pengajuan & Persetujuan Peminjaman',
          description: 'Siswa atau guru mengajukan peminjaman alat, kemudian toolman menyetujui serah terima secara tercatat di sistem.'
        },
        {
          title: '3. Verifikasi Pengembalian & Kondisi Alat',
          description: 'Saat alat dikembalikan, toolman memeriksa kondisi fisik alat dan sistem memperbarui kartu stok serta riwayat kerusakan secara otomatis.'
        }
      ]
    }
  },
  {
    id: 'sim-klinik',
    title: 'SIM Pelayanan Faskes & Klinik Pratama',
    subtitle: 'Sistem manajemen terintegrasi untuk klinik pratama & fasilitas kesehatan daerah',
    category: 'Layanan & Institusi Daerah',
    badge: 'Kesehatan Daerah',
    featured: false,
    status: 'Implementasi Klien',
    year: '2023',
    banner: '/images/og/sim-klinik.png',
    clientView: {
      targetAudience: 'Klinik Pratama, Puskesmas Pembantu, Praktek Bersama Nakes',
      problem: 'Alur antrean berdesakan, berkas rekam medis kertas rawan terselip, dan penghitungan stok obat apotek serta rekap kas harian belum sinkron.',
      solution: 'Sistem informasi manajemen klinik terpadu dari loket pendaftaran, ruang periksa dokter (rekam medis), apotek/farmasi, hingga kasir pembayaran.',
      keyBenefits: [
        'Alur pendaftaran pasien tertib dan riwayat kunjungan tersimpan rapi',
        'Rekam medis digital cepat diakses oleh dokter yang bertugas',
        'Integrasi stok obat otomatis berkurang saat resep ditebus di apotek',
        'Rekapitulasi pendapatan harian klinik yang akurat dan transparan'
      ]
    },
    techView: {
      stack: ['Laravel', 'MySQL', 'Bootstrap', 'Blade'],
      architecture: 'Modular Multi-Unit Flow: Pendaftaran -> Poliklinik/Dokter -> Apotek -> Kasir/Keuangan.',
      technicalHighlights: [
        'Workflow transaksi berantai dengan perlindungan integritas data (Database Transactions)',
        'Pencatatan batch expired date obat dan kartu stok otomatis',
        'Pengaturan hak akses ketat sesuai profesi (Resepsionis, Dokter, Apoteker, Kasir)'
      ]
    },
    links: {
      github: 'https://github.com/yodi-dev/sipdkam-now'
    },
    screenshots: [
      '/images/kam/ss1.webp',
      '/images/kam/ss2.webp',
      '/images/kam/ss3.webp',
      '/images/kam/ss4.webp',
      '/images/kam/ss5.webp',
      '/images/kam/ss6.webp',
      '/images/kam/ss7.webp',
      '/images/kam/ss8.webp'
    ],
    guide: {
      intro: 'Sistem informasi klinik pratama dengan pemisahan peran untuk loket, dokter, apotek, dan kasir.',
      steps: [
        {
          title: '1. Pendaftaran Pasien di Loket',
          description: 'Resepsionis mencatat data pasien baru/lama dan mengarahkan ke antrean poliklinik tujuan.'
        },
        {
          title: '2. Pemeriksaan & Resep Dokter',
          description: 'Dokter melihat riwayat rekam medis pasien, mencatat diagnosis/tindakan, dan mengirimkan resep digital ke bagian apotek.'
        },
        {
          title: '3. Penyerahan Obat & Pembayaran Kasir',
          description: 'Apoteker menyiapkan obat sesuai batch stok yang otomatis terpotong, lalu kasir menyelesaikan tagihan pasien.'
        }
      ]
    }
  }
]

export const featuredProjects = projects.filter(
  (project) => project.featured && Boolean(project.links.demo)
)

export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id)
}
