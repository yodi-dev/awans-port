<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import FadeIn from '~/components/common/FadeIn.vue'
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Download,
  ExternalLink,
  EyeOff,
  FileText,
  FolderTree,
  HandCoins,
  HelpCircle,
  History,
  LayoutDashboard,
  Maximize2,
  PlusCircle,
  Receipt,
  Repeat,
  Scale,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Wallet,
  X
} from '@lucide/vue'

const faqs = [
  {
    question: 'Apakah Cataty berbayar atau ada iklannya?',
    answer:
      'Tidak. Cataty 100% gratis, tanpa iklan, dan tanpa biaya langganan.'
  },
  {
    question: 'Di mana data keuangan saya disimpan?',
    answer:
      'Di browser perangkat kamu sendiri (IndexedDB). Jika kamu menghubungkan Google Drive, salinan cadangannya hanya disimpan di Google Drive pribadi kamu.'
  },
  {
    question: 'Apakah pengembang bisa melihat isi catatan keuangan atau file Google Drive saya?',
    answer:
      'Tidak. Cataty tidak punya server backend untuk membaca data pengguna, dan integrasi Google Drive memakai izin terbatas drive.file sehingga hanya bisa menyentuh file cataty-backup.json yang dibuat oleh Cataty sendiri.'
  },
  {
    question: 'Bagaimana jika saya ganti HP atau membersihkan data browser?',
    answer:
      'Sebelum reset atau ganti HP, pastikan sudah menekan Sinkronkan Sekarang di menu Pencadangan Google Drive atau mengunduh file cadangan JSON. Di perangkat baru, cukup buka Cataty dan pulihkan dari Google Drive atau file JSON tersebut.'
  },
  {
    question: 'Kenapa saldo akun saya tidak bisa diedit langsung?',
    answer:
      'Cataty memakai prinsip ledger-first supaya setiap perubahan saldo punya jejak yang jelas. Gunakan fitur Cocokkan Saldo (Reconcile) di menu Kelola Akun untuk menyesuaikan saldo aktual.'
  }
]

const valueProps = [
  {
    icon: Smartphone,
    title: '100% Offline-First & Bisa Di-install (PWA)',
    description:
      'Langsung jalan di browser HP/desktop dan bisa dipasang ke Home Screen layaknya aplikasi native (Android & iOS Safari), tetap bisa dipakai mencatat meski tanpa koneksi internet.'
  },
  {
    icon: ShieldCheck,
    title: 'Privasi Penuh (Data Milik Sendiri)',
    description:
      'Seluruh catatan tersimpan di perangkat sendiri (IndexedDB). Tidak ada akun wajib, tidak ada pelacakan, dan cadangan cloud opsional langsung tersimpan ke Google Drive pribadi pengguna (cataty-backup.json dengan scope terbatas drive.file).'
  },
  {
    icon: Scale,
    title: 'Ledger-First & Akurat',
    description:
      'Saldo akun tidak diedit sembarangan, melainkan dihitung otomatis dari saldo awal + pemasukan − pengeluaran + transfer ± penyesuaian (reconcile) + mutasi utang/piutang.'
  },
  {
    icon: EyeOff,
    title: 'Pisahkan Uang Siap Pakai vs Tabungan',
    description:
      'Beranda memisahkan Available Balance (uang siap pakai harian), Total Aset (seluruh akun aktif termasuk tabungan/dana darurat/investasi), dan Net Worth (aset + piutang − utang). Nominal Total Aset & Net Worth bisa disembunyikan dengan 1 klik ikon mata.'
  },
  {
    icon: Receipt,
    title: 'Multi-Item dalam Satu Struk',
    description:
      'Belanja di satu toko atau merchant untuk beberapa kebutuhan berbeda? Catat dalam 1 transaksi dengan beberapa item dan kategori yang berbeda tanpa perlu input berkali-kali.'
  }
]

const masterModules = [
  {
    icon: Wallet,
    title: '1. Kelola Akun',
    points: [
      'Mendukung jenis akun Tunai, Bank, E-Wallet, Tabungan, Investasi, dan Lainnya.',
      'Pengaturan per akun untuk ikut atau tidak ke dalam hitungan Available Balance.',
      'Ringkasan Total Available vs Total Non-Available.',
      'Cocokkan Saldo (Reconcile): menyamakan saldo aplikasi dengan saldo asli di rekening/dompet lewat transaksi penyesuaian otomatis yang tetap tercatat rapi di riwayat.'
    ]
  },
  {
    icon: FolderTree,
    title: '2. Kelola Kategori & Subkategori',
    points: [
      'Kategori bawaan Bahasa Indonesia lengkap untuk Pemasukan dan Pengeluaran.',
      'Mendukung pembuatan kategori kustom dan subkategori (1 tingkat di bawah induk).',
      'Arsip otomatis untuk kategori yang sudah pernah dipakai transaksi.'
    ]
  },
  {
    icon: Store,
    title: '3. Daftar Merchant',
    points: [
      'Kelola daftar toko, warung, atau pihak transaksi agar pencatatan dan pencarian riwayat makin rapi.',
      'Tambah merchant baru langsung dari form transaksi tanpa berpindah halaman.'
    ]
  },
  {
    icon: HandCoins,
    title: '4. Utang & Pinjaman',
    points: [
      'Terdiri dari 2 tab: Utang Saya dan Orang Berutang (Piutang/Talangan).',
      'Mendukung pencatatan pembayaran cicilan berkala/parsial hingga lunas.',
      'Pembayaran utang memisahkan pokok utang vs bunga/biaya admin (bunga otomatis tercatat sebagai pengeluaran Biaya Keuangan).'
    ]
  },
  {
    icon: Repeat,
    title: '5. Transaksi Berulang',
    points: [
      'Jadwalkan transaksi rutin (Harian, Mingguan, Bulanan, Tahunan) untuk Pengeluaran, Pemasukan, maupun Transfer.',
      'Konfirmasi 1-tap saat jatuh tempo memajukan jadwal berikutnya otomatis.',
      'Proteksi Saldo Kurang: Pengeluaran dan Transfer berulang diblokir jika saldo akun sumber tidak mencukupi (mencegah saldo minus tak sengaja).'
    ]
  },
  {
    icon: Cloud,
    title: '6. Pencadangan & Ekspor Data',
    points: [
      'Google Drive Sync (Sinkronkan Sekarang) ke Google Drive pribadi (cataty-backup.json, scope terbatas drive.file) dengan Smart Auto-Backup saat online.',
      'Proteksi konflik agar perangkat baru tidak menimpa cadangan Drive secara tidak sengaja, serta Riwayat Versi Google Drive untuk pemulihan darurat.',
      'Ekspor/Impor Manual: unduh & pulihkan snapshot lengkap JSON (seluruh 12 tabel data) dan ekspor CSV transaksi.'
    ]
  }
]

const guideSteps = [
  {
    number: '01',
    title: 'Buka & Pasang di HP (Opsional)',
    description:
      'Buka https://cataty.awanbeo.my.id langsung dari browser HP atau desktop. Kamu juga bisa memasangnya ke layar utama agar terasa seperti aplikasi native dan tetap berjalan tanpa koneksi internet.',
    installGuide: true,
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
    number: '02',
    title: 'Atur Akun & Saldo Awal',
    description:
      'Masuk ke Lainnya → Kelola Akun. Edit atau tambah rekening/dompet/e-wallet kamu, lalu tentukan mana yang masuk Available Balance (uang siap pakai) dan mana yang dipisah (misalnya Tabungan/Dana Darurat). Gunakan tombol Timbangan (Cocokkan Saldo) jika ingin menyamakan saldo awal dengan kondisi rekening sekarang.',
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
    number: '03',
    title: 'Catat Transaksi Harian',
    description:
      'Tekan tombol + di tengah bawah (atau pintasan di Beranda). Pilih Pengeluaran, Pemasukan, atau Transfer. Jika satu struk berisi beberapa jenis barang, aktifkan mode Multi-Item.',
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
    number: '04',
    title: 'Jadwalkan Tagihan Rutin & Pantau Laporan',
    description:
      'Tambahkan rutinitas harian/mingguan/bulanan (seperti kopi harian, Wi-Fi, kos, atau gaji) di Lainnya → Transaksi Berulang, dan pantau arus kas serta anggaran bulanan di tab Laporan.',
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
    number: '05',
    title: 'Aktifkan Cadangan Google Drive',
    description:
      'Buka Lainnya → Pencadangan & Ekspor Data (atau ketuk indikator status di kanan atas), lalu hubungkan akun Google kamu. Data cadangan tersimpan aman di Google Drive kamu sendiri (cataty-backup.json).',
    images: [
      {
        src: '/images/cataty/ss-backup.webp',
        shortLabel: 'Pencadangan',
        alt: 'Menu Pencadangan & Ekspor Data Cataty menampilkan Google Drive Backup serta Ekspor JSON, Impor JSON, dan Ekspor CSV',
        caption: 'Pencadangan: Google Drive Backup & Ekspor/Impor JSON/CSV'
      }
    ]
  }
]

const activeStepIndex = ref(0)
const activeSubImageIndex = ref(0)

const activeStep = computed(() => guideSteps[activeStepIndex.value])
const activeStageImage = computed(
  () => activeStep.value.images[activeSubImageIndex.value] ?? activeStep.value.images[0]
)

const selectStep = (index: number) => {
  activeStepIndex.value = index
  activeSubImageIndex.value = 0
}

const prevStep = () => {
  if (activeStepIndex.value > 0) {
    selectStep(activeStepIndex.value - 1)
  }
}

const nextStep = () => {
  if (activeStepIndex.value < guideSteps.length - 1) {
    selectStep(activeStepIndex.value + 1)
  }
}

const allGuideImages = guideSteps.flatMap((step) =>
  step.images.map((img) => ({
    ...img,
    stepTitle: `Langkah ${step.number} · ${step.title}`,
    stepDescription: step.description
  }))
)

const lightboxRef = ref<HTMLDialogElement | null>(null)
const activeLightboxIndex = ref<number | null>(null)
const activeLightbox = computed(() =>
  activeLightboxIndex.value !== null ? allGuideImages[activeLightboxIndex.value] ?? null : null
)

const openLightboxAtIndex = (index: number) => {
  if (index < 0 || index >= allGuideImages.length) return
  activeLightboxIndex.value = index
  lightboxRef.value?.showModal()
}

const openLightboxBySrc = (src: string) => {
  const index = allGuideImages.findIndex((item) => item.src === src)
  if (index === -1) return
  openLightboxAtIndex(index)
}

const prevLightbox = () => {
  if (activeLightboxIndex.value === null) return
  activeLightboxIndex.value =
    (activeLightboxIndex.value - 1 + allGuideImages.length) % allGuideImages.length
}

const nextLightbox = () => {
  if (activeLightboxIndex.value === null) return
  activeLightboxIndex.value = (activeLightboxIndex.value + 1) % allGuideImages.length
}

const closeLightbox = () => {
  lightboxRef.value?.close()
}

const handleDialogClose = () => {
  activeLightboxIndex.value = null
}

const handleLightboxKeydown = (event: KeyboardEvent) => {
  if (!lightboxRef.value?.open) return
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    prevLightbox()
  } else if (event.key === 'ArrowRight') {
    event.preventDefault()
    nextLightbox()
  }
}

let cleanupLightDismiss: (() => void) | null = null

onMounted(() => {
  window.addEventListener('keydown', handleLightboxKeydown)

  const dialog = lightboxRef.value
  if (dialog && !('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect()
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
    }
    let pressedOutside = false
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e)
    }
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close()
      pressedOutside = false
    }
    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)
    cleanupLightDismiss = () => {
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleLightboxKeydown)
  cleanupLightDismiss?.()
})

useSeoMeta({
  title: 'Cataty — Catatan Keuangan Pribadi (Offline-First PWA) | Awanbeo',
  description:
    'Catat keuangan harian lebih rapi, cepat di HP, tanpa server, dan tetap tersinkron ke Google Drive pribadi. 100% gratis, bebas iklan, & offline-first PWA oleh Awanbeo.',
  ogTitle: 'Cataty — Catatan Keuangan Pribadi (Offline-First PWA) | Awanbeo',
  ogDescription:
    'Catatan keuangan pribadi offline-first dengan ledger akurat, pemisahan Available Balance vs Total Aset & Net Worth, transaksi multi-item, & backup Google Drive pribadi.',
  ogType: 'website',
  ogLocale: 'id_ID',
  ogUrl: 'https://awanbeo.my.id/cataty',
  ogImage: 'https://awanbeo.my.id/images/og/cataty.png',
  ogImageWidth: '1200',
  ogImageHeight: '630',
  ogImageAlt: 'Cataty — Catatan Keuangan Pribadi Offline-First PWA oleh Awanbeo',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Cataty — Catatan Keuangan Pribadi (Offline-First PWA) | Awanbeo',
  twitterDescription:
    'Catat keuangan harian lebih rapi, cepat di HP, tanpa server, dan tetap tersinkron ke Google Drive pribadi.',
  twitterImage: 'https://awanbeo.my.id/images/og/cataty.png'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://awanbeo.my.id/cataty' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'SoftwareApplication',
            'name': 'Cataty — Catatan Keuangan Pribadi',
            'applicationCategory': 'FinanceApplication',
            'operatingSystem': 'Web, Android, iOS',
            'url': 'https://cataty.awanbeo.my.id',
            'description':
              'Catatan keuangan pribadi offline-first PWA dengan ledger akurat, pemisahan Available Balance vs Total Aset & Net Worth, dan backup Google Drive pribadi.',
            'inLanguage': 'id-ID',
            'offers': {
              '@type': 'Offer',
              'price': '0',
              'priceCurrency': 'IDR'
            },
            'author': {
              '@type': 'Organization',
              'name': 'Awanbeo',
              'url': 'https://awanbeo.my.id'
            }
          },
          {
            '@type': 'FAQPage',
            'mainEntity': faqs.map((item) => ({
              '@type': 'Question',
              'name': item.question,
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': item.answer
              }
            }))
          }
        ]
      })
    }
  ]
})
</script>

<template>
  <div class="py-16 md:py-24 bg-canvas-light dark:bg-canvas-dark min-h-screen transition-colors duration-300">
    <div class="max-w-6xl mx-auto px-6 space-y-16">

      <!-- Top Navigation Bar -->
      <div class="flex flex-wrap items-center justify-between gap-4 text-xs font-mono border-b border-hairline-light dark:border-hairline-dark pb-6">
        <div class="flex flex-wrap items-center gap-3">
          <NuxtLink
            to="/projects"
            class="inline-flex items-center gap-1.5 text-navy-600 dark:text-navy-400 hover:text-navy-950 dark:hover:text-white transition-colors"
          >
            <ArrowLeft class="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Semua Proyek</span>
          </NuxtLink>
          <span class="text-navy-400">/</span>
          <NuxtLink
            to="/projects/cataty"
            class="text-navy-600 dark:text-navy-400 hover:text-navy-950 dark:hover:text-white transition-colors"
          >
            Ringkasan Proyek
          </NuxtLink>
          <span class="text-navy-400">/</span>
          <span class="text-sky-700 dark:text-sky-300 font-semibold">Perkenalan &amp; Panduan</span>
        </div>

        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-800 dark:text-sky-300">
          <Sparkles class="w-3.5 h-3.5 stroke-[1.5]" />
          <span>100% Gratis · Tanpa Iklan · Tanpa Server</span>
        </div>
      </div>

      <!-- Hero Section -->
      <FadeIn>
        <header class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div class="lg:col-span-6 space-y-6">
            <span class="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-caps text-sky-700 dark:text-sky-300 font-semibold">
              <span class="w-2 h-2 rounded-full bg-sky-500"></span>
              <span>[ Produk Digital Awanbeo · PWA Offline-First ]</span>
            </span>

            <div class="space-y-4">
              <h1 class="text-3xl sm:text-5xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial leading-[1.12]">
                Cataty — <span class="text-sky-600 dark:text-sky-400">Catatan Keuangan Pribadi</span>
              </h1>
              <p class="text-base sm:text-lg text-navy-700/85 dark:text-navy-200/85 leading-relaxed">
                Catat keuangan harian lebih rapi, cepat di HP, tanpa server, dan tetap tersinkron ke Google Drive pribadi.
              </p>
            </div>

            <!-- 4 Highlight Pills -->
            <div class="flex flex-wrap gap-2 text-[11px] font-mono">
              <span class="px-3 py-1.5 rounded-lg border border-sky-500/25 bg-sky-500/10 text-sky-900 dark:text-sky-200 font-medium">
                100% Gratis &amp; Bebas Iklan
              </span>
              <span class="px-3 py-1.5 rounded-lg border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-800 dark:text-navy-200">
                Offline-First (IndexedDB)
              </span>
              <span class="px-3 py-1.5 rounded-lg border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-800 dark:text-navy-200">
                Tanpa Server Backend
              </span>
              <span class="px-3 py-1.5 rounded-lg border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-800 dark:text-navy-200">
                Backup Google Drive Pribadi
              </span>
            </div>

            <!-- Primary & Secondary CTA -->
            <div class="pt-2 flex flex-wrap items-center gap-3 text-xs font-mono">
              <a
                href="https://cataty.awanbeo.my.id"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-navy-950 font-semibold transition-all shadow-sm"
              >
                <span>Buka Aplikasi Cataty</span>
                <ExternalLink class="w-3.5 h-3.5 stroke-[1.75]" />
              </a>

              <a
                href="#panduan"
                class="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-900 dark:text-navy-100 hover:border-sky-500/50 dark:hover:border-sky-400/50 transition-all font-medium"
              >
                <BookOpen class="w-3.5 h-3.5 stroke-[1.5]" />
                <span>Lihat Panduan</span>
              </a>

              <a
                href="https://cataty.pages.dev"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 px-3 py-2 text-navy-500 dark:text-navy-400 hover:text-sky-700 dark:hover:text-sky-300 transition-colors"
              >
                <span class="underline underline-offset-4">Mirror: cataty.pages.dev</span>
                <ArrowUpRight class="w-3 h-3 stroke-[1.5]" />
              </a>
            </div>
          </div>

          <!-- Visual Banner Showcase -->
          <div class="lg:col-span-6">
            <div class="rounded-2xl border border-sky-200/80 dark:border-sky-900/60 bg-surface-light dark:bg-surface-dark overflow-hidden shadow-lg">
              <div class="px-4 py-2.5 border-b border-hairline-light dark:border-hairline-dark flex items-center justify-between text-[11px] font-mono text-navy-500 dark:text-navy-400">
                <span>cataty.awanbeo.my.id</span>
                <span class="text-sky-700 dark:text-sky-300 font-semibold">Offline-First PWA</span>
              </div>
              <div class="aspect-[16/9] bg-sky-50 dark:bg-navy-950">
                <img
                  src="/images/cataty/banner.webp"
                  alt="Pratinjau antarmuka Cataty: Available Balance, Total Aset & Net Worth, Arus Kas Hari Ini, Utang & Piutang, Transaksi Berulang, dan Backup Google Drive"
                  width="1200"
                  height="675"
                  fetchpriority="high"
                  class="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </header>
      </FadeIn>

      <!-- Quick Jump Navigation Strip -->
      <nav
        aria-label="Navigasi bagian Cataty"
        class="p-4 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark flex flex-wrap items-center gap-2 text-xs font-mono"
      >
        <span class="text-navy-500 dark:text-navy-400 font-bold uppercase mr-2">Lompat ke:</span>
        <a href="#nilai-utama" class="px-3 py-1.5 rounded-lg bg-canvas-light dark:bg-canvas-dark text-navy-800 dark:text-navy-200 hover:text-sky-700 dark:hover:text-sky-300 transition-colors">
          01. Nilai Utama
        </a>
        <a href="#fitur" class="px-3 py-1.5 rounded-lg bg-canvas-light dark:bg-canvas-dark text-navy-800 dark:text-navy-200 hover:text-sky-700 dark:hover:text-sky-300 transition-colors">
          02. Fitur Lengkap
        </a>
        <a href="#panduan" class="px-3 py-1.5 rounded-lg bg-canvas-light dark:bg-canvas-dark text-navy-800 dark:text-navy-200 hover:text-sky-700 dark:hover:text-sky-300 transition-colors">
          03. Panduan 3 Menit
        </a>
        <a href="#faq" class="px-3 py-1.5 rounded-lg bg-canvas-light dark:bg-canvas-dark text-navy-800 dark:text-navy-200 hover:text-sky-700 dark:hover:text-sky-300 transition-colors">
          04. FAQ
        </a>
        <a href="#legal" class="px-3 py-1.5 rounded-lg bg-canvas-light dark:bg-canvas-dark text-navy-800 dark:text-navy-200 hover:text-sky-700 dark:hover:text-sky-300 transition-colors">
          05. Privasi &amp; Legal
        </a>
      </nav>

      <!-- Section 01: Nilai Jual Utama -->
      <section id="nilai-utama" class="space-y-8 pt-4">
        <div class="space-y-2 border-b border-hairline-light dark:border-hairline-dark pb-6">
          <span class="font-mono text-xs uppercase tracking-caps text-sky-700 dark:text-sky-300 font-semibold block">
            [ 01 — Kenapa Pakai Cataty? ]
          </span>
          <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
            Lima Nilai Utama yang Dirancang untuk Catatan Harian
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <article
            v-for="(item, idx) in valueProps"
            :key="item.title"
            :class="[
              'p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3 shadow-sm',
              idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
            ]"
          >
            <div class="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <component :is="item.icon" class="w-5 h-5 stroke-[1.75]" />
            </div>
            <h3 class="text-base font-bold text-navy-900 dark:text-navy-50">
              {{ item.title }}
            </h3>
            <p class="text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
              {{ item.description }}
            </p>
          </article>
        </div>
      </section>

      <!-- Section 02: Daftar Fitur Lengkap -->
      <section id="fitur" class="space-y-10 pt-8 border-t border-hairline-light dark:border-hairline-dark">
        <div class="space-y-2">
          <span class="font-mono text-xs uppercase tracking-caps text-sky-700 dark:text-sky-300 font-semibold block">
            [ 02 — Fitur Lengkap Sesuai Aplikasi ]
          </span>
          <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
            Semua Modul Pencatatan, Laporan, dan Kontrol Data
          </h2>
        </div>

        <!-- A - D Core Modules -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- A. Beranda -->
          <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-4">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                <LayoutDashboard class="w-4 h-4 stroke-[1.75]" />
              </div>
              <h3 class="text-lg font-bold text-navy-900 dark:text-navy-50">
                A. Beranda (Dashboard)
              </h3>
            </div>
            <ul class="space-y-2.5 text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-1" />
                <span><strong>Hero Card Saldo:</strong> menampilkan <strong>Available Balance</strong> sebagai fokus utama, serta <strong>Total Aset</strong> dan <strong>Net Worth</strong> yang dapat disembunyikan/ditampilkan (<code class="font-mono text-xs">Rp ••••••</code>) lewat tombol ikon mata (tersimpan di <code class="font-mono text-xs">localStorage</code>).</span>
              </li>
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-1" />
                <span><strong>Arus Kas Hari Ini:</strong> ringkasan <strong>Pemasukan Hari Ini</strong> dan <strong>Pengeluaran Hari Ini</strong> secara <em>real-time</em>.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-1" />
                <span><strong>Aksi Cepat (Quick Actions):</strong> tombol pintas <strong>Pengeluaran</strong>, <strong>Pemasukan</strong>, dan <strong>Transfer</strong>, plus tombol tengah <strong>+</strong> di navigasi bawah.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-1" />
                <span><strong>Pengingat Transaksi Berulang:</strong> muncul otomatis saat jadwal jatuh tempo lengkap dengan tombol <strong>Catat</strong> 1-tap dan peringatan jika saldo akun sumber kurang.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-1" />
                <span><strong>Transaksi Terbaru:</strong> daftar 6 transaksi terakhir dengan pintasan <strong>Lihat Semua</strong> ke tab Riwayat.</span>
              </li>
            </ul>
          </div>

          <!-- B. Pencatatan Transaksi -->
          <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-4">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                <PlusCircle class="w-4 h-4 stroke-[1.75]" />
              </div>
              <h3 class="text-lg font-bold text-navy-900 dark:text-navy-50">
                B. Pencatatan Transaksi (+ Catat)
              </h3>
            </div>
            <ul class="space-y-2.5 text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-1" />
                <span>Mendukung 3 jenis transaksi: <strong>Pengeluaran</strong>, <strong>Pemasukan</strong>, dan <strong>Transfer Antar Akun</strong>.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-1" />
                <span><strong>Auto-Fill Pintar:</strong> saat mengetik judul transaksi, Cataty menyarankan template dari histori sebelumnya (mengisi otomatis akun, merchant, kategori, hingga rincian item).</span>
              </li>
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-1" />
                <span><strong>Mode Single-Item &amp; Multi-Item:</strong> pecah satu transaksi/struk menjadi beberapa baris rincian dengan kategori dan nominal masing-masing.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-1" />
                <span><strong>Tambah Merchant Cepat:</strong> langsung tambahkan toko atau warung baru tanpa keluar dari form transaksi.</span>
              </li>
            </ul>
          </div>

          <!-- C. Riwayat Transaksi -->
          <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-4">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                <History class="w-4 h-4 stroke-[1.75]" />
              </div>
              <h3 class="text-lg font-bold text-navy-900 dark:text-navy-50">
                C. Riwayat Transaksi
              </h3>
            </div>
            <ul class="space-y-2.5 text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-1" />
                <span>Pencarian transaksi berdasarkan judul, catatan, item, kategori, atau merchant.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-1" />
                <span>Panel filter lengkap: <strong>Jenis transaksi</strong>, <strong>Rentang tanggal</strong>, <strong>Akun</strong>, <strong>Kategori</strong>, dan <strong>Merchant</strong>.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-1" />
                <span>Kartu riwayat dapat diperluas (<em>expandable</em>) untuk melihat rincian item multi-item dan catatan, lengkap dengan aksi <strong>Edit</strong> dan <strong>Hapus</strong> (otomatis menghitung ulang saldo).</span>
              </li>
            </ul>
          </div>

          <!-- D. Laporan & Anggaran -->
          <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-4">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                <BarChart3 class="w-4 h-4 stroke-[1.75]" />
              </div>
              <h3 class="text-lg font-bold text-navy-900 dark:text-navy-50">
                D. Laporan &amp; Anggaran
              </h3>
            </div>
            <ul class="space-y-2.5 text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-1" />
                <span><strong>Ringkasan Periode:</strong> pilihan <strong>Bulan Ini</strong>, <strong>Bulan Lalu</strong>, <strong>Tahun Ini</strong>, atau <strong>Rentang Tanggal Kustom</strong>.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-1" />
                <span><strong>Rincian Per Kategori:</strong> breakdown pengeluaran dan pemasukan per kategori beserta persentasenya. Mengetuk salah satu kategori langsung membuka Riwayat yang sudah terfilter.</span>
              </li>
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-1" />
                <span><strong>Grafik Tren 6 Bulan:</strong> visualisasi perbandingan pemasukan vs pengeluaran 6 bulan terakhir (bisa diketuk per bulan).</span>
              </li>
              <li class="flex items-start gap-2.5">
                <CheckCircle2 class="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-1" />
                <span><strong>Anggaran (Budget):</strong> tetapkan batas pengeluaran bulanan per kategori dan pantau progres pemakaiannya.</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- E. Pengaturan & Data Master -->
        <div class="space-y-5 pt-2">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <Settings class="w-4 h-4 stroke-[1.75]" />
            </div>
            <h3 class="text-xl font-bold text-navy-900 dark:text-navy-50">
              E. Pengaturan &amp; Data Master (Tab <code class="font-mono text-base text-sky-700 dark:text-sky-300">Lainnya</code>)
            </h3>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <article
              v-for="mod in masterModules"
              :key="mod.title"
              class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3"
            >
              <div class="flex items-center gap-2.5">
                <component :is="mod.icon" class="w-4 h-4 text-sky-600 dark:text-sky-400 stroke-[1.75] shrink-0" />
                <h4 class="font-bold text-sm text-navy-900 dark:text-navy-50">
                  {{ mod.title }}
                </h4>
              </div>
              <ul class="space-y-2 text-xs text-navy-600 dark:text-navy-400 leading-relaxed">
                <li v-for="point in mod.points" :key="point" class="flex items-start gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 shrink-0"></span>
                  <span>{{ point }}</span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <!-- Section 03: Panduan Penggunaan Singkat ("Mulai dalam 3 Menit" - Interactive Split-Stage Walkthrough) -->
      <section id="panduan" class="space-y-8 pt-8 border-t border-hairline-light dark:border-hairline-dark">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div class="space-y-2">
            <span class="font-mono text-xs uppercase tracking-caps text-sky-700 dark:text-sky-300 font-semibold block">
              [ 03 — Panduan Penggunaan Singkat ]
            </span>
            <div class="flex flex-wrap items-center gap-3">
              <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial text-balance">
                Mulai dalam 3 Menit
              </h2>
              <span class="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-sky-500/10 border border-sky-500/25 text-sky-700 dark:text-sky-300">
                Langkah {{ activeStep.number }} / 0{{ guideSteps.length }}
              </span>
            </div>
          </div>
          <a
            href="https://cataty.awanbeo.my.id"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-navy-950 text-xs font-mono font-semibold transition-colors motion-reduce:transition-none cursor-pointer focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 self-start md:self-auto"
          >
            <span>Langsung Coba Cataty</span>
            <ExternalLink class="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
          </a>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <!-- Kolom Kiri: Interactive Stepper 5 Langkah -->
          <div class="lg:col-span-6 space-y-3">
            <div
              v-for="(step, idx) in guideSteps"
              :key="step.number"
              :class="[
                'rounded-2xl border transition-colors motion-reduce:transition-none',
                activeStepIndex === idx
                  ? 'border-sky-500/50 bg-surface-light dark:bg-surface-dark shadow-sm ring-1 ring-sky-500/15'
                  : 'border-hairline-light dark:border-hairline-dark bg-surface-light/70 dark:bg-surface-dark/60 hover:border-sky-400/40'
              ]"
            >
              <button
                type="button"
                @click="selectStep(idx)"
                :aria-expanded="activeStepIndex === idx"
                class="w-full min-h-14 px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer rounded-2xl focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
              >
                <div class="flex items-center gap-3.5 min-w-0">
                  <span
                    :class="[
                      'w-8 h-8 rounded-xl flex items-center justify-center font-mono font-bold text-xs shrink-0 transition-colors motion-reduce:transition-none',
                      activeStepIndex === idx
                        ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-navy-950'
                        : 'bg-canvas-light dark:bg-canvas-dark text-navy-600 dark:text-navy-400 border border-hairline-light dark:border-hairline-dark'
                    ]"
                  >
                    {{ step.number }}
                  </span>
                  <span class="font-bold text-sm sm:text-base text-navy-900 dark:text-navy-50 leading-snug">
                    {{ step.title }}
                  </span>
                </div>
                <span
                  v-if="step.images.length > 1"
                  class="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-sky-500/10 text-sky-700 dark:text-sky-300 shrink-0"
                >
                  {{ step.images.length }} layar
                </span>
              </button>

              <!-- Detail Langkah Aktif -->
              <div
                v-if="activeStepIndex === idx"
                class="px-5 pb-5 pt-1 space-y-4 border-t border-hairline-light/70 dark:border-hairline-dark/70"
              >
                <p class="pt-3 text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
                  {{ step.description }}
                </p>

                <!-- Cara Install PWA Android & iOS (Langkah 01) -->
                <div
                  v-if="step.installGuide"
                  class="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  <div class="p-3.5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark space-y-1">
                    <span class="font-mono text-[11px] uppercase tracking-caps text-sky-700 dark:text-sky-300 font-bold block">
                      Chrome Android
                    </span>
                    <p class="text-xs text-navy-700 dark:text-navy-300 leading-relaxed">
                      Buka menu browser (⋮) lalu pilih <strong>Tambahkan ke Layar Utama</strong> / <strong>Install App</strong>.
                    </p>
                  </div>
                  <div class="p-3.5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark space-y-1">
                    <span class="font-mono text-[11px] uppercase tracking-caps text-sky-700 dark:text-sky-300 font-bold block">
                      Safari iPhone / iPad
                    </span>
                    <p class="text-xs text-navy-700 dark:text-navy-300 leading-relaxed">
                      Ketuk tombol <strong>Share</strong>, lalu pilih <strong>Add to Home Screen</strong>.
                    </p>
                  </div>
                </div>

                <!-- Switcher Cepat untuk Langkah Multi-Layar -->
                <div v-if="step.images.length > 1" class="flex flex-wrap gap-2 pt-1">
                  <button
                    v-for="(img, imgIdx) in step.images"
                    :key="img.src"
                    type="button"
                    @click="activeSubImageIndex = imgIdx"
                    :aria-pressed="activeSubImageIndex === imgIdx"
                    :class="[
                      'min-h-10 px-3 py-1.5 rounded-xl text-xs font-mono transition-colors motion-reduce:transition-none border cursor-pointer focus-visible:ring-2 focus-visible:ring-sky-500',
                      activeSubImageIndex === imgIdx
                        ? 'bg-sky-600 text-white border-sky-600 dark:bg-sky-500 dark:text-navy-950 dark:border-sky-500 font-semibold'
                        : 'bg-canvas-light dark:bg-canvas-dark text-navy-700 dark:text-navy-300 border-hairline-light dark:border-hairline-dark hover:border-sky-400'
                    ]"
                  >
                    {{ img.shortLabel }}
                  </button>
                </div>
              </div>
            </div>

            <!-- Baris Navigasi Stepper -->
            <div class="pt-3 flex items-center justify-between gap-3 text-xs font-mono">
              <button
                type="button"
                @click="prevStep"
                :disabled="activeStepIndex === 0"
                class="inline-flex items-center justify-center gap-1.5 min-h-11 px-4 py-2.5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-800 dark:text-navy-200 hover:border-sky-500/50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <ChevronLeft class="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>

              <button
                v-if="activeStepIndex < guideSteps.length - 1"
                type="button"
                @click="nextStep"
                class="inline-flex items-center justify-center gap-1.5 min-h-11 px-4 py-2.5 rounded-xl bg-navy-900 text-white hover:bg-navy-800 dark:bg-navy-100 dark:text-navy-950 dark:hover:bg-white font-semibold cursor-pointer transition-colors motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <span>Langkah Berikutnya</span>
                <ChevronRight class="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </button>

              <a
                v-else
                href="https://cataty.awanbeo.my.id"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-navy-950 font-semibold cursor-pointer transition-colors motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <span>Buka Aplikasi Cataty</span>
                <ExternalLink class="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <!-- Kolom Kanan: Studio Phone Showcase Stage -->
          <div class="lg:col-span-6 lg:sticky lg:top-28">
            <div class="rounded-3xl border border-sky-200/70 dark:border-sky-900/50 bg-gradient-to-b from-sky-50/90 via-sky-50/40 to-surface-light dark:from-sky-950/35 dark:via-navy-950/70 dark:to-surface-dark p-6 sm:p-8 shadow-sm space-y-5">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <span class="font-mono text-xs font-semibold text-sky-800 dark:text-sky-200">
                  Langkah {{ activeStep.number }} · {{ activeStageImage.shortLabel }}
                </span>
                <button
                  type="button"
                  @click="openLightboxBySrc(activeStageImage.src)"
                  class="inline-flex items-center gap-1.5 min-h-10 px-3 py-1.5 rounded-xl border border-sky-500/30 bg-surface-light dark:bg-surface-dark text-sky-700 dark:text-sky-300 hover:border-sky-500 text-xs font-mono font-semibold cursor-pointer transition-colors motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  <Maximize2 class="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                  <span>Perbesar</span>
                </button>
              </div>

              <!-- Sub-Screen Switcher (Langkah 04) -->
              <div
                v-if="activeStep.images.length > 1"
                role="group"
                aria-label="Pilih tampilan layar langkah ini"
                class="flex flex-wrap justify-center gap-2"
              >
                <button
                  v-for="(img, imgIdx) in activeStep.images"
                  :key="img.src"
                  type="button"
                  @click="activeSubImageIndex = imgIdx"
                  :aria-pressed="activeSubImageIndex === imgIdx"
                  :class="[
                    'min-h-10 px-3 py-1.5 rounded-xl text-xs font-mono border cursor-pointer transition-colors motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-sky-500',
                    activeSubImageIndex === imgIdx
                      ? 'bg-sky-600 text-white border-sky-600 dark:bg-sky-500 dark:text-navy-950 dark:border-sky-500 font-semibold'
                      : 'bg-surface-light dark:bg-surface-dark text-navy-700 dark:text-navy-300 border-hairline-light dark:border-hairline-dark hover:border-sky-400'
                  ]"
                >
                  {{ img.shortLabel }}
                </button>
              </div>

              <!-- Bingkai HP Realistis -->
              <div class="flex justify-center py-1">
                <button
                  type="button"
                  @click="openLightboxBySrc(activeStageImage.src)"
                  :aria-label="`Perbesar pratinjau ${activeStageImage.caption}`"
                  class="group relative w-[216px] sm:w-[244px] rounded-[34px] p-2 bg-navy-950 dark:bg-navy-900 ring-1 ring-white/15 shadow-2xl hover:-translate-y-0.5 transition-transform motion-reduce:transition-none cursor-pointer focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-4"
                >
                  <div class="w-16 h-1 rounded-full bg-white/15 mx-auto mb-1.5" aria-hidden="true"></div>
                  <div class="relative overflow-hidden rounded-[26px] bg-white aspect-[390/844]">
                    <img
                      :src="activeStageImage.src"
                      :alt="activeStageImage.alt"
                      width="560"
                      height="1212"
                      class="w-full h-full object-cover"
                    />
                  </div>
                </button>
              </div>

              <p class="text-xs font-mono text-navy-600 dark:text-navy-300 text-center max-w-sm mx-auto leading-relaxed">
                {{ activeStageImage.caption }}
              </p>

              <!-- Indikator Seluruh 7 Layar Panduan -->
              <div class="flex items-center justify-center gap-1.5 pt-1" role="group" aria-label="Lompat cepat ke 7 layar panduan">
                <button
                  v-for="(img, gIdx) in allGuideImages"
                  :key="img.src"
                  type="button"
                  @click="openLightboxAtIndex(gIdx)"
                  :aria-label="`Buka layar ${gIdx + 1}: ${img.shortLabel}`"
                  :class="[
                    'h-2 rounded-full cursor-pointer transition-all motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-sky-500',
                    img.src === activeStageImage.src
                      ? 'w-7 bg-sky-600 dark:bg-sky-400'
                      : 'w-2 bg-navy-300 dark:bg-navy-700 hover:bg-sky-400'
                  ]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Section 04: FAQ Singkat (Modern Web Guidance Accordion) -->
      <section
        id="faq"
        class="cataty-accordion space-y-6 pt-8 border-t border-hairline-light dark:border-hairline-dark"
        aria-labelledby="cataty-faq-heading"
      >
        <div class="space-y-2">
          <span class="font-mono text-xs uppercase tracking-caps text-sky-700 dark:text-sky-300 font-semibold block">
            [ 04 — Pertanyaan Umum ]
          </span>
          <h2 id="cataty-faq-heading" class="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial flex items-center gap-2.5">
            <HelpCircle class="w-6 h-6 text-sky-600 dark:text-sky-400 shrink-0" />
            <span>FAQ Singkat Cataty</span>
          </h2>
        </div>

        <div class="space-y-3">
          <details
            v-for="item in faqs"
            :key="item.question"
            class="cataty-faq-item rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark"
          >
            <summary class="cataty-faq-summary px-5 py-4 text-sm sm:text-base font-semibold text-navy-900 dark:text-navy-100 cursor-pointer select-none">
              <span>{{ item.question }}</span>
            </summary>
            <div class="cataty-faq-body px-5 pb-5 pt-3 border-t border-hairline-light dark:border-hairline-dark text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
              {{ item.answer }}
            </div>
          </details>
        </div>
      </section>

      <!-- Section 05: Privasi, Legal & CTA Penutup -->
      <section id="legal" class="space-y-8 pt-8 border-t border-hairline-light dark:border-hairline-dark">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Model Bisnis & Privasi -->
          <div class="p-6 sm:p-8 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-4">
            <span class="font-mono text-[11px] uppercase tracking-caps text-sky-700 dark:text-sky-300 font-bold block">
              [ Model Bisnis &amp; Privasi ]
            </span>
            <h2 class="text-xl font-bold text-navy-900 dark:text-navy-50">
              100% Gratis, Lokal di Perangkat, &amp; Tanpa Server Pelacakan
            </h2>
            <p class="text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
              Cataty beroperasi tanpa iklan, tanpa langganan, dan tanpa server backend yang mengumpulkan data keuangan pengguna. Cadangan cloud bersifat opsional dan tersimpan langsung ke Google Drive pribadi milikmu (<code class="font-mono text-xs">cataty-backup.json</code> dengan izin terbatas <code class="font-mono text-xs">drive.file</code>).
            </p>
          </div>

          <!-- Tautan Resmi & Legal -->
          <div class="p-6 sm:p-8 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-4">
            <span class="font-mono text-[11px] uppercase tracking-caps text-sky-700 dark:text-sky-300 font-bold block">
              [ Tautan Resmi &amp; Dokumen Legal ]
            </span>
            <h2 class="text-xl font-bold text-navy-900 dark:text-navy-50">
              Akses Aplikasi &amp; Kebijakan Resmi Cataty
            </h2>
            <ul class="space-y-3 text-xs font-mono">
              <li>
                <a
                  href="https://cataty.awanbeo.my.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 text-sky-700 dark:text-sky-300 hover:underline underline-offset-4 font-semibold"
                >
                  <ExternalLink class="w-3.5 h-3.5 stroke-[1.5]" />
                  <span>Aplikasi Utama: https://cataty.awanbeo.my.id</span>
                </a>
              </li>
              <li>
                <a
                  href="https://cataty.pages.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 text-navy-700 dark:text-navy-300 hover:text-sky-700 dark:hover:text-sky-300 hover:underline underline-offset-4"
                >
                  <ExternalLink class="w-3.5 h-3.5 stroke-[1.5]" />
                  <span>Mirror Cloudflare Pages: https://cataty.pages.dev</span>
                </a>
              </li>
              <li>
                <a
                  href="https://cataty.awanbeo.my.id/privacy.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 text-navy-700 dark:text-navy-300 hover:text-sky-700 dark:hover:text-sky-300 hover:underline underline-offset-4"
                >
                  <FileText class="w-3.5 h-3.5 stroke-[1.5]" />
                  <span>Kebijakan Privasi (privacy.html)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://cataty.awanbeo.my.id/terms.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 text-navy-700 dark:text-navy-300 hover:text-sky-700 dark:hover:text-sky-300 hover:underline underline-offset-4"
                >
                  <Download class="w-3.5 h-3.5 stroke-[1.5]" />
                  <span>Syarat &amp; Ketentuan (terms.html)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <!-- Bottom CTA Banner -->
        <div class="p-8 sm:p-10 rounded-3xl border border-sky-500/25 bg-gradient-to-br from-sky-50 via-surface-light to-surface-light dark:from-sky-950/35 dark:via-surface-dark dark:to-surface-dark flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div class="space-y-2 max-w-2xl">
            <span class="font-mono text-xs uppercase tracking-caps text-sky-700 dark:text-sky-300 font-bold block">
              [ Siap Merapikan Keuangan Harian? ]
            </span>
            <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
              Mulai Catat Keuangan di Cataty Sekarang
            </h2>
            <p class="text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
              Tanpa registrasi, langsung berjalan di browser HP dan desktop, serta aman dengan cadangan Google Drive pribadi.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-3 text-xs font-mono shrink-0">
            <a
              href="https://cataty.awanbeo.my.id"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-navy-950 font-semibold transition-all shadow-sm"
            >
              <span>Buka Aplikasi Cataty</span>
              <ExternalLink class="w-4 h-4 stroke-[1.5]" />
            </a>
            <NuxtLink
              to="/projects"
              class="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-800 dark:text-navy-200 hover:border-navy-400 dark:hover:border-navy-600 transition-colors"
            >
              <span>Lihat Proyek Lain</span>
              <ArrowUpRight class="w-4 h-4 stroke-[1.5]" />
            </NuxtLink>
          </div>
        </div>
      </section>

    </div>

    <!-- Studio Split-View Native <dialog> Lightbox Modal -->
    <dialog
      ref="lightboxRef"
      aria-labelledby="cataty-lightbox-title"
      closedby="any"
      @close="handleDialogClose"
      class="cataty-lightbox m-auto w-[min(94vw,52rem)] max-h-[92dvh] overflow-hidden rounded-3xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-900 dark:text-navy-100 p-0 shadow-2xl backdrop:bg-navy-950/90 backdrop:backdrop-blur-md"
    >
      <!-- Panel Gambar Kiri -->
      <div class="relative md:w-[56%] bg-navy-950 flex items-center justify-center p-4 sm:p-6 min-h-0">
        <button
          type="button"
          @click="prevLightbox"
          aria-label="Layar sebelumnya"
          class="absolute left-3 top-1/2 -translate-y-1/2 min-h-11 min-w-11 rounded-full bg-navy-900/85 hover:bg-navy-800 text-white border border-white/15 flex items-center justify-center cursor-pointer transition-colors motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <ChevronLeft class="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
        </button>

        <img
          v-if="activeLightbox"
          :src="activeLightbox.src"
          :alt="activeLightbox.alt"
          class="max-h-[50dvh] md:max-h-[78dvh] max-w-full w-auto h-auto object-contain rounded-2xl shadow-2xl ring-1 ring-white/10"
        />

        <button
          type="button"
          @click="nextLightbox"
          aria-label="Layar berikutnya"
          class="absolute right-3 top-1/2 -translate-y-1/2 min-h-11 min-w-11 rounded-full bg-navy-900/85 hover:bg-navy-800 text-white border border-white/15 flex items-center justify-center cursor-pointer transition-colors motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <ChevronRight class="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
        </button>
      </div>

      <!-- Panel Konteks Kanan -->
      <div class="md:w-[44%] flex flex-col justify-between gap-4 p-5 sm:p-6 border-t md:border-t-0 md:border-l border-hairline-light dark:border-hairline-dark overflow-y-auto">
        <div class="space-y-4">
          <div class="flex items-start justify-between gap-3">
            <div class="space-y-1 min-w-0">
              <span v-if="activeLightbox" class="block text-[11px] font-mono uppercase tracking-caps text-sky-700 dark:text-sky-300 font-semibold">
                {{ activeLightbox.stepTitle }}
              </span>
              <span class="block text-xs font-mono text-navy-500 dark:text-navy-400">
                Layar {{ (activeLightboxIndex ?? 0) + 1 }} dari {{ allGuideImages.length }}
              </span>
            </div>
            <button
              type="button"
              autofocus
              @click="closeLightbox"
              aria-label="Tutup pratinjau"
              class="min-h-11 min-w-11 rounded-xl border border-hairline-light dark:border-hairline-dark text-navy-600 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white hover:border-navy-400 flex items-center justify-center cursor-pointer transition-colors motion-reduce:transition-none shrink-0 focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <X class="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            </button>
          </div>

          <div v-if="activeLightbox" class="space-y-2">
            <h2 id="cataty-lightbox-title" class="text-base sm:text-lg font-bold text-navy-900 dark:text-navy-50 leading-snug">
              {{ activeLightbox.caption }}
            </h2>
            <p class="text-xs sm:text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
              {{ activeLightbox.stepDescription }}
            </p>
          </div>
        </div>

        <!-- Thumbnail Jump Strip & Controls -->
        <div class="space-y-3 pt-3 border-t border-hairline-light dark:border-hairline-dark">
          <div class="grid grid-cols-7 gap-1.5" role="group" aria-label="Pilih layar pratinjau">
            <button
              v-for="(img, idx) in allGuideImages"
              :key="img.src"
              type="button"
              @click="openLightboxAtIndex(idx)"
              :aria-label="`Tampilkan layar ${idx + 1}: ${img.shortLabel}`"
              :class="[
                'aspect-[390/844] rounded-lg overflow-hidden border transition-all motion-reduce:transition-none cursor-pointer focus-visible:ring-2 focus-visible:ring-sky-500',
                activeLightboxIndex === idx
                  ? 'ring-2 ring-sky-500 border-sky-500 opacity-100'
                  : 'border-hairline-light dark:border-hairline-dark opacity-55 hover:opacity-100'
              ]"
            >
              <img :src="img.src" :alt="img.shortLabel" class="w-full h-full object-cover object-top" />
            </button>
          </div>

          <div class="flex items-center justify-between gap-2 text-xs font-mono">
            <button
              type="button"
              @click="prevLightbox"
              class="inline-flex items-center gap-1 min-h-11 px-3 py-2 rounded-xl border border-hairline-light dark:border-hairline-dark text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white hover:border-navy-400 cursor-pointer transition-colors motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <ChevronLeft class="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>
            <span class="hidden sm:inline text-[11px] text-navy-500 dark:text-navy-400">
              ← → · Esc
            </span>
            <button
              type="button"
              @click="nextLightbox"
              class="inline-flex items-center gap-1 min-h-11 px-3 py-2 rounded-xl border border-hairline-light dark:border-hairline-dark text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white hover:border-navy-400 cursor-pointer transition-colors motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <span>Berikutnya</span>
              <ChevronRight class="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  </div>
</template>

<style scoped>
/* Split-view dialog layout only when open (preserves native closed display: none) */
.cataty-lightbox[open] {
  display: flex;
  flex-direction: column;
}

@media (min-width: 768px) {
  .cataty-lightbox[open] {
    flex-direction: row;
  }
}

/* Modern Web Guidance: native <details> accordion with adjacent chevron marker & progressive disclosure animation */
.cataty-faq-summary {
  list-style: none;
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.cataty-faq-summary::-webkit-details-marker {
  display: none;
}

.cataty-faq-summary::before {
  content: '';
  inline-size: 0.55rem;
  block-size: 0.55rem;
  flex-shrink: 0;
  border-inline-end: 2px solid currentColor;
  border-block-end: 2px solid currentColor;
  transform: rotate(-45deg);
  margin-inline-end: 0.15rem;
}

.cataty-faq-item[open] > .cataty-faq-summary::before {
  transform: rotate(45deg);
}

.cataty-faq-item::details-content {
  interpolate-size: allow-keywords;
  overflow: clip;
  contain: layout;
}

.cataty-faq-item:not([open])::details-content {
  block-size: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .cataty-faq-summary::before {
    transition: transform 0.2s ease-out;
  }

  .cataty-faq-item::details-content {
    transition: block-size 0.28s ease-in-out, content-visibility 0.28s allow-discrete;
  }
}
</style>
