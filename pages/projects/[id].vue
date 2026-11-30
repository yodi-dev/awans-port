<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'
import { projects, getProjectById } from '~/data/projects'
import FadeIn from '~/components/common/FadeIn.vue'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  ExternalLink,
  FileText,
  HelpCircle,
  Lightbulb,
  Maximize2,
  X
} from '@lucide/vue'
import IconGithub from '~/components/icons/IconGithub.vue'

const route = useRoute()
const projectId = computed(() => String(route.params.id || ''))
const project = computed(() => getProjectById(projectId.value))

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Proyek tidak ditemukan'
  })
}

const currentIndex = computed(() =>
  projects.findIndex((item) => item.id === projectId.value)
)
const prevProject = computed(() =>
  currentIndex.value > 0 ? projects[currentIndex.value - 1] : null
)
const nextProject = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < projects.length - 1
    ? projects[currentIndex.value + 1]
    : null
)

const ogTitle = computed(
  () => project.value?.seo?.title || `${project.value?.title} — Detail & Panduan | Awanbeo`
)
const ogDescription = computed(
  () => project.value?.seo?.description || project.value?.subtitle || ''
)
const ogImageUrl = computed(() => {
  const img = project.value?.seo?.ogImage || `/images/og/${project.value?.id}.png`
  return img.startsWith('http') ? img : `https://awanbeo.my.id${img}`
})
const ogImageAlt = computed(
  () => project.value?.seo?.ogImageAlt || `${project.value?.title} — Pratinjau Produk & Studi Kasus Awanbeo`
)

useSeoMeta({
  title: ogTitle,
  description: ogDescription,
  ogSiteName: 'Awanbeo',
  ogType: 'website',
  ogLocale: () => project.value?.seo?.locale || 'id_ID',
  ogTitle,
  ogDescription,
  ogUrl: () => `https://awanbeo.my.id/projects/${project.value?.id}`,
  ogImage: ogImageUrl,
  ogImageSecureUrl: ogImageUrl,
  ogImageType: 'image/png',
  ogImageWidth: '1200',
  ogImageHeight: '630',
  ogImageAlt,
  twitterCard: 'summary_large_image',
  twitterTitle: ogTitle,
  twitterDescription: ogDescription,
  twitterImage: ogImageUrl,
  twitterImageAlt: ogImageAlt
})

useHead({
  link: [
    { rel: 'canonical', href: `https://awanbeo.my.id/projects/${project.value.id}` }
  ]
})

// Screenshot gallery & native <dialog> lightbox
const activeImageIndex = ref(0)
const activeImage = computed(
  () => project.value?.screenshots[activeImageIndex.value] || project.value?.banner || ''
)

const lightboxRef = ref<HTMLDialogElement | null>(null)
const openLightbox = () => {
  lightboxRef.value?.showModal()
}
const closeLightbox = () => {
  lightboxRef.value?.close()
}

// Accessible Tabs (Selection follows focus + keyboard navigation)
type TabId = 'overview' | 'guide' | 'tech'
const tabs: Array<{ id: TabId; label: string }> = [
  { id: 'overview', label: 'Penjelasan & Studi Kasus' },
  { id: 'guide', label: 'Panduan Penggunaan' },
  { id: 'tech', label: 'Arsitektur & Teknis' }
]
const activeTab = ref<TabId>('overview')
const tabRefs = ref<HTMLButtonElement[]>([])

const selectTab = (id: TabId) => {
  activeTab.value = id
}

const handleTabKeydown = async (event: KeyboardEvent, index: number) => {
  let targetIndex = -1
  if (event.key === 'ArrowRight') {
    targetIndex = (index + 1) % tabs.length
  } else if (event.key === 'ArrowLeft') {
    targetIndex = (index - 1 + tabs.length) % tabs.length
  } else if (event.key === 'Home') {
    targetIndex = 0
  } else if (event.key === 'End') {
    targetIndex = tabs.length - 1
  }

  if (targetIndex !== -1) {
    event.preventDefault()
    activeTab.value = tabs[targetIndex].id
    await nextTick()
    const targetBtn = tabRefs.value[targetIndex]
    targetBtn?.focus()
    targetBtn?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }
}
</script>

<template>
  <div v-if="project" class="py-16 md:py-24 max-w-5xl mx-auto px-6">
    <!-- Breadcrumb -->
    <nav aria-label="Breadcrumb" class="mb-10 flex items-center gap-2 text-xs font-mono text-navy-500/80 dark:text-navy-400">
      <NuxtLink to="/projects" class="inline-flex items-center gap-1.5 hover:text-navy-900 dark:hover:text-navy-100 transition-colors">
        <ArrowLeft class="w-3.5 h-3.5 stroke-[1.5]" />
        <span>Semua Proyek</span>
      </NuxtLink>
      <span>/</span>
      <span class="text-navy-900 dark:text-navy-100 truncate">{{ project.title }}</span>
    </nav>

    <!-- Project Hero Header -->
    <FadeIn>
      <header class="space-y-6 pb-10 border-b border-hairline-light dark:border-hairline-dark">
        <div class="flex flex-wrap items-center gap-2.5 text-[11px] font-mono uppercase tracking-caps">
          <span class="px-2.5 py-1 rounded-lg bg-navy-900 text-white dark:bg-navy-100 dark:text-navy-950 font-semibold">
            {{ project.category }}
          </span>
          <span class="px-2.5 py-1 rounded-lg border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-700 dark:text-navy-300">
            {{ project.status }}
          </span>
          <span class="text-navy-500 dark:text-navy-400">
            {{ project.year }} · {{ project.badge }}
          </span>
        </div>

        <div class="space-y-3">
          <h1 class="text-3xl sm:text-5xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial leading-tight">
            {{ project.title }}
          </h1>
          <p class="text-base sm:text-lg text-navy-700/80 dark:text-navy-300/80 leading-relaxed max-w-3xl">
            {{ project.subtitle }}
          </p>
        </div>

        <!-- Primary Action Buttons -->
        <div class="pt-2 flex flex-wrap items-center gap-3 text-xs font-mono">
          <a
            v-if="project.links.demo"
            :href="project.links.demo"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-navy-900 text-white hover:bg-navy-800 dark:bg-navy-100 dark:text-navy-950 dark:hover:bg-white transition-all font-semibold shadow-sm"
          >
            <span>Buka Live Demo</span>
            <ExternalLink class="w-3.5 h-3.5 stroke-[1.5]" />
          </a>

          <a
            v-if="project.orderFormUrl"
            :href="project.orderFormUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-500/20 transition-all font-semibold"
          >
            <FileText class="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Isi Form Data Pesanan</span>
            <ExternalLink class="w-3 h-3 stroke-[1.5]" />
          </a>

          <NuxtLink
            v-if="project.links.docs"
            :to="project.links.docs"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-500/20 transition-all font-semibold"
          >
            <BookOpen class="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Dokumentasi Lengkap</span>
          </NuxtLink>

          <a
            v-if="project.links.github"
            :href="project.links.github"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-800 dark:text-navy-200 hover:border-navy-400 dark:hover:border-navy-600 transition-all"
          >
            <IconGithub class="w-4 h-4" />
            <span>Repositori GitHub</span>
          </a>

          <a
            :href="`https://wa.me/6285183310065?text=${encodeURIComponent(`Halo Awanbeo, saya tertarik berdiskusi tentang proyek ${project.title}.`)}`"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-hairline-light dark:border-hairline-dark text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white transition-colors"
          >
            <span>Konsultasi Serupa</span>
            <ArrowUpRight class="w-3.5 h-3.5 stroke-[1.5]" />
          </a>
        </div>
      </header>
    </FadeIn>

    <!-- Interactive Screenshot Gallery -->
    <FadeIn :delay="100">
      <section class="my-10 space-y-4" aria-label="Galeri Screenshot Proyek">
        <div
          v-if="activeImage"
          class="relative overflow-hidden rounded-2xl border border-hairline-light dark:border-hairline-dark bg-navy-950 shadow-sm group"
        >
          <div class="aspect-[1200/630] overflow-hidden flex items-center justify-center">
            <img
              :src="activeImage"
              :alt="`${project.title} - Pratinjau ${activeImageIndex + 1}`"
              class="w-full h-full object-contain bg-navy-950"
            />
          </div>
          <button
            type="button"
            @click="openLightbox"
            aria-label="Perbesar gambar pratinjau"
            class="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-navy-950/80 text-white text-xs font-mono backdrop-blur-md border border-white/15 hover:bg-navy-900 transition-colors"
          >
            <Maximize2 class="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Perbesar</span>
          </button>
        </div>

        <!-- Coming Soon Visual Banner -->
        <div
          v-else
          class="relative overflow-hidden rounded-2xl border border-hairline-light dark:border-hairline-dark bg-gradient-to-br from-navy-900 via-navy-950 to-slate-900 aspect-[16/9] sm:aspect-[21/9] flex flex-col items-center justify-center p-8 text-center shadow-sm"
        >
          <span class="font-mono text-xs uppercase tracking-caps text-amber-300 border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 rounded-full mb-4">
            Segera Hadir · Coming Soon
          </span>
          <h2 class="text-2xl sm:text-4xl font-bold text-white tracking-editorial">
            {{ project.title }}
          </h2>
          <p class="mt-2 text-xs sm:text-sm font-mono text-navy-300/80 max-w-md">
            Pratinjau antarmuka &amp; live demo sedang dipersiapkan untuk peluncuran publik.
          </p>
        </div>

        <!-- Thumbnail Strip -->
        <div v-if="project.screenshots.length > 1" class="flex items-center gap-3 overflow-x-auto pb-2">
          <button
            v-for="(img, idx) in project.screenshots"
            :key="img"
            type="button"
            @click="activeImageIndex = idx"
            :aria-label="`Tampilkan screenshot ${idx + 1}`"
            :class="[
              'flex-none w-24 sm:w-28 aspect-video rounded-xl overflow-hidden border-2 transition-all',
              activeImageIndex === idx
                ? 'border-navy-900 dark:border-navy-100 shadow-sm'
                : 'border-transparent opacity-60 hover:opacity-100'
            ]"
          >
            <img :src="img" :alt="`Thumbnail ${idx + 1}`" class="w-full h-full object-cover" />
          </button>
        </div>
      </section>
    </FadeIn>

    <!-- Accessible Tabs Navigation -->
    <section class="mt-12">
      <div
        role="tablist"
        aria-label="Detail dan Panduan Proyek"
        class="flex overflow-x-auto gap-6 border-b border-hairline-light dark:border-hairline-dark"
      >
        <button
          v-for="(tab, index) in tabs"
          :key="tab.id"
          :ref="(el) => { if (el) tabRefs[index] = el as HTMLButtonElement }"
          type="button"
          role="tab"
          :id="`tab-${tab.id}`"
          :aria-selected="activeTab === tab.id"
          :tabindex="activeTab === tab.id ? 0 : -1"
          @click="selectTab(tab.id)"
          @keydown="handleTabKeydown($event, index)"
          class="project-tab flex-none relative py-4 text-sm font-mono transition-colors whitespace-nowrap text-navy-500 dark:text-navy-400 hover:text-navy-900 dark:hover:text-navy-100 focus:outline-none"
        >
          <span class="inline-flex items-center gap-2">
            <FileText v-if="tab.id === 'overview'" class="w-4 h-4 stroke-[1.5]" />
            <BookOpen v-else-if="tab.id === 'guide'" class="w-4 h-4 stroke-[1.5]" />
            <Cpu v-else class="w-4 h-4 stroke-[1.5]" />
            <span>{{ tab.label }}</span>
          </span>
        </button>
      </div>

      <!-- Tab Panel 1: Penjelasan & Studi Kasus -->
      <div
        role="tabpanel"
        aria-labelledby="tab-overview"
        :hidden="activeTab !== 'overview'"
        :tabindex="activeTab === 'overview' ? 0 : undefined"
      >
        <div class="pt-8 space-y-8">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-2.5">
              <span class="font-mono text-[11px] uppercase tracking-caps text-navy-500 dark:text-navy-400 font-bold block">
                [ Target Pengguna ]
              </span>
              <p class="text-sm text-navy-800 dark:text-navy-200 leading-relaxed">
                {{ project.clientView.targetAudience }}
              </p>
            </div>

            <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-2.5">
              <span class="font-mono text-[11px] uppercase tracking-caps text-navy-500 dark:text-navy-400 font-bold block">
                [ Masalah yang Diselesaikan ]
              </span>
              <p class="text-sm text-navy-800 dark:text-navy-200 leading-relaxed">
                {{ project.clientView.problem }}
              </p>
            </div>
          </div>

          <div class="p-6 sm:p-8 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
            <span class="font-mono text-[11px] uppercase tracking-caps text-navy-500 dark:text-navy-400 font-bold block">
              [ Pendekatan &amp; Solusi Awanbeo ]
            </span>
            <p class="text-base text-navy-900 dark:text-navy-100 leading-relaxed">
              {{ project.clientView.solution }}
            </p>
          </div>

          <!-- Pemisahan Modul Sistem (mis. Web Publik vs Dashboard CMS) -->
          <div v-if="project.modules?.length" class="space-y-4">
            <span class="font-mono text-[11px] uppercase tracking-caps text-navy-500 dark:text-navy-400 font-bold block">
              [ Komponen Sistem ]
            </span>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div
                v-for="mod in project.modules"
                :key="mod.code"
                class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark flex flex-col justify-between gap-4 shadow-sm"
              >
                <div class="space-y-2.5">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-mono text-xs font-bold uppercase tracking-caps text-navy-900 dark:text-navy-100">
                      {{ mod.code }}. {{ mod.title }}
                    </span>
                    <span
                      :class="[
                        'px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold',
                        mod.status === 'Demo Soon'
                          ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                          : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      ]"
                    >
                      {{ mod.status }}
                    </span>
                  </div>
                  <p class="text-xs sm:text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
                    {{ mod.description }}
                  </p>
                </div>

                <div v-if="mod.url">
                  <a
                    :href="mod.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 hover:underline underline-offset-4"
                  >
                    <span>{{ mod.urlLabel || 'Buka Tautan' }}</span>
                    <ExternalLink class="w-3 h-3 stroke-[1.5]" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div class="space-y-4">
            <h2 class="text-lg font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
              Manfaat &amp; Fitur Utama
            </h2>
            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <li
                v-for="benefit in project.clientView.keyBenefits"
                :key="benefit"
                class="p-4 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark flex items-start gap-3 text-sm text-navy-800 dark:text-navy-200 leading-relaxed"
              >
                <CheckCircle2 class="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{{ benefit }}</span>
              </li>
            </ul>
          </div>

          <!-- Katalog Tema Tersedia (jika ada) -->
          <div v-if="project.themes?.length" class="space-y-6 pt-4">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span class="font-mono text-[11px] uppercase tracking-caps text-navy-500 dark:text-navy-400 font-bold block mb-1">
                  [ Katalog Tema ]
                </span>
                <h2 class="text-xl sm:text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
                  Tema yang Tersedia Saat Ini
                </h2>
              </div>
              <p class="text-xs font-mono text-navy-500 dark:text-navy-400">
                Koleksi tema terus bertambah secara berkala.
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div
                v-for="theme in project.themes"
                :key="theme.name"
                class="flex flex-col justify-between rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark overflow-hidden shadow-sm"
              >
                <div>
                  <div class="relative aspect-[16/10] bg-navy-950 overflow-hidden">
                    <img
                      v-if="theme.previewImage"
                      :src="theme.previewImage"
                      :alt="`Tema ${theme.name}`"
                      loading="lazy"
                      class="w-full h-full object-cover"
                    />
                    <div
                      v-else
                      class="w-full h-full bg-gradient-to-br from-navy-900 via-navy-950 to-slate-900 flex items-center justify-center p-4 text-center"
                    >
                      <span class="font-mono text-xs uppercase tracking-caps text-amber-300 border border-amber-400/30 bg-amber-400/10 px-3 py-1 rounded-full">
                        Segera Hadir
                      </span>
                    </div>
                    <span
                      :class="[
                        'absolute top-3 right-3 px-2.5 py-0.5 rounded-lg text-[10px] font-mono font-semibold backdrop-blur-sm',
                        theme.status === 'Tersedia'
                          ? 'bg-emerald-600/90 text-white'
                          : 'bg-amber-500/90 text-navy-950'
                      ]"
                    >
                      {{ theme.status }}
                    </span>
                  </div>

                  <div class="p-5 space-y-2.5">
                    <div class="flex items-center justify-between gap-2">
                      <h3 class="font-bold text-base text-navy-900 dark:text-navy-50">
                        {{ theme.name }}
                      </h3>
                      <div class="flex items-center gap-1">
                        <span
                          v-for="hex in theme.palette"
                          :key="hex"
                          :style="{ backgroundColor: hex }"
                          :title="hex"
                          class="w-3.5 h-3.5 rounded-full border border-black/15 dark:border-white/20"
                        ></span>
                      </div>
                    </div>
                    <p class="text-xs text-navy-600 dark:text-navy-400 leading-relaxed">
                      {{ theme.description }}
                    </p>
                  </div>
                </div>

                <div v-if="theme.demoUrl" class="px-5 pb-5">
                  <a
                    :href="theme.demoUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 hover:underline underline-offset-4"
                  >
                    <span>Lihat Contoh Tema</span>
                    <ExternalLink class="w-3 h-3 stroke-[1.5]" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Pricing / Paket Layanan (jika tersedia) -->
          <div v-if="project.pricing?.length" class="space-y-6 pt-4">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span class="font-mono text-[11px] uppercase tracking-caps text-navy-500 dark:text-navy-400 font-bold block mb-1">
                  [ Daftar Harga &amp; Paket ]
                </span>
                <h2 class="text-xl sm:text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
                  Pilihan Paket Layanan
                </h2>
              </div>
              <p class="text-xs font-mono text-navy-500 dark:text-navy-400">
                Harga transparan, estimasi pengerjaan 2–7 hari kerja.
              </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div
                v-for="pkg in project.pricing"
                :key="pkg.name"
                :class="[
                  'flex flex-col justify-between p-6 rounded-2xl border bg-surface-light dark:bg-surface-dark transition-all',
                  pkg.highlighted
                    ? 'border-navy-900 dark:border-navy-100 shadow-lg ring-1 ring-navy-900/10 dark:ring-navy-100/20'
                    : 'border-hairline-light dark:border-hairline-dark shadow-sm'
                ]"
              >
                <div class="space-y-4">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-mono text-xs font-bold uppercase tracking-caps text-navy-900 dark:text-navy-100">
                      {{ pkg.name }}
                    </span>
                    <span
                      :class="[
                        'px-2.5 py-0.5 rounded-full text-[10px] font-mono',
                        pkg.highlighted
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold'
                          : 'bg-canvas-light dark:bg-canvas-dark text-navy-600 dark:text-navy-400'
                      ]"
                    >
                      {{ pkg.eta }}
                    </span>
                  </div>

                  <div class="text-3xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
                    {{ pkg.price }}
                  </div>

                  <p class="text-xs text-navy-600 dark:text-navy-400 leading-relaxed">
                    {{ pkg.description }}
                  </p>

                  <ul class="space-y-2.5 pt-2 border-t border-hairline-light dark:border-hairline-dark">
                    <li
                      v-for="feat in pkg.features"
                      :key="feat"
                      class="flex items-start gap-2 text-xs text-navy-800 dark:text-navy-200 leading-relaxed"
                    >
                      <CheckCircle2 class="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{{ feat }}</span>
                    </li>
                  </ul>
                </div>

                <div class="pt-6 mt-6 border-t border-hairline-light dark:border-hairline-dark space-y-3">
                  <p class="text-[11px] font-mono text-navy-500 dark:text-navy-400">
                    Revisi: {{ pkg.revisions }}
                  </p>
                  <a
                    :href="`https://wa.me/6285183310065?text=${encodeURIComponent(`Halo Awanbeo, saya tertarik memesan ${project.title} (${pkg.name} - ${pkg.price}).`)}`"
                    target="_blank"
                    rel="noopener noreferrer"
                    :class="[
                      'w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold transition-all',
                      pkg.highlighted
                        ? 'bg-navy-900 text-white hover:bg-navy-800 dark:bg-navy-100 dark:text-navy-950 dark:hover:bg-white'
                        : 'border border-hairline-light dark:border-hairline-dark text-navy-900 dark:text-navy-100 hover:border-navy-400 dark:hover:border-navy-600'
                    ]"
                  >
                    <span>Pesan {{ pkg.name }}</span>
                    <ArrowUpRight class="w-3.5 h-3.5 stroke-[1.5]" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tab Panel 2: Panduan Penggunaan -->
      <div
        role="tabpanel"
        aria-labelledby="tab-guide"
        :hidden="activeTab !== 'guide'"
        :tabindex="activeTab === 'guide' ? 0 : undefined"
      >
        <div class="pt-8 space-y-8">
          <template v-if="project.guide">
            <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
              <p class="text-base text-navy-800 dark:text-navy-200 leading-relaxed">
                {{ project.guide.intro }}
              </p>
              <div
                v-if="project.guide.quickStartNote"
                class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 leading-relaxed flex items-start gap-2.5"
              >
                <Lightbulb class="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{{ project.guide.quickStartNote }}</span>
              </div>
              <div v-if="project.orderFormUrl" class="pt-1">
                <a
                  :href="project.orderFormUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-900 text-white hover:bg-navy-800 dark:bg-navy-100 dark:text-navy-950 dark:hover:bg-white transition-all text-xs font-mono font-semibold"
                >
                  <FileText class="w-3.5 h-3.5 stroke-[1.5]" />
                  <span>Buka Formulir Pengisian Data Pesanan</span>
                  <ExternalLink class="w-3 h-3 stroke-[1.5]" />
                </a>
              </div>
            </div>

            <!-- Step-by-Step Guide Cards -->
            <div class="space-y-4">
              <h2 class="text-lg font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
                Langkah Penggunaan
              </h2>
              <div class="space-y-4">
                <div
                  v-for="(step, sIdx) in project.guide.steps"
                  :key="sIdx"
                  class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-2.5"
                >
                  <h3 class="text-base font-bold text-navy-900 dark:text-navy-50">
                    {{ step.title }}
                  </h3>
                  <p class="text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
                    {{ step.description }}
                  </p>
                  <p
                    v-if="step.tips"
                    class="pt-2 text-xs font-mono text-navy-500 dark:text-navy-400 border-t border-hairline-light dark:border-hairline-dark"
                  >
                    Tips: {{ step.tips }}
                  </p>
                </div>
              </div>
            </div>

            <!-- FAQ Section -->
            <div v-if="project.guide.faq?.length" class="space-y-4 pt-4">
              <h2 class="text-lg font-bold text-navy-900 dark:text-navy-50 tracking-editorial flex items-center gap-2">
                <HelpCircle class="w-5 h-5 text-navy-500" />
                <span>Pertanyaan Umum (FAQ)</span>
              </h2>
              <div class="space-y-3">
                <details
                  v-for="item in project.guide.faq"
                  :key="item.question"
                  class="group rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark p-5"
                >
                  <summary class="cursor-pointer font-semibold text-sm text-navy-900 dark:text-navy-100 list-none flex items-center justify-between gap-4">
                    <span>{{ item.question }}</span>
                    <span class="font-mono text-xs text-navy-400 group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p class="mt-3 pt-3 border-t border-hairline-light dark:border-hairline-dark text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
                    {{ item.answer }}
                  </p>
                </details>
              </div>
            </div>
          </template>

          <div
            v-else
            class="p-8 rounded-2xl border border-dashed border-hairline-light dark:border-hairline-dark text-center space-y-2"
          >
            <p class="text-sm text-navy-600 dark:text-navy-400">
              Panduan operasional detail sedang disiapkan.
            </p>
          </div>
        </div>
      </div>

      <!-- Tab Panel 3: Arsitektur & Teknis -->
      <div
        role="tabpanel"
        aria-labelledby="tab-tech"
        :hidden="activeTab !== 'tech'"
        :tabindex="activeTab === 'tech' ? 0 : undefined"
      >
        <div class="pt-8 space-y-8">
          <div class="p-6 sm:p-8 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-4">
            <span class="font-mono text-[11px] uppercase tracking-caps text-navy-500 dark:text-navy-400 font-bold block">
              [ Stack Teknologi ]
            </span>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tech in project.techView.stack"
                :key="tech"
                class="px-3 py-1.5 rounded-lg text-xs font-mono bg-canvas-light dark:bg-canvas-dark text-navy-900 dark:text-navy-100 border border-hairline-light dark:border-hairline-dark"
              >
                {{ tech }}
              </span>
            </div>
          </div>

          <div class="p-6 sm:p-8 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
            <span class="font-mono text-[11px] uppercase tracking-caps text-navy-500 dark:text-navy-400 font-bold block">
              [ Pola Arsitektur ]
            </span>
            <p class="text-sm font-mono text-navy-800 dark:text-navy-200 leading-relaxed">
              {{ project.techView.architecture }}
            </p>
          </div>

          <div class="space-y-4">
            <h2 class="text-lg font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
              Sorotan Teknis (Engineering Highlights)
            </h2>
            <ul class="space-y-3">
              <li
                v-for="item in project.techView.technicalHighlights"
                :key="item"
                class="p-4 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark flex items-start gap-3 text-sm text-navy-800 dark:text-navy-200 leading-relaxed"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-navy-900 dark:bg-navy-200 mt-2 shrink-0"></span>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Prev / Next Project Navigation -->
    <nav
      aria-label="Navigasi Proyek Lainnya"
      class="mt-20 pt-10 border-t border-hairline-light dark:border-hairline-dark grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      <NuxtLink
        v-if="prevProject"
        :to="`/projects/${prevProject.id}`"
        class="p-5 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark hover:border-navy-400 dark:hover:border-navy-600 transition-all group"
      >
        <span class="text-[11px] font-mono text-navy-500 dark:text-navy-400 flex items-center gap-1.5">
          <ArrowLeft class="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
          <span>Proyek Sebelumnya</span>
        </span>
        <div class="mt-1 font-bold text-navy-900 dark:text-navy-50">
          {{ prevProject.title }}
        </div>
      </NuxtLink>
      <div v-else></div>

      <NuxtLink
        v-if="nextProject"
        :to="`/projects/${nextProject.id}`"
        class="p-5 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark hover:border-navy-400 dark:hover:border-navy-600 transition-all text-right group"
      >
        <span class="text-[11px] font-mono text-navy-500 dark:text-navy-400 inline-flex items-center gap-1.5">
          <span>Proyek Berikutnya</span>
          <ArrowRight class="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </span>
        <div class="mt-1 font-bold text-navy-900 dark:text-navy-50">
          {{ nextProject.title }}
        </div>
      </NuxtLink>
    </nav>

    <!-- Native <dialog> Lightbox Modal (modern-web-guidance) -->
    <dialog
      ref="lightboxRef"
      aria-labelledby="lightbox-title"
      closedby="any"
      class="w-full max-w-5xl rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-900 dark:text-navy-100 p-0 shadow-2xl backdrop:bg-navy-950/80 backdrop:backdrop-blur-sm"
    >
      <div class="flex items-center justify-between px-5 py-4 border-b border-hairline-light dark:border-hairline-dark">
        <h2 id="lightbox-title" class="text-sm font-mono font-semibold truncate">
          {{ project.title }} — Screenshot {{ activeImageIndex + 1 }} / {{ project.screenshots.length }}
        </h2>
        <button
          type="button"
          autofocus
          @click="closeLightbox"
          aria-label="Tutup pratinjau"
          class="p-1.5 rounded-lg text-navy-500 hover:text-navy-900 dark:hover:text-white hover:bg-navy-100/60 dark:hover:bg-navy-800/60 transition-colors"
        >
          <X class="w-4 h-4 stroke-[1.75]" />
        </button>
      </div>
      <div class="bg-navy-950 flex items-center justify-center p-2 sm:p-4 max-h-[80vh]">
        <img
          :src="activeImage"
          :alt="`${project.title} - Screenshot ${activeImageIndex + 1}`"
          class="max-h-[72vh] w-auto object-contain rounded-lg"
        />
      </div>
    </dialog>
  </div>
</template>

<style scoped>
.project-tab[aria-selected='true'] {
  @apply text-navy-950 dark:text-white font-semibold;
}

.project-tab[aria-selected='true']::after {
  content: '';
  position: absolute;
  inset: auto 0 0;
  border-block-end: 2px solid currentColor;
}
</style>
