<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { projects, projectKindMeta, getProjectById } from '~/data/projects'
import FadeIn from '~/components/common/FadeIn.vue'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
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

const projectOrigin = useProjectOrigin()
const backTo = computed(() => {
  if (projectOrigin.value === 'projects') return '/projects'
  return project.value?.kind === 'product' ? '/#produk' : '/#proyek'
})
const backLabel = computed(() =>
  projectOrigin.value === 'projects' ? 'Kembali ke Katalog' : 'Kembali ke Beranda'
)

const waConsultUrl = computed(() => {
  const name = project.value?.title || 'proyek Awanbeo'
  const text = `Halo Awan, saya melihat ${project.value?.kind === 'product' ? 'produk' : 'studi kasus'} ${name} di Awanbeo dan tertarik berdiskusi untuk kebutuhan website atau sistem.`
  return `https://wa.me/6285183310065?text=${encodeURIComponent(text)}`
})

const ogTitle = computed(
  () => project.value?.seo?.title || `${project.value?.title} | Awanbeo Web Studio`
)
const ogDescription = computed(
  () => project.value?.seo?.description || project.value?.subtitle || ''
)
const ogImageUrl = computed(() => {
  const img = project.value?.seo?.ogImage || project.value?.banner || '/og-image.png'
  return img.startsWith('http') ? img : `https://awanbeo.my.id${img}`
})
const ogImageAlt = computed(
  () => project.value?.seo?.ogImageAlt || `${project.value?.title} — Awanbeo Web Studio`
)
const ogImageType = computed(() => {
  const url = ogImageUrl.value.toLowerCase()
  if (url.endsWith('.webp')) return 'image/webp'
  if (url.endsWith('.jpg') || url.endsWith('.jpeg')) return 'image/jpeg'
  return 'image/png'
})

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
  ogImageType,
  ogImageWidth: '1200',
  ogImageHeight: '630',
  ogImageAlt,
  twitterCard: 'summary_large_image',
  twitterTitle: ogTitle,
  twitterDescription: ogDescription,
  twitterImage: ogImageUrl,
  twitterImageAlt: ogImageAlt
})

useHead(() => ({
  link: [
    { rel: 'canonical', href: `https://awanbeo.my.id/projects/${project.value?.id}` }
  ]
}))

// Gallery (exclude hero banner so it isn't duplicated alone) + labels
const galleryScreenshots = computed(() => {
  const labels = project.value?.screenshotLabels || {}
  return (project.value?.screenshots ?? [])
    .filter((src) => src !== project.value?.banner)
    .map((src) => ({
      src,
      label: labels[src] || ''
    }))
})

// Native <dialog> Lightbox (modern-web-guidance)
const lightboxDialog = ref<HTMLDialogElement | null>(null)
const isLightboxOpen = ref(false)
const activeImageIndex = ref(0)

const activeImage = computed(() => galleryScreenshots.value[activeImageIndex.value])

const openLightbox = (index: number) => {
  activeImageIndex.value = index
  isLightboxOpen.value = true
  lightboxDialog.value?.showModal()
}

const closeLightbox = () => {
  lightboxDialog.value?.close()
}

const handleDialogClose = () => {
  isLightboxOpen.value = false
}

const nextImage = () => {
  const total = galleryScreenshots.value.length
  if (!total) return
  activeImageIndex.value = (activeImageIndex.value + 1) % total
}

const prevImage = () => {
  const total = galleryScreenshots.value.length
  if (!total) return
  activeImageIndex.value = (activeImageIndex.value - 1 + total) % total
}

const handleKeydown = (e: KeyboardEvent) => {
  if (!isLightboxOpen.value) return
  if (e.key === 'ArrowRight') nextImage()
  if (e.key === 'ArrowLeft') prevImage()
}

let cleanupLightDismiss: (() => void) | undefined

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)

  const dialog = lightboxDialog.value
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
  window.removeEventListener('keydown', handleKeydown)
  cleanupLightDismiss?.()
})
</script>

<template>
  <article v-if="project" class="pt-8 pb-16 md:pt-10 md:pb-20 max-w-5xl mx-auto px-6 space-y-12 sm:space-y-14">

    <!-- Back Navigation -->
    <div class="flex items-center justify-between gap-4 text-xs font-mono pb-5 border-b border-hairline-light dark:border-hairline-dark">
      <NuxtLink
        :to="backTo"
        class="inline-flex items-center gap-1.5 min-h-[44px] py-2 -my-2 whitespace-nowrap shrink-0 [touch-action:manipulation] text-navy-600 dark:text-navy-400 hover:text-navy-950 dark:hover:text-white transition-colors"
      >
        <ArrowLeft aria-hidden="true" class="w-3.5 h-3.5 stroke-[1.5]" />
        <span>{{ backLabel }}</span>
      </NuxtLink>
      <span class="text-navy-600 dark:text-navy-400 uppercase tracking-caps whitespace-nowrap">
        <span class="sm:hidden">{{ projectKindMeta[project.kind].shortLabel }}</span>
        <span class="hidden sm:inline">{{ projectKindMeta[project.kind].label }}</span>
        · {{ project.year }}
      </span>
    </div>

    <!-- Above-the-Fold Editorial Split Hero -->
    <FadeIn>
      <header class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div :class="[project.banner ? 'lg:col-span-7' : 'lg:col-span-12 max-w-3xl', 'space-y-5']">
          <div class="flex flex-wrap items-center gap-2.5 text-xs font-mono">
            <span
              :class="[
                'px-2.5 py-1 rounded-full text-[10px] uppercase tracking-caps font-semibold whitespace-nowrap',
                project.status === 'Segera Hadir'
                  ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                  : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              ]"
            >
              {{ project.status }}
            </span>
            <span class="text-navy-600 dark:text-navy-400">{{ project.badge }}</span>
          </div>

          <h1 class="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-navy-900 dark:text-navy-50 tracking-editorial leading-[1.12] [text-wrap:balance]">
            {{ project.title }}
            <span
              v-if="project.kind === 'product'"
              class="block sm:inline text-base sm:text-lg font-mono font-normal text-navy-600 dark:text-navy-400 sm:ml-2 mt-1 sm:mt-0"
            >
              by Awanbeo
            </span>
          </h1>

          <p class="text-base sm:text-lg text-navy-800/80 dark:text-navy-200/80 leading-relaxed max-w-xl">
            {{ project.subtitle }}
          </p>

          <!-- Primary Links -->
          <div class="flex flex-wrap items-center gap-3 pt-1 text-xs sm:text-sm font-mono">
            <a
              v-if="project.links.demo"
              :href="project.links.demo"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 flex-1 sm:flex-none min-h-[44px] px-5 py-2.5 rounded-xl border border-transparent bg-navy-900 text-white hover:bg-navy-800 dark:bg-navy-100 dark:text-navy-950 dark:hover:bg-white active:scale-[0.98] transition-all font-medium whitespace-nowrap shadow-sm [touch-action:manipulation]"
            >
              <span>{{ project.links.demoLabel || 'Buka Live Demo' }}</span>
              <ExternalLink aria-hidden="true" class="w-3.5 h-3.5 stroke-[1.5]" />
            </a>

            <a
              v-if="project.links.mirror"
              :href="project.links.mirror"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-1.5 flex-1 sm:flex-none min-h-[44px] px-4 py-2.5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-700 dark:text-navy-300 hover:border-navy-400 dark:hover:border-navy-600 active:scale-[0.98] transition-all whitespace-nowrap [touch-action:manipulation]"
            >
              <span>{{ project.links.mirrorLabel || 'Mirror' }}</span>
              <ArrowUpRight aria-hidden="true" class="w-3.5 h-3.5 stroke-[1.5]" />
            </a>

            <NuxtLink
              v-if="project.links.docs"
              :to="project.links.docs"
              class="inline-flex items-center justify-center gap-1.5 flex-1 sm:flex-none min-h-[44px] px-4 py-2.5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-700 dark:text-navy-300 hover:border-navy-400 dark:hover:border-navy-600 active:scale-[0.98] transition-all whitespace-nowrap [touch-action:manipulation]"
            >
              <span>{{ project.links.docsLabel || 'Dokumentasi' }}</span>
              <ArrowUpRight aria-hidden="true" class="w-3.5 h-3.5 stroke-[1.5]" />
            </NuxtLink>

            <a
              v-if="project.links.github"
              :href="project.links.github"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 min-h-[44px] py-2 -my-2 text-navy-600 dark:text-navy-400 hover:text-navy-950 dark:hover:text-white transition-colors [touch-action:manipulation]"
            >
              <IconGithub aria-hidden="true" class="w-4 h-4" />
              <span class="underline underline-offset-4">GitHub</span>
            </a>
          </div>
        </div>

        <!-- Studio Banner -->
        <div v-if="project.banner" class="lg:col-span-5">
          <div class="rounded-2xl overflow-hidden border border-hairline-light dark:border-hairline-dark bg-navy-950 shadow-sm aspect-[1200/630]">
            <img
              :src="project.banner"
              :alt="project.title"
              width="1200"
              height="630"
              fetchpriority="high"
              class="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>
    </FadeIn>

    <!-- 1. Tampilan Aplikasi (Directly below Hero) -->
    <FadeIn v-if="galleryScreenshots.length" :delay="60">
      <section class="pt-10 border-t border-hairline-light dark:border-hairline-dark space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div class="space-y-1.5">
            <span class="font-mono text-xs uppercase tracking-caps text-navy-600 dark:text-navy-400 font-semibold block">
              [ Tampilan ]
            </span>
            <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial [text-wrap:balance]">
              Pratinjau Antarmuka
            </h2>
          </div>
          <p class="text-xs font-mono text-navy-500 dark:text-navy-400">
            Ketuk gambar untuk perbesar
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <button
            v-for="(item, idx) in galleryScreenshots"
            :key="item.src"
            type="button"
            @click="openLightbox(idx)"
            :aria-label="item.label ? `Perbesar ${item.label}` : `Perbesar screenshot ${idx + 1}`"
            class="group w-full overflow-hidden rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark shadow-sm hover:shadow-md hover:border-navy-400/60 dark:hover:border-navy-600 transition-all duration-300 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-navy-700 dark:focus-visible:ring-navy-300 focus-visible:ring-offset-canvas-light dark:focus-visible:ring-offset-canvas-dark [touch-action:manipulation]"
          >
            <div class="relative aspect-video overflow-hidden bg-navy-950">
              <img
                :src="item.src"
                :alt="item.label || `${project.title} screenshot ${idx + 1}`"
                width="1600"
                height="900"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500 ease-out"
              />
            </div>

            <div class="px-4 py-3 flex items-center justify-between gap-3 border-t border-hairline-light dark:border-hairline-dark">
              <span class="text-xs sm:text-sm font-medium text-navy-800 dark:text-navy-200 truncate">
                {{ item.label || `Tampilan ${idx + 1}` }}
              </span>
              <span class="inline-flex items-center gap-1.5 text-[11px] font-mono text-navy-500 dark:text-navy-400 group-hover:text-navy-900 dark:group-hover:text-white shrink-0 transition-colors">
                <Maximize2 aria-hidden="true" class="w-3.5 h-3.5 stroke-[1.75]" />
                <span>Perbesar</span>
              </span>
            </div>
          </button>
        </div>
      </section>
    </FadeIn>

    <!-- 2. Ringkasan (Calm Single-Column Editorial Flow) -->
    <FadeIn :delay="80">
      <section class="pt-10 border-t border-hairline-light dark:border-hairline-dark space-y-8">
        <div class="space-y-1.5">
          <span class="font-mono text-xs uppercase tracking-caps text-navy-600 dark:text-navy-400 font-semibold block">
            [ Ringkasan ]
          </span>
          <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial [text-wrap:balance]">
            {{ project.kind === 'product' ? 'Gambaran Produk' : 'Gambaran Proyek' }}
          </h2>
        </div>

        <!-- Cocok untuk / Klien -->
        <div class="rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark px-5 py-4 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-4">
          <span class="font-mono text-[11px] uppercase tracking-caps text-navy-600 dark:text-navy-400 font-semibold shrink-0">
            {{ project.kind === 'custom' ? 'Klien & Pengguna' : 'Cocok untuk' }}
          </span>
          <p class="text-sm sm:text-base font-medium text-navy-900 dark:text-navy-100 leading-relaxed">
            {{ project.clientView.targetAudience }}
          </p>
        </div>

        <!-- Masalah & Solusi -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          <div class="pl-4 border-l-2 border-navy-300/70 dark:border-navy-700 space-y-2">
            <h3 class="text-sm font-bold text-navy-900 dark:text-navy-100">
              Tantangan di Lapangan
            </h3>
            <p class="text-sm sm:text-[15px] text-navy-700 dark:text-navy-300 leading-relaxed max-w-[60ch]">
              {{ project.clientView.problem }}
            </p>
          </div>

          <div class="pl-4 border-l-2 border-emerald-500/70 dark:border-emerald-400/60 space-y-2">
            <h3 class="text-sm font-bold text-emerald-800 dark:text-emerald-300">
              Pendekatan Solusi
            </h3>
            <p class="text-sm sm:text-[15px] text-navy-700 dark:text-navy-300 leading-relaxed max-w-[60ch]">
              {{ project.clientView.solution }}
            </p>
          </div>
        </div>

        <!-- Highlight Utama (2x2 Clean Cards) -->
        <div class="space-y-4">
          <h3 class="text-sm font-bold text-navy-900 dark:text-navy-100">
            Yang Bisa Dilakukan
          </h3>
          <ul class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <li
              v-for="benefit in project.clientView.keyBenefits"
              :key="benefit"
              class="p-5 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark flex items-start gap-3 text-sm text-navy-800 dark:text-navy-200 leading-relaxed"
            >
              <CheckCircle2 aria-hidden="true" class="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5 stroke-[1.75]" />
              <span>{{ benefit }}</span>
            </li>
          </ul>
        </div>
      </section>
    </FadeIn>

    <!-- 3. Modul Sistem (e.g. Jef Lee & Cynest) -->
    <FadeIn v-if="project.modules?.length" :delay="100">
      <section class="pt-10 border-t border-hairline-light dark:border-hairline-dark space-y-6">
        <div class="space-y-1.5">
          <span class="font-mono text-xs uppercase tracking-caps text-navy-600 dark:text-navy-400 font-semibold block">
            [ Modul ]
          </span>
          <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial [text-wrap:balance]">
            Modul Sistem
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            v-for="mod in project.modules"
            :key="mod.code"
            class="p-5 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-2.5"
          >
            <div class="flex items-center justify-between gap-2 text-[11px] font-mono">
              <span class="text-navy-600 dark:text-navy-400">{{ mod.code }}</span>
              <span
                :class="[
                  'px-2 py-0.5 rounded-full text-[10px] uppercase tracking-caps font-semibold whitespace-nowrap',
                  mod.status === 'Live Preview' || mod.status === 'Active'
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : mod.status === 'Panel Privat'
                      ? 'bg-navy-500/10 text-navy-700 dark:bg-navy-400/15 dark:text-navy-300'
                      : 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                ]"
              >
                {{ mod.status }}
              </span>
            </div>
            <h3 class="text-lg font-bold text-navy-900 dark:text-navy-50">
              {{ mod.title }}
            </h3>
            <p class="text-xs sm:text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
              {{ mod.description }}
            </p>
            <a
              v-if="mod.url"
              :href="mod.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 pt-1 min-h-[44px] py-2 -my-2 text-xs font-mono text-emerald-700 dark:text-emerald-400 underline underline-offset-4 [touch-action:manipulation]"
            >
              <span>{{ mod.urlLabel || 'Buka Tautan' }}</span>
              <ExternalLink aria-hidden="true" class="w-3 h-3 stroke-[1.5]" />
            </a>
          </div>
        </div>
      </section>
    </FadeIn>

    <!-- 4. Info Teknis (Secondary Strip + Collapsed-by-default <details>) -->
    <FadeIn :delay="110">
      <section class="pt-10 border-t border-hairline-light dark:border-hairline-dark space-y-5">
        <div class="space-y-1.5">
          <span class="font-mono text-xs uppercase tracking-caps text-navy-600 dark:text-navy-400 font-semibold block">
            [ Teknis ]
          </span>
          <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial [text-wrap:balance]">
            Teknologi &amp; Arsitektur
          </h2>
        </div>

        <!-- Compact Tech Stack Strip -->
        <div class="flex flex-wrap items-center gap-2">
          <span
            v-for="tech in project.techView.stack"
            :key="tech"
            class="px-2.5 py-1 rounded-md text-xs font-mono bg-surface-light dark:bg-surface-dark text-navy-800 dark:text-navy-200 border border-hairline-light dark:border-hairline-dark"
          >
            {{ tech }}
          </span>
        </div>

        <!-- Collapsed Technical Disclosure -->
        <details class="tech-details rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light/60 dark:bg-surface-dark/60 overflow-hidden">
          <summary class="tech-summary flex w-full items-center justify-between gap-3 min-h-[48px] px-5 py-3 text-xs font-mono font-semibold text-navy-800 dark:text-navy-200 hover:bg-navy-900/[0.03] dark:hover:bg-white/[0.03] transition-colors select-none [touch-action:manipulation]">
            <span class="inline-flex items-center gap-2.5">
              <ChevronDown aria-hidden="true" class="tech-chevron w-4 h-4 stroke-[1.75] shrink-0" />
              <span>Detail Arsitektur &amp; Catatan Teknis</span>
            </span>
            <span class="text-[11px] font-normal text-navy-500 dark:text-navy-400 shrink-0">
              <span class="tech-hint-closed">Buka</span>
              <span class="tech-hint-open">Tutup</span>
            </span>
          </summary>

          <div class="px-5 pb-5 pt-4 border-t border-hairline-light dark:border-hairline-dark space-y-5 max-w-3xl">
            <div class="space-y-1.5">
              <span class="font-mono text-[10px] uppercase tracking-caps text-navy-500 dark:text-navy-400 font-semibold block">
                Arsitektur
              </span>
              <p class="text-xs sm:text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
                {{ project.techView.architecture }}
              </p>
            </div>

            <div class="space-y-2">
              <span class="font-mono text-[10px] uppercase tracking-caps text-navy-500 dark:text-navy-400 font-semibold block">
                Catatan Teknis
              </span>
              <ul class="space-y-1.5 text-xs sm:text-sm text-navy-600 dark:text-navy-400">
                <li
                  v-for="point in project.techView.technicalHighlights"
                  :key="point"
                  class="flex items-start gap-2"
                >
                  <span aria-hidden="true" class="font-mono text-navy-400 select-none">―</span>
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>
          </div>
        </details>

        <!-- Legal Links (if any) -->
        <div
          v-if="project.legalLinks?.privacy || project.legalLinks?.terms"
          class="flex flex-wrap items-center gap-5 pt-1 text-xs font-mono text-navy-600 dark:text-navy-400"
        >
          <a
            v-if="project.legalLinks.privacy"
            :href="project.legalLinks.privacy"
            target="_blank"
            rel="noopener noreferrer"
            class="min-h-[44px] inline-flex items-center underline underline-offset-4 hover:text-navy-950 dark:hover:text-white transition-colors"
          >
            Privacy Policy
          </a>
          <a
            v-if="project.legalLinks.terms"
            :href="project.legalLinks.terms"
            target="_blank"
            rel="noopener noreferrer"
            class="min-h-[44px] inline-flex items-center underline underline-offset-4 hover:text-navy-950 dark:hover:text-white transition-colors"
          >
            Terms
          </a>
        </div>
      </section>
    </FadeIn>

    <!-- Consultation CTA -->
    <FadeIn :delay="120">
      <div class="rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div class="space-y-1.5 max-w-xl">
          <h3 class="text-lg sm:text-xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial [text-wrap:balance]">
            {{ project.kind === 'product' ? 'Butuh penyesuaian atau sistem serupa untuk usaha Anda?' : 'Ingin website atau sistem serupa untuk bisnis Anda?' }}
          </h3>
          <p class="text-xs sm:text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
            {{ project.kind === 'product' ? 'Selain produk siap pakai, Awanbeo juga membangun website dan sistem khusus yang disesuaikan dengan alur kerja Anda.' : 'Ceritakan kebutuhan usaha Anda lewat WhatsApp — tanpa perlu menyusun dokumen teknis yang rumit.' }}
          </p>
        </div>
        <a
          :href="waConsultUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="min-h-[44px] px-5 py-3 rounded-xl bg-navy-900 text-white hover:bg-navy-800 dark:bg-navy-100 dark:text-navy-950 dark:hover:bg-white transition-all text-xs sm:text-sm font-mono font-medium inline-flex items-center justify-center gap-2 shrink-0 [touch-action:manipulation]"
        >
          <span>Diskusi via WhatsApp</span>
          <ArrowUpRight aria-hidden="true" class="w-4 h-4 stroke-[1.5]" />
        </a>
      </div>
    </FadeIn>

    <!-- Prev / Next Navigation -->
    <nav class="pt-10 border-t border-hairline-light dark:border-hairline-dark grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
      <NuxtLink
        v-if="prevProject"
        :to="`/projects/${prevProject.id}`"
        class="p-4 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark hover:border-navy-400 dark:hover:border-navy-600 transition-colors flex items-center gap-3 [touch-action:manipulation]"
      >
        <ArrowLeft aria-hidden="true" class="w-4 h-4 stroke-[1.5] shrink-0 text-navy-400" />
        <div>
          <span class="block text-[10px] uppercase tracking-caps text-navy-500 dark:text-navy-400">Sebelumnya</span>
          <span class="text-sm font-sans font-semibold text-navy-900 dark:text-navy-100">{{ prevProject.title }}</span>
        </div>
      </NuxtLink>
      <div v-else></div>

      <NuxtLink
        v-if="nextProject"
        :to="`/projects/${nextProject.id}`"
        class="p-4 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark hover:border-navy-400 dark:hover:border-navy-600 transition-colors flex items-center justify-end text-right gap-3 [touch-action:manipulation]"
      >
        <div>
          <span class="block text-[10px] uppercase tracking-caps text-navy-500 dark:text-navy-400">Berikutnya</span>
          <span class="text-sm font-sans font-semibold text-navy-900 dark:text-navy-100">{{ nextProject.title }}</span>
        </div>
        <ArrowRight aria-hidden="true" class="w-4 h-4 stroke-[1.5] shrink-0 text-navy-400" />
      </NuxtLink>
    </nav>

    <!-- Native <dialog> Lightbox -->
    <dialog
      ref="lightboxDialog"
      closedby="any"
      :aria-label="`Pratinjau gambar ${project.title}`"
      class="lightbox-dialog m-auto bg-transparent p-3 sm:p-4 max-w-[96vw] max-h-[94vh] border-0 outline-none"
      @close="handleDialogClose"
    >
      <div v-if="activeImage" class="relative flex flex-col items-center gap-3">
        <div class="relative flex items-center justify-center">
          <button
            v-if="galleryScreenshots.length > 1"
            type="button"
            @click="prevImage"
            aria-label="Gambar sebelumnya"
            class="hidden sm:inline-flex mr-4 w-11 h-11 shrink-0 items-center justify-center rounded-full bg-navy-900/90 text-white hover:bg-navy-800 border border-navy-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors [touch-action:manipulation]"
          >
            <ChevronLeft aria-hidden="true" class="w-5 h-5 stroke-[1.5]" />
          </button>

          <img
            :src="activeImage.src"
            :alt="activeImage.label || `${project.title} screenshot ${activeImageIndex + 1}`"
            class="max-w-[94vw] sm:max-w-[80vw] max-h-[72vh] sm:max-h-[76vh] rounded-xl object-contain shadow-2xl"
          />

          <button
            v-if="galleryScreenshots.length > 1"
            type="button"
            @click="nextImage"
            aria-label="Gambar berikutnya"
            class="hidden sm:inline-flex ml-4 w-11 h-11 shrink-0 items-center justify-center rounded-full bg-navy-900/90 text-white hover:bg-navy-800 border border-navy-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors [touch-action:manipulation]"
          >
            <ChevronRight aria-hidden="true" class="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        <p
          v-if="activeImage.label"
          class="sm:hidden text-xs font-mono text-white/90 text-center px-2"
        >
          {{ activeImage.label }}
        </p>

        <div class="flex items-center gap-2 sm:gap-3 text-xs font-mono text-white/90 bg-navy-950/90 px-2.5 py-1.5 rounded-full border border-white/15">
          <button
            v-if="galleryScreenshots.length > 1"
            type="button"
            @click="prevImage"
            aria-label="Gambar sebelumnya"
            class="sm:hidden w-11 h-11 inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors [touch-action:manipulation]"
          >
            <ChevronLeft aria-hidden="true" class="w-5 h-5 stroke-[1.5]" />
          </button>

          <span v-if="activeImage.label" class="hidden sm:inline pl-2">
            {{ activeImage.label }}
          </span>
          <span class="text-white/70 px-1.5">
            {{ activeImageIndex + 1 }} / {{ galleryScreenshots.length }}
          </span>

          <button
            v-if="galleryScreenshots.length > 1"
            type="button"
            @click="nextImage"
            aria-label="Gambar berikutnya"
            class="sm:hidden w-11 h-11 inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors [touch-action:manipulation]"
          >
            <ChevronRight aria-hidden="true" class="w-5 h-5 stroke-[1.5]" />
          </button>

          <button
            type="button"
            autofocus
            @click="closeLightbox"
            aria-label="Tutup pratinjau"
            class="w-11 h-11 inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors [touch-action:manipulation]"
          >
            <X aria-hidden="true" class="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </dialog>

  </article>
</template>

<style scoped>
.tech-summary {
  list-style: none;
  cursor: pointer;
}

.tech-summary::-webkit-details-marker {
  display: none;
}

.tech-chevron {
  transform: rotate(-90deg);
}

.tech-details[open] .tech-chevron {
  transform: rotate(0deg);
}

.tech-hint-open {
  display: none;
}

.tech-details[open] .tech-hint-closed {
  display: none;
}

.tech-details[open] .tech-hint-open {
  display: inline;
}

.tech-details::details-content {
  interpolate-size: allow-keywords;
  overflow: clip;
  contain: layout;
}

.tech-details:not([open])::details-content {
  block-size: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .tech-chevron {
    transition: transform 0.2s ease;
  }

  .tech-details::details-content {
    transition: block-size 0.28s ease, content-visibility 0.28s ease allow-discrete;
  }
}

.lightbox-dialog[open] {
  display: flex;
  align-items: center;
  justify-content: center;
}

.lightbox-dialog::backdrop {
  background: rgba(11, 17, 26, 0.9);
  backdrop-filter: blur(4px);
}
</style>
