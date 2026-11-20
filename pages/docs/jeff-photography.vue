<script setup lang="ts">
import { ref } from 'vue'
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  BookOpen,
  Cpu,
  KeyRound,
  Sliders,
  Image as ImageIcon,
  FileText,
  MessageCircle,
  HardDrive,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Sparkles,
  Layers,
  ShieldCheck,
  Server,
  Zap,
  Clock
} from '@lucide/vue'
import IconGithub from '~/components/icons/IconGithub.vue'

const activeTab = ref<'guide' | 'tech'>('guide')
const activeGuideSection = ref<string>('login')
const copiedIndex = ref<string | null>(null)

const copyToClipboard = async (text: string, id: string) => {
  try {
    await navigator.clipboard.writeText(text)
    copiedIndex.value = id
    setTimeout(() => {
      copiedIndex.value = null
    }, 2000)
  } catch {
    // fallback
  }
}

useSeoMeta({
  title: 'Panduan Dashboard & Studi Kasus: Jeff Lee Photography | Yodi Irawan (Awan)',
  description: 'Dokumentasi resmi pengelolaan website portofolio editorial dan sistem booking fotografer Jeff Lee (Australia), dibangun dengan arsitektur decoupled modern dan biaya operasional Rp 0.',
  ogTitle: 'Panduan Dashboard & Studi Kasus: Jeff Lee Photography | Yodi Irawan (Awan)',
  ogDescription: 'Arsitektur decoupled modern: Nuxt 3, Laravel 12 Headless, Cloudflare R2, dan TiDB Serverless. Dokumentasi interaktif klien dan studi kasus rekayasa cloud Rp 0.',
  ogType: 'article',
  ogUrl: 'https://awanbeo.my.id/docs/jeff-photography',
  ogImage: 'https://awanbeo.my.id/images/jeff/preview1.jpeg',
  twitterCard: 'summary_large_image',
  twitterImage: 'https://awanbeo.my.id/images/jeff/preview1.jpeg'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://awanbeo.my.id/docs/jeff-photography' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        'headline': 'Jeff Lee Photography — Decoupled Platform & Client Handover Guide',
        'description': 'Dokumentasi teknis dan panduan operasional platform portofolio fotografi editorial Jeff Lee.',
        'author': {
          '@type': 'Person',
          'name': 'Yodi Irawan',
          'url': 'https://awanbeo.my.id'
        },
        'publisher': {
          '@type': 'Person',
          'name': 'Yodi Irawan'
        },
        'inLanguage': 'id-ID'
      })
    }
  ]
})
</script>

<template>
  <div class="py-12 md:py-20 min-h-screen">
    <div class="max-w-6xl mx-auto px-6 space-y-12">
      
      <!-- Top Navigation & Breadcrumbs -->
      <div class="flex flex-wrap items-center justify-between gap-4 text-xs font-mono border-b border-hairline-light dark:border-hairline-dark pb-6">
        <NuxtLink
          to="/#proyek"
          class="inline-flex items-center gap-2 text-navy-600 dark:text-navy-400 hover:text-navy-950 dark:hover:text-white transition-colors"
        >
          <ArrowLeft class="w-3.5 h-3.5 stroke-[1.5]" />
          <span>Kembali ke Karya Terpilih</span>
        </NuxtLink>

        <div class="flex items-center gap-2 text-navy-500/80 dark:text-navy-400">
          <span>Klien: Jeff Lee Photography</span>
          <span>·</span>
          <span>Sydney, Australia</span>
        </div>
      </div>

      <!-- Hero Header -->
      <div class="space-y-6">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-caps bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
          <Sparkles class="w-3 h-3 stroke-[2]" />
          <span>Studi Kasus Klien & Panduan Operasional Resmi</span>
        </div>

        <h1 class="text-3xl sm:text-5xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial leading-tight">
          Jeff Lee Photography — Decoupled Platform & Client Guide
        </h1>

        <p class="text-base sm:text-lg text-navy-700/80 dark:text-navy-300/80 leading-relaxed font-normal max-w-4xl">
          Platform pameran fotografi editorial dan reservasi pemotretan (*booking system*) terintegrasi. Menggabungkan estetika visual minimalis Jepang dengan performa edge modern, sistem manajemen konten mandiri, serta total biaya operasional infrastruktur cloud <strong>Rp 0 per bulan</strong>.
        </p>

        <!-- Live Links Bar -->
        <div class="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono">
          <a
            href="https://portfolio-jeff.pages.dev"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-navy-900 text-white dark:bg-white dark:text-navy-950 font-medium hover:bg-navy-800 dark:hover:bg-navy-100 transition-colors shadow-sm"
          >
            <span>Kunjungi Website Publik</span>
            <ExternalLink class="w-3.5 h-3.5 stroke-[1.5]" />
          </a>

          <a
            href="https://dashboard-jef.onrender.com/login"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-900 dark:text-navy-100 hover:border-navy-400 dark:hover:border-navy-600 transition-colors shadow-sm"
          >
            <span>Buka Dashboard Admin</span>
            <ExternalLink class="w-3.5 h-3.5 stroke-[1.5]" />
          </a>

          <a
            href="https://github.com/yodi-dev/portfolio-jeff"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-hairline-light dark:border-hairline-dark text-navy-600 dark:text-navy-400 hover:text-navy-950 dark:hover:text-white transition-colors"
          >
            <IconGithub class="w-3.5 h-3.5 shrink-0" />
            <span>Repo Frontend</span>
          </a>

          <a
            href="https://github.com/yodi-dev/dashboard-jef"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-hairline-light dark:border-hairline-dark text-navy-600 dark:text-navy-400 hover:text-navy-950 dark:hover:text-white transition-colors"
          >
            <IconGithub class="w-3.5 h-3.5 shrink-0" />
            <span>Repo Backend</span>
          </a>
        </div>
      </div>

      <!-- Dual Mode Perspective Switcher (Tab Header) -->
      <div class="border-b border-hairline-light dark:border-hairline-dark">
        <div class="flex items-center gap-8 text-sm font-mono tracking-caps uppercase">
          <button
            type="button"
            @click="activeTab = 'guide'"
            class="pb-4 border-b-2 font-bold flex items-center gap-2 transition-colors relative"
            :class="activeTab === 'guide'
              ? 'border-navy-900 dark:border-white text-navy-900 dark:text-white'
              : 'border-transparent text-navy-500 hover:text-navy-800 dark:hover:text-navy-200'"
          >
            <BookOpen class="w-4 h-4 stroke-[1.75]" />
            <span>1. Panduan Klien (Untuk Jef)</span>
          </button>

          <button
            type="button"
            @click="activeTab = 'tech'"
            class="pb-4 border-b-2 font-bold flex items-center gap-2 transition-colors relative"
            :class="activeTab === 'tech'
              ? 'border-navy-900 dark:border-white text-navy-900 dark:text-white'
              : 'border-transparent text-navy-500 hover:text-navy-800 dark:hover:text-navy-200'"
          >
            <Cpu class="w-4 h-4 stroke-[1.75]" />
            <span>2. Rekayasa Arsitektur Rp 0</span>
          </button>
        </div>
      </div>

      <!-- TAB 1: PANDUAN OPERASIONAL KLIEN (UNTUK JEF) -->
      <div v-if="activeTab === 'guide'" class="space-y-12 animate-fade-in">
        
        <!-- Quick Nav Strip -->
        <div class="p-4 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light/60 dark:bg-surface-dark/60 flex flex-wrap items-center gap-2 text-xs font-mono">
          <span class="text-navy-500 font-bold uppercase mr-2">Pintas Navigasi:</span>
          <a href="#guide-login" class="px-2.5 py-1 rounded bg-canvas-light dark:bg-canvas-dark hover:text-navy-950 dark:hover:text-white transition">Login & Password</a>
          <a href="#guide-hero" class="px-2.5 py-1 rounded bg-canvas-light dark:bg-canvas-dark hover:text-navy-950 dark:hover:text-white transition">Banner 21:9 & Slider</a>
          <a href="#guide-portfolio" class="px-2.5 py-1 rounded bg-canvas-light dark:bg-canvas-dark hover:text-navy-950 dark:hover:text-white transition">11 Tema Portofolio</a>
          <a href="#guide-stories" class="px-2.5 py-1 rounded bg-canvas-light dark:bg-canvas-dark hover:text-navy-950 dark:hover:text-white transition">Menulis Cerita</a>
          <a href="#guide-booking" class="px-2.5 py-1 rounded bg-canvas-light dark:bg-canvas-dark hover:text-navy-950 dark:hover:text-white transition">Booking & WhatsApp</a>
          <a href="#guide-tips" class="px-2.5 py-1 rounded bg-canvas-light dark:bg-canvas-dark hover:text-navy-950 dark:hover:text-white transition">Tips Kompresi Foto</a>
        </div>

        <!-- Module 1: Login & Keamanan -->
        <section id="guide-login" class="space-y-4 pt-4">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-navy-900 text-white dark:bg-white dark:text-navy-950 flex items-center justify-center font-mono font-bold text-xs">
              01
            </div>
            <h2 class="text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
              Akses Dashboard & Keamanan Akun
            </h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div class="md:col-span-2 p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-4 leading-relaxed text-navy-700 dark:text-navy-300">
              <p>
                Dashboard admin dapat diakses melalui peramban di laptop maupun ponsel pintar:
              </p>
              <div class="flex items-center justify-between p-3 rounded-xl bg-canvas-light dark:bg-canvas-dark font-mono text-xs border border-hairline-light dark:border-hairline-dark">
                <span class="truncate">https://dashboard-jef.onrender.com/login</span>
                <button
                  type="button"
                  @click="copyToClipboard('https://dashboard-jef.onrender.com/login', 'url-login')"
                  class="ml-2 text-navy-500 hover:text-navy-950 dark:hover:text-white transition flex items-center gap-1 shrink-0"
                >
                  <component :is="copiedIndex === 'url-login' ? Check : Copy" class="w-3.5 h-3.5" />
                  <span>{{ copiedIndex === 'url-login' ? 'Tersalin' : 'Salin' }}</span>
                </button>
              </div>
              <ul class="space-y-2 list-disc list-inside">
                <li>Masukkan alamat email admin dan kata sandi yang telah diberikan secara privat.</li>
                <li>Centang opsi <strong>"Remember Me"</strong> agar sesi login Anda tetap tersimpan.</li>
                <li><strong>Ganti Password:</strong> Buka menu profil di pojok kanan atas ➔ pilih <em>Profile</em> ➔ isi formulir <em>Update Password</em>. Banner notifikasi hijau akan langsung mengonfirmasi keberhasilan pembaruan.</li>
              </ul>
            </div>

            <div class="p-6 rounded-2xl border border-amber-500/20 bg-amber-500/5 text-amber-900 dark:text-amber-200 text-xs space-y-3 leading-relaxed">
              <div class="flex items-center gap-2 font-bold font-mono uppercase tracking-caps text-amber-800 dark:text-amber-300">
                <Clock class="w-4 h-4" />
                <span>Catatan Cold-Start</span>
              </div>
              <p>
                Karena backend berjalan pada arsitektur hemat daya (*cloud free tier*), jika dashboard belum dibuka lebih dari 15 menit, server membutuhkan waktu sekitar <strong>15–25 detik</strong> untuk memanaskan mesin pada akses pertama. Setelah itu, sistem berjalan responsif normal.
              </p>
            </div>
          </div>
        </section>

        <!-- Module 2: Hero Studio 21:9 & Focal Point Slider -->
        <section id="guide-hero" class="space-y-4 pt-6 border-t border-hairline-light dark:border-hairline-dark">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-navy-900 text-white dark:bg-white dark:text-navy-950 flex items-center justify-center font-mono font-bold text-xs">
              02
            </div>
            <h2 class="text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
              Hero Studio 21:9 & Rule-of-Thirds Focal Point
            </h2>
          </div>

          <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-6">
            <p class="text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
              Beranda utama website menggunakan rasio sinematik ultra-wide <strong>21:9</strong>. Melalui menu <strong>Public Profile (`/admin/profile`)</strong>, Jef memiliki kebebasan penuh mengatur gambar pembuka:
            </p>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div class="p-5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark space-y-2.5">
                <span class="font-mono uppercase tracking-caps text-navy-500 font-bold block">Opsi A: Karya Highlight Otomatis</span>
                <p class="text-navy-700 dark:text-navy-300 leading-relaxed">
                  Centang opsi <em>"Gunakan Foto Highlight Portofolio"</em>. Beranda akan otomatis memajang foto terbaru yang Anda beri bintang *Highlight*, dan saat pengunjung mengeklik foto tersebut, mereka langsung diarahkan ke detail album karya terkait.
                </p>
              </div>

              <div class="p-5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark space-y-2.5">
                <span class="font-mono uppercase tracking-caps text-navy-500 font-bold block">Opsi B: Custom Banner 21:9</span>
                <p class="text-navy-700 dark:text-navy-300 leading-relaxed">
                  Unggah gambar banner promosi atau foto musiman khusus. Dilengkapi <strong>Slider Titik Fokus Vertikal (0% - 100%)</strong> dengan grid sepertiga real-time (*Rule of Thirds*) agar wajah subjek foto tetap presisi di tengah baik di layar HP maupun monitor desktop.
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- Module 3: 11 Tema Portofolio & Seri Galeri -->
        <section id="guide-portfolio" class="space-y-4 pt-6 border-t border-hairline-light dark:border-hairline-dark">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-navy-900 text-white dark:bg-white dark:text-navy-950 flex items-center justify-center font-mono font-bold text-xs">
              03
            </div>
            <h2 class="text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
              Manajemen Portofolio Berdasarkan 11 Tema
            </h2>
          </div>

          <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-6">
            <p class="text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
              Semua karya terorganisasi rapi ke dalam 11 tema fotografi standar internasional:
            </p>

            <!-- 11 Badges -->
            <div class="flex flex-wrap gap-2 text-xs font-mono">
              <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">01. Family</span>
              <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">02. Portrait</span>
              <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">03. Couple</span>
              <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">04. Newborn</span>
              <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">05. Work Documentary</span>
              <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">06. Animal</span>
              <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">07. Plant</span>
              <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">08. Sports</span>
              <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">09. Event</span>
              <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">10. Celebration</span>
              <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">11. Travel</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
              <div class="space-y-1.5 p-4 rounded-xl bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">
                <span class="font-bold text-navy-900 dark:text-white block">Multi-Image Gallery</span>
                <p class="text-navy-600 dark:text-navy-400">Selain foto cover thumbnail, Anda bisa mengunggah banyak foto tambahan untuk dijadikan seri pameran di halaman detail karya.</p>
              </div>

              <div class="space-y-1.5 p-4 rounded-xl bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">
                <span class="font-bold text-navy-900 dark:text-white block">Instant Toggle Status</span>
                <p class="text-navy-600 dark:text-navy-400">Aktifkan atau sembunyikan foto dari galeri publik (*Publish*) dan pilih mana yang dipajang di beranda (*Highlight*) cukup dengan 1 klik.</p>
              </div>

              <div class="space-y-1.5 p-4 rounded-xl bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">
                <span class="font-bold text-navy-900 dark:text-white block">Pengaman Tempat Sampah (Trash)</span>
                <p class="text-navy-600 dark:text-navy-400">Foto yang terhapus tidak langsung hilang permanen, melainkan masuk ke *Trash*. Anda dapat memulihkannya kapan saja via tombol *Restore*.</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Module 4: Menangani Booking & 1-Click WhatsApp -->
        <section id="guide-booking" class="space-y-4 pt-6 border-t border-hairline-light dark:border-hairline-dark">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-navy-900 text-white dark:bg-white dark:text-navy-950 flex items-center justify-center font-mono font-bold text-xs">
              04
            </div>
            <h2 class="text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
              Menangani Reservasi Masuk & 1-Click WhatsApp
            </h2>
          </div>

          <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-6">
            <p class="text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
              Setiap kali calon klien memesan pemotretan melalui formulir di frontend:
            </p>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed">
              <div class="p-5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark space-y-3">
                <div class="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-caps font-mono">
                  <CheckCircle2 class="w-4 h-4 stroke-[2]" />
                  <span>Notifikasi Email Otomatis</span>
                </div>
                <p class="text-navy-700 dark:text-navy-300">
                  Sistem mengirimkan surat elektronik ke email yang didaftarkan di halaman profil. Email memuat rincian nama klien, paket yang dipilih, lokasi, tanggal sesi, dan catatan konsep foto.
                </p>
              </div>

              <div class="p-5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark space-y-3">
                <div class="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-caps font-mono">
                  <MessageCircle class="w-4 h-4 stroke-[2]" />
                  <span>1-Click WhatsApp Direct Action</span>
                </div>
                <p class="text-navy-700 dark:text-navy-300">
                  Di dalam email dan detail booking admin, klik tombol hijau <strong>"Chat with Client on WhatsApp"</strong>. Ponsel atau laptop Anda akan langsung membuka chat WhatsApp ke nomor klien tanpa perlu menyimpan nomornya terlebih dahulu di kontak buku telepon!
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- Module 5: Cloudflare R2 & Tips Optimasi Gambar -->
        <section id="guide-tips" class="space-y-4 pt-6 border-t border-hairline-light dark:border-hairline-dark">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-navy-900 text-white dark:bg-white dark:text-navy-950 flex items-center justify-center font-mono font-bold text-xs">
              05
            </div>
            <h2 class="text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
              Penyimpanan Cloudflare R2 & Tips Optimasi Foto
            </h2>
          </div>

          <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-4 text-xs leading-relaxed text-navy-700 dark:text-navy-300">
            <p>
              Semua foto baru yang diunggah otomatis tersimpan di <strong>Cloudflare R2 Object Storage</strong> dan disajikan melalui domain terakreditasi:
              <code class="px-2 py-0.5 rounded bg-canvas-light dark:bg-canvas-dark font-mono text-emerald-600 dark:text-emerald-400">https://cdn.awanbeo.my.id/...</code>
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div class="p-4 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark space-y-1.5">
                <span class="font-bold text-navy-900 dark:text-white block">Dimensi yang Disarankan</span>
                <p class="text-navy-600 dark:text-navy-400">Gunakan lebar 1920px hingga 2560px untuk foto lanskap, dan 1200px hingga 1600px untuk foto portrait.</p>
              </div>
              <div class="p-4 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark space-y-1.5">
                <span class="font-bold text-navy-900 dark:text-white block">Ukuran File Optimal</span>
                <p class="text-navy-600 dark:text-navy-400">Usahakan ukuran file foto antara <strong>300 KB – 800 KB</strong> (JPEG Quality 80% atau WebP) agar galeri pameran terbuka seketika di koneksi seluler klien.</p>
              </div>
            </div>
          </div>
        </section>

      </div>

      <!-- TAB 2: REKAYASA ARSITEKTUR & CLOUD RP 0 (UNTUK TEKNIS / KLIEN BARU) -->
      <div v-else class="space-y-12 animate-fade-in">
        
        <!-- Architecture Topology -->
        <section class="space-y-6">
          <div class="space-y-2">
            <span class="font-mono text-xs uppercase tracking-caps text-navy-500 font-bold block">
              [ Pola Arsitektur Decoupled ]
            </span>
            <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
              Topologi Sistem Tanpa Biaya Server (Rp 0 / Bulan)
            </h2>
            <p class="text-sm text-navy-700 dark:text-navy-300 leading-relaxed max-w-3xl">
              Alih-alih menyatukan frontend dan backend ke satu server monolitik yang mahal, sistem ini dipisah (*decoupled*) menjadi layanan mandiri yang memanfaatkan tier gratis (*generous free-tier*) komputasi awan enterprise:
            </p>
          </div>

          <!-- Topology Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
            <div class="p-5 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
              <div class="w-8 h-8 rounded-lg bg-navy-100 dark:bg-navy-900 text-navy-900 dark:text-white flex items-center justify-center">
                <Zap class="w-4 h-4 stroke-[1.75]" />
              </div>
              <span class="text-navy-900 dark:text-white font-bold block">Frontend Web Client</span>
              <p class="text-navy-600 dark:text-navy-400 text-[11px] leading-relaxed">
                Nuxt 3 SSG dihosting pada Cloudflare Pages dengan CDN Global Anycast dan unlimited bandwidth.
              </p>
            </div>

            <div class="p-5 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
              <div class="w-8 h-8 rounded-lg bg-navy-100 dark:bg-navy-900 text-navy-900 dark:text-white flex items-center justify-center">
                <Server class="w-4 h-4 stroke-[1.75]" />
              </div>
              <span class="text-navy-900 dark:text-white font-bold block">Headless API & CMS</span>
              <p class="text-navy-600 dark:text-navy-400 text-[11px] leading-relaxed">
                Laravel 12 + Breeze berjalan pada Render Web Service (Docker FrankenPHP runtime) dengan auto keep-alive.
              </p>
            </div>

            <div class="p-5 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
              <div class="w-8 h-8 rounded-lg bg-navy-100 dark:bg-navy-900 text-navy-900 dark:text-white flex items-center justify-center">
                <HardDrive class="w-4 h-4 stroke-[1.75]" />
              </div>
              <span class="text-navy-900 dark:text-white font-bold block">Database Serverless</span>
              <p class="text-navy-600 dark:text-navy-400 text-[11px] leading-relaxed">
                TiDB Cloud Serverless (MySQL 8 protocol) di AWS Singapura dengan enkripsi SSL/TLS wajib.
              </p>
            </div>

            <div class="p-5 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
              <div class="w-8 h-8 rounded-lg bg-navy-100 dark:bg-navy-900 text-navy-900 dark:text-white flex items-center justify-center">
                <ShieldCheck class="w-4 h-4 stroke-[1.75]" />
              </div>
              <span class="text-navy-900 dark:text-white font-bold block">Foto & Object Storage</span>
              <p class="text-navy-600 dark:text-navy-400 text-[11px] leading-relaxed">
                Cloudflare R2 Storage (10 GB gratis, Rp 0 egress fee) disajikan via custom domain ber-SSL resmi.
              </p>
            </div>
          </div>
        </section>

        <!-- Technical Highlights & Innovations -->
        <section class="space-y-6 pt-6 border-t border-hairline-light dark:border-hairline-dark">
          <h2 class="text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
            Sorotan Rekayasa & Ketahanan Teknis
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed">
            <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
              <div class="flex items-center gap-2 font-bold font-mono uppercase tracking-caps text-navy-900 dark:text-white">
                <CheckCircle2 class="w-4 h-4 text-emerald-600" />
                <span>Dual-Channel HTTPS Email Engine</span>
              </div>
              <p class="text-navy-700 dark:text-navy-300">
                Mengatasi firewall Render Free Tier yang memblokir port SMTP tradisional (25, 465, 587) dengan mengimplementasikan driver Resend & Brevo REST API melalui HTTPS Port 443. Dilengkapi *fail-fast socket timeout* 5 detik untuk mencegah fatal hanging.
              </p>
            </div>

            <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
              <div class="flex items-center gap-2 font-bold font-mono uppercase tracking-caps text-navy-900 dark:text-white">
                <CheckCircle2 class="w-4 h-4 text-emerald-600" />
                <span>60 Automated Tests (224 Assertions)</span>
              </div>
              <p class="text-navy-700 dark:text-navy-300">
                Pengujian otomatis menyeluruh via Pest/PHPUnit mencakup siklus hidup autentikasi, isolasi hak akses, validasi pemesanan, append multi-image gallery, sistem soft-delete tempat sampah, dan integritas API publik.
              </p>
            </div>

            <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
              <div class="flex items-center gap-2 font-bold font-mono uppercase tracking-caps text-navy-900 dark:text-white">
                <CheckCircle2 class="w-4 h-4 text-emerald-600" />
                <span>Multiples of 3 Exhibition Grid & Lightbox</span>
              </div>
              <p class="text-navy-700 dark:text-navy-300">
                Tata letak galeri foto diatur seimbang dalam kelipatan 3 agar tata letak desktop 3 kolom tidak menyisakan ruang kosong canggung di baris terakhir. Halaman detail `/works/[slug]` menyertakan modal Lightbox resolusi penuh dengan navigasi keyboard (`Esc`, `ArrowLeft`, `ArrowRight`).
              </p>
            </div>

            <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
              <div class="flex items-center gap-2 font-bold font-mono uppercase tracking-caps text-navy-900 dark:text-white">
                <CheckCircle2 class="w-4 h-4 text-emerald-600" />
                <span>Editorial Error Recovery (error.vue)</span>
              </div>
              <p class="text-navy-700 dark:text-navy-300">
                Halaman penanganan error kustom Nuxt 3 berkonsep editorial (*"Out of Frame"*) dengan watermark framing 35mm, bebas dari halaman default error framework yang kaku, dilengkapi tombol pemulihan 1-klik menuju galeri pameran.
              </p>
            </div>
          </div>
        </section>

      </div>

      <!-- Conversion / Lead Generation Section (Bottom Banner) -->
      <div class="p-8 sm:p-12 rounded-3xl border border-hairline-light dark:border-hairline-dark bg-gradient-to-br from-surface-light via-canvas-light to-surface-light dark:from-surface-dark dark:via-canvas-dark dark:to-surface-dark shadow-sm space-y-6">
        <div class="max-w-3xl space-y-3">
          <span class="font-mono text-xs uppercase tracking-caps text-navy-500 font-bold block">
            [ Ingin Membangun Platform Serupa? ]
          </span>
          <h2 class="text-2xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial leading-tight">
            Punya portofolio kreatif atau alur bisnis yang ingin diotomatisasi tanpa beban biaya server?
          </h2>
          <p class="text-sm sm:text-base text-navy-700/80 dark:text-navy-300/80 leading-relaxed font-normal">
            Dari fotografer independen hingga bisnis skala menengah, saya membantu Anda merekayasa aplikasi web kustom yang estetis, cepat, aman, dan dirancang hemat biaya jangka panjang.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono">
          <a
            href="https://wa.me/6285183310065?text=Halo%20Awan,%20saya%20melihat%20studi%20kasus%20Jeff%20Lee%20Photography%20dan%20tertarik%20konsultasi%20sistem%20serupa."
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-navy-900 text-white dark:bg-white dark:text-navy-950 font-medium hover:bg-navy-800 dark:hover:bg-navy-100 transition-colors shadow-sm"
          >
            <span>Konsultasi Proyek via WhatsApp</span>
            <ArrowUpRight class="w-4 h-4 stroke-[1.5]" />
          </a>

          <a
            href="mailto:irawanyodi10@gmail.com?subject=Inquiry%20Sistem%20Website%20Portofolio"
            class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-hairline-light dark:border-hairline-dark text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white transition-colors"
          >
            <span>Kirim Surat Elektronik</span>
            <ExternalLink class="w-4 h-4 stroke-[1.5]" />
          </a>
        </div>
      </div>

    </div>
  </div>
</template>
