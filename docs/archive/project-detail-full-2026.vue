<script setup lang="ts">
import { ref, computed, nextTick, watch, onMounted, onUnmounted } from 'vue'
import { projects, getProjectById } from '~/data/projects'
import FadeIn from '~/components/common/FadeIn.vue'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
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

useHead(() => ({
  link: [
    { rel: 'canonical', href: `https://awanbeo.my.id/projects/${project.value?.id}` }
  ],
  script: project.value?.guide?.faq?.length
    ? [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            'mainEntity': project.value.guide.faq.map((item) => ({
              '@type': 'Question',
              'name': item.question,
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': item.answer
              }
            }))
          })
        }
      ]
    : []
}))

const coreFeatureSections = computed(() =>
  (project.value?.featureSections ?? []).filter((section) => section.group === 'core')
)
const masterFeatureSections = computed(() =>
  (project.value?.featureSections ?? []).filter((section) => section.group === 'master')
)

// Interactive Guide Walkthrough (for projects with step screenshots)
const hasGuideImages = computed(() =>
  Boolean(project.value?.guide?.steps.some((step) => step.images?.length))
)
const activeGuideStepIndex = ref(0)
const activeGuideSubImageIndex = ref(0)

const activeGuideStep = computed(
  () => project.value?.guide?.steps[activeGuideStepIndex.value] ?? null
)
const activeGuideStageImage = computed(
  () =>
    activeGuideStep.value?.images?.[activeGuideSubImageIndex.value] ??
    activeGuideStep.value?.images?.[0] ??
    null
)

const allProjectGuideImages = computed(() =>
  (project.value?.guide?.steps ?? []).flatMap((step) =>
    (step.images ?? []).map((img) => ({
      ...img,
      stepTitle: step.title,
      stepDescription: step.description
    }))
  )
)

const selectGuideStep = (index: number) => {
  activeGuideStepIndex.value = index
  activeGuideSubImageIndex.value = 0
}

watch(projectId, () => {
  activeImageIndex.value = 0
  activeGuideStepIndex.value = 0
  activeGuideSubImageIndex.value = 0
})

// Screenshot gallery & native <dialog> lightbox
const activeImageIndex = ref(0)
const activeImage = computed(
  () => project.value?.screenshots[activeImageIndex.value] || project.value?.banner || ''
)

const lightboxRef = ref<HTMLDialogElement | null>(null)
const lightboxMode = ref<'gallery' | 'guide'>('gallery')
const guideLightboxIndex = ref(0)

const lightboxCount = computed(() =>
  lightboxMode.value === 'guide'
    ? allProjectGuideImages.value.length
    : project.value?.screenshots.length || 0
)

const lightboxCurrentNumber = computed(() =>
  lightboxMode.value === 'guide' ? guideLightboxIndex.value + 1 : activeImageIndex.value + 1
)

const currentLightboxItem = computed(() => {
  if (lightboxMode.value === 'guide') {
    const item = allProjectGuideImages.value[guideLightboxIndex.value]
    return item
      ? {
          src: item.src,
          alt: item.alt,
          title: item.caption || item.stepTitle,
          subtitle: item.stepTitle,
          description: item.stepDescription
        }
      : null
  }
  return {
    src: activeImage.value,
    alt: `${project.value?.title} - Screenshot ${activeImageIndex.value + 1}`,
    title: `${project.value?.title} — ${project.value?.screenshots.length ? `Screenshot ${activeImageIndex.value + 1} / ${project.value.screenshots.length}` : 'Pratinjau'}`,
    subtitle: project.value?.category || '',
    description: ''
  }
})

const openLightbox = () => {
  lightboxMode.value = 'gallery'
  lightboxRef.value?.showModal()
}

const openGuideLightboxAtIndex = (index: number) => {
  const len = allProjectGuideImages.value.length
  if (!len || index < 0 || index >= len) return
  guideLightboxIndex.value = index
  lightboxMode.value = 'guide'
  lightboxRef.value?.showModal()
}

const openGuideImageLightbox = (src: string) => {
  const idx = allProjectGuideImages.value.findIndex((item) => item.src === src)
  openGuideLightboxAtIndex(idx >= 0 ? idx : 0)
}

const prevLightboxItem = () => {
  if (lightboxMode.value === 'guide') {
    const len = allProjectGuideImages.value.length
    if (!len) return
    guideLightboxIndex.value = (guideLightboxIndex.value - 1 + len) % len
  } else {
    const len = project.value?.screenshots.length || 0
    if (!len) return
    activeImageIndex.value = (activeImageIndex.value - 1 + len) % len
  }
}

const nextLightboxItem = () => {
  if (lightboxMode.value === 'guide') {
    const len = allProjectGuideImages.value.length
    if (!len) return
    guideLightboxIndex.value = (guideLightboxIndex.value + 1) % len
  } else {
    const len = project.value?.screenshots.length || 0
    if (!len) return
    activeImageIndex.value = (activeImageIndex.value + 1) % len
  }
}

const closeLightbox = () => {
  lightboxRef.value?.close()
}

const handleLightboxClose = () => {
  lightboxMode.value = 'gallery'
}

const handleLightboxKeydown = (e: KeyboardEvent) => {
  if (!lightboxRef.value?.open) return
  if (e.key === 'ArrowLeft') {
    e.preventDefault()
    prevLightboxItem()
  } else if (e.key === 'ArrowRight') {
    e.preventDefault()
    nextLightboxItem()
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

const jumpToGuide = async () => {
  activeTab.value = 'guide'
  await nextTick()
  document.getElementById('project-tabs')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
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
            class="inline-flex items-center gap-2 min-h-11 px-5 py-3 rounded-xl bg-navy-900 text-white hover:bg-navy-800 dark:bg-navy-100 dark:text-navy-950 dark:hover:bg-white transition-all font-semibold shadow-sm"
          >
            <span>{{ project.links.demoLabel || 'Buka Live Demo' }}</span>
            <ExternalLink class="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
          </a>

          <button
            v-if="project.guide"
            type="button"
            @click="jumpToGuide"
            class="inline-flex items-center gap-2 min-h-11 px-5 py-3 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-900 dark:text-navy-100 hover:border-navy-400 dark:hover:border-navy-600 transition-all font-semibold cursor-pointer"
          >
            <BookOpen class="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
            <span>Lihat Panduan</span>
          </button>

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
            <span>{{ project.links.docsLabel || 'Dokumentasi Lengkap' }}</span>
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
            <img :src="img" :alt="`Thumbnail ${idx + 1}`" class="w-full h-full object-cover object-top" />
          </button>
        </div>
      </section>
    </FadeIn>

    <!-- Accessible Tabs Navigation -->
    <section id="project-tabs" class="mt-12">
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

          <!-- Tautan Legal Resmi & Model Bisnis (jika tersedia) -->
          <div
            v-if="project.modelSummary"
            class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-2.5"
          >
            <span class="font-mono text-[11px] uppercase tracking-caps text-navy-500 dark:text-navy-400 font-bold block">
              [ Model Bisnis &amp; Privasi ]
            </span>
            <p class="text-sm text-navy-800 dark:text-navy-200 leading-relaxed">
              {{ project.modelSummary }}
            </p>
          </div>

          <!-- Daftar Fitur Lengkap Modular (jika tersedia) -->
          <div v-if="project.featureSections?.length" class="space-y-8 pt-2">
            <div class="space-y-1">
              <span class="font-mono text-[11px] uppercase tracking-caps text-navy-500 dark:text-navy-400 font-bold block">
                [ Daftar Fitur Lengkap ]
              </span>
              <h2 class="text-xl sm:text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
                Seluruh Modul &amp; Kemampuan Aplikasi
              </h2>
            </div>

            <div v-if="coreFeatureSections.length" class="grid grid-cols-1 md:grid-cols-2 gap-5">
              <article
                v-for="section in coreFeatureSections"
                :key="section.code"
                class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-4 shadow-sm"
              >
                <div class="flex items-center gap-3">
                  <span class="w-8 h-8 rounded-xl bg-navy-900 text-white dark:bg-navy-100 dark:text-navy-950 flex items-center justify-center font-mono font-bold text-xs shrink-0">
                    {{ section.code }}
                  </span>
                  <h3 class="text-base font-bold text-navy-900 dark:text-navy-50">
                    {{ section.title }}
                  </h3>
                </div>
                <ul class="space-y-2.5 text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
                  <li v-for="point in section.points" :key="point" class="flex items-start gap-2.5">
                    <CheckCircle2 class="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" aria-hidden="true" />
                    <span>{{ point }}</span>
                  </li>
                </ul>
              </article>
            </div>

            <div v-if="masterFeatureSections.length" class="space-y-4">
              <h3 class="text-lg font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
                E. Pengaturan &amp; Data Master (Tab <code class="font-mono text-base">Lainnya</code>)
              </h3>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <article
                  v-for="section in masterFeatureSections"
                  :key="section.code"
                  class="p-5 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3"
                >
                  <div class="flex items-center gap-2.5">
                    <span class="px-2 py-0.5 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark font-mono text-[11px] font-bold text-navy-800 dark:text-navy-200 shrink-0">
                      {{ section.code }}
                    </span>
                    <h4 class="font-bold text-sm text-navy-900 dark:text-navy-50">
                      {{ section.title }}
                    </h4>
                  </div>
                  <ul class="space-y-2 text-xs text-navy-600 dark:text-navy-400 leading-relaxed">
                    <li v-for="point in section.points" :key="point" class="flex items-start gap-2">
                      <span class="w-1.5 h-1.5 rounded-full bg-navy-400 dark:bg-navy-500 mt-1.5 shrink-0" aria-hidden="true"></span>
                      <span>{{ point }}</span>
                    </li>
                  </ul>
                </article>
              </div>
            </div>
          </div>

          <!-- Tautan Resmi & Legal (jika tersedia) -->
          <div
            v-if="project.legalLinks?.privacy || project.legalLinks?.terms || project.links.mirror"
            class="p-5 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark flex flex-wrap items-center justify-between gap-4 text-xs font-mono"
          >
            <span class="uppercase tracking-caps text-navy-500 dark:text-navy-400 font-bold">
              [ Tautan Resmi &amp; Legal ]
            </span>
            <div class="flex flex-wrap items-center gap-5">
              <a
                v-if="project.links.mirror"
                :href="project.links.mirror"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-navy-800 dark:text-navy-200 hover:text-navy-950 dark:hover:text-white underline underline-offset-4"
              >
                <span>{{ project.links.mirrorLabel || 'Mirror Aplikasi' }}</span>
                <ExternalLink class="w-3 h-3 stroke-[1.5]" aria-hidden="true" />
              </a>
              <a
                v-if="project.legalLinks?.privacy"
                :href="project.legalLinks.privacy"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-navy-800 dark:text-navy-200 hover:text-navy-950 dark:hover:text-white underline underline-offset-4"
              >
                <span>Kebijakan Privasi</span>
                <ExternalLink class="w-3 h-3 stroke-[1.5]" aria-hidden="true" />
              </a>
              <a
                v-if="project.legalLinks?.terms"
                :href="project.legalLinks.terms"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-navy-800 dark:text-navy-200 hover:text-navy-950 dark:hover:text-white underline underline-offset-4"
              >
                <span>Syarat &amp; Ketentuan</span>
                <ExternalLink class="w-3 h-3 stroke-[1.5]" aria-hidden="true" />
              </a>
            </div>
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

            <!-- Step-by-Step Guide: Interactive Split-Stage if steps include screenshots, else standard cards -->
            <div class="space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <h2 class="text-lg font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
                  Langkah Penggunaan
                </h2>
                <span
                  v-if="hasGuideImages && project.guide.steps.length"
                  class="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-surface-light dark:bg-surface-dark border border-hairline-light dark:border-hairline-dark text-navy-700 dark:text-navy-300"
                >
                  Langkah {{ activeGuideStepIndex + 1 }} / {{ project.guide.steps.length }}
                </span>
              </div>

              <!-- Mode Walkthrough Interaktif -->
              <div
                v-if="hasGuideImages && activeGuideStep"
                class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div class="lg:col-span-6 space-y-3">
                  <div
                    v-for="(step, sIdx) in project.guide.steps"
                    :key="sIdx"
                    :class="[
                      'rounded-2xl border transition-colors motion-reduce:transition-none',
                      activeGuideStepIndex === sIdx
                        ? 'border-navy-900/40 dark:border-navy-200/40 bg-surface-light dark:bg-surface-dark shadow-sm'
                        : 'border-hairline-light dark:border-hairline-dark bg-surface-light/70 dark:bg-surface-dark/60 hover:border-navy-400/50'
                    ]"
                  >
                    <button
                      type="button"
                      @click="selectGuideStep(sIdx)"
                      :aria-expanded="activeGuideStepIndex === sIdx"
                      class="w-full min-h-14 px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer rounded-2xl focus-visible:ring-2 focus-visible:ring-navy-600"
                    >
                      <span class="font-bold text-sm sm:text-base text-navy-900 dark:text-navy-50">
                        {{ step.title }}
                      </span>
                      <span
                        v-if="(step.images?.length || 0) > 1"
                        class="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark text-navy-600 dark:text-navy-300 shrink-0"
                      >
                        {{ step.images?.length }} layar
                      </span>
                    </button>

                    <div
                      v-if="activeGuideStepIndex === sIdx"
                      class="px-5 pb-5 pt-2 space-y-3 border-t border-hairline-light/70 dark:border-hairline-dark/70"
                    >
                      <p class="pt-2 text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
                        {{ step.description }}
                      </p>
                      <div
                        v-if="step.callouts?.length"
                        class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1"
                      >
                        <div
                          v-for="callout in step.callouts"
                          :key="callout.label"
                          class="p-3.5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark space-y-1"
                        >
                          <span class="font-mono text-[11px] uppercase tracking-caps text-navy-700 dark:text-navy-300 font-bold block">
                            {{ callout.label }}
                          </span>
                          <p class="text-xs text-navy-600 dark:text-navy-400 leading-relaxed">
                            {{ callout.text }}
                          </p>
                        </div>
                      </div>
                      <p
                        v-if="step.tips"
                        class="pt-2 text-xs font-mono text-navy-500 dark:text-navy-400 border-t border-hairline-light dark:border-hairline-dark"
                      >
                        Tips: {{ step.tips }}
                      </p>
                      <div v-if="(step.images?.length || 0) > 1" class="flex flex-wrap gap-2 pt-1">
                        <button
                          v-for="(img, imgIdx) in step.images"
                          :key="img.src"
                          type="button"
                          @click="activeGuideSubImageIndex = imgIdx"
                          :aria-pressed="activeGuideSubImageIndex === imgIdx"
                          :class="[
                            'min-h-10 px-3 py-1.5 rounded-xl text-xs font-mono border cursor-pointer transition-colors motion-reduce:transition-none',
                            activeGuideSubImageIndex === imgIdx
                              ? 'bg-navy-900 text-white border-navy-900 dark:bg-navy-100 dark:text-navy-950 dark:border-navy-100 font-semibold'
                              : 'bg-canvas-light dark:bg-canvas-dark text-navy-700 dark:text-navy-300 border-hairline-light dark:border-hairline-dark'
                          ]"
                        >
                          {{ img.shortLabel || img.caption?.split(':')[0] || `Layar ${imgIdx + 1}` }}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div class="pt-2 flex items-center justify-between gap-3 text-xs font-mono">
                    <button
                      type="button"
                      @click="selectGuideStep(Math.max(0, activeGuideStepIndex - 1))"
                      :disabled="activeGuideStepIndex === 0"
                      class="inline-flex items-center gap-1.5 min-h-11 px-4 py-2.5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-800 dark:text-navy-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors motion-reduce:transition-none"
                    >
                      <ChevronLeft class="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                      <span>Sebelumnya</span>
                    </button>
                    <button
                      type="button"
                      @click="selectGuideStep(Math.min(project.guide.steps.length - 1, activeGuideStepIndex + 1))"
                      :disabled="activeGuideStepIndex === project.guide.steps.length - 1"
                      class="inline-flex items-center gap-1.5 min-h-11 px-4 py-2.5 rounded-xl bg-navy-900 text-white hover:bg-navy-800 dark:bg-navy-100 dark:text-navy-950 dark:hover:bg-white font-semibold disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors motion-reduce:transition-none"
                    >
                      <span>Berikutnya</span>
                      <ChevronRight class="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <!-- Panggung Pratinjau HP Sticky -->
                <div class="lg:col-span-6 lg:sticky lg:top-28">
                  <div
                    v-if="activeGuideStageImage"
                    class="rounded-3xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark p-6 sm:p-8 shadow-sm space-y-5"
                  >
                    <div class="flex flex-wrap items-center justify-between gap-3">
                      <span class="font-mono text-xs font-semibold text-navy-800 dark:text-navy-200">
                        {{ activeGuideStageImage.shortLabel || activeGuideStep.title }}
                      </span>
                      <button
                        type="button"
                        @click="openGuideImageLightbox(activeGuideStageImage.src)"
                        class="inline-flex items-center gap-1.5 min-h-10 px-3 py-1.5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark text-navy-800 dark:text-navy-200 hover:border-navy-400 text-xs font-mono font-semibold cursor-pointer transition-colors motion-reduce:transition-none"
                      >
                        <Maximize2 class="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                        <span>Perbesar</span>
                      </button>
                    </div>

                    <div
                      v-if="(activeGuideStep.images?.length || 0) > 1"
                      role="group"
                      aria-label="Pilih tampilan layar langkah ini"
                      class="flex flex-wrap justify-center gap-2"
                    >
                      <button
                        v-for="(img, imgIdx) in activeGuideStep.images"
                        :key="img.src"
                        type="button"
                        @click="activeGuideSubImageIndex = imgIdx"
                        :aria-pressed="activeGuideSubImageIndex === imgIdx"
                        :class="[
                          'min-h-10 px-3 py-1.5 rounded-xl text-xs font-mono border cursor-pointer transition-colors motion-reduce:transition-none',
                          activeGuideSubImageIndex === imgIdx
                            ? 'bg-navy-900 text-white border-navy-900 dark:bg-navy-100 dark:text-navy-950 dark:border-navy-100 font-semibold'
                            : 'bg-canvas-light dark:bg-canvas-dark text-navy-700 dark:text-navy-300 border-hairline-light dark:border-hairline-dark hover:border-navy-400'
                        ]"
                      >
                        {{ img.shortLabel || img.caption?.split(':')[0] || `Layar ${imgIdx + 1}` }}
                      </button>
                    </div>

                    <div class="flex justify-center py-1">
                      <button
                        type="button"
                        @click="openGuideImageLightbox(activeGuideStageImage.src)"
                        :aria-label="`Perbesar pratinjau ${activeGuideStageImage.caption || activeGuideStep.title}`"
                        class="group relative w-[216px] sm:w-[240px] rounded-[34px] p-2 bg-navy-950 dark:bg-navy-900 ring-1 ring-white/15 shadow-2xl hover:-translate-y-0.5 transition-transform motion-reduce:transition-none cursor-pointer"
                      >
                        <div class="w-16 h-1 rounded-full bg-white/15 mx-auto mb-1.5" aria-hidden="true"></div>
                        <div class="relative overflow-hidden rounded-[26px] bg-white aspect-[390/844]">
                          <img
                            :src="activeGuideStageImage.src"
                            :alt="activeGuideStageImage.alt"
                            width="560"
                            height="1212"
                            class="w-full h-full object-cover"
                          />
                        </div>
                      </button>
                    </div>

                    <p
                      v-if="activeGuideStageImage.caption"
                      class="text-xs font-mono text-navy-600 dark:text-navy-400 text-center max-w-sm mx-auto leading-relaxed"
                    >
                      {{ activeGuideStageImage.caption }}
                    </p>

                    <div
                      v-if="allProjectGuideImages.length > 1"
                      class="flex items-center justify-center gap-1.5 pt-1"
                      role="group"
                      aria-label="Lompat cepat ke layar panduan"
                    >
                      <button
                        v-for="(img, gIdx) in allProjectGuideImages"
                        :key="img.src"
                        type="button"
                        @click="openGuideLightboxAtIndex(gIdx)"
                        :aria-label="`Buka layar ${gIdx + 1}: ${img.shortLabel || img.caption || img.stepTitle}`"
                        :class="[
                          'h-2 rounded-full cursor-pointer transition-all motion-reduce:transition-none',
                          img.src === activeGuideStageImage.src
                            ? 'w-7 bg-navy-900 dark:bg-navy-100'
                            : 'w-2 bg-navy-300 dark:bg-navy-700 hover:bg-navy-500'
                        ]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <!-- Mode Kartu Standar (Proyek tanpa screenshot langkah) -->
              <div v-else class="space-y-4">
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

            <!-- FAQ Section (Modern Web Guidance Accordion) -->
            <section v-if="project.guide.faq?.length" class="space-y-4 pt-4" aria-labelledby="project-faq-heading">
              <h2 id="project-faq-heading" class="text-lg font-bold text-navy-900 dark:text-navy-50 tracking-editorial flex items-center gap-2">
                <HelpCircle class="w-5 h-5 text-navy-500" aria-hidden="true" />
                <span>Pertanyaan Umum (FAQ)</span>
              </h2>
              <div class="space-y-3">
                <details
                  v-for="item in project.guide.faq"
                  :key="item.question"
                  class="project-faq-item rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark"
                >
                  <summary class="project-faq-summary cursor-pointer select-none px-5 py-4 font-semibold text-sm text-navy-900 dark:text-navy-100">
                    <span>{{ item.question }}</span>
                  </summary>
                  <div class="px-5 pb-5 pt-3 border-t border-hairline-light dark:border-hairline-dark text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
                    {{ item.answer }}
                  </div>
                </details>
              </div>
            </section>

            <!-- Tautan Legal Resmi di Tab Panduan (jika tersedia) -->
            <div
              v-if="project.legalLinks?.privacy || project.legalLinks?.terms"
              class="p-5 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark flex flex-wrap items-center justify-between gap-4 text-xs font-mono"
            >
              <span class="uppercase tracking-caps text-navy-500 dark:text-navy-400 font-bold">
                [ Dokumen Legal ]
              </span>
              <div class="flex flex-wrap items-center gap-5">
                <a
                  v-if="project.legalLinks?.privacy"
                  :href="project.legalLinks.privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 text-navy-800 dark:text-navy-200 hover:text-navy-950 dark:hover:text-white underline underline-offset-4"
                >
                  <span>Kebijakan Privasi</span>
                  <ExternalLink class="w-3 h-3 stroke-[1.5]" />
                </a>
                <a
                  v-if="project.legalLinks?.terms"
                  :href="project.legalLinks.terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 text-navy-800 dark:text-navy-200 hover:text-navy-950 dark:hover:text-white underline underline-offset-4"
                >
                  <span>Syarat &amp; Ketentuan</span>
                  <ExternalLink class="w-3 h-3 stroke-[1.5]" />
                </a>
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

    <!-- Native <dialog> Lightbox Modal (modern-web-guidance + ui-ux-pro-max) -->
    <dialog
      ref="lightboxRef"
      aria-labelledby="lightbox-title"
      closedby="any"
      @close="handleLightboxClose"
      :class="[
        'm-auto max-h-[92dvh] overflow-hidden rounded-3xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-900 dark:text-navy-100 p-0 shadow-2xl backdrop:bg-navy-950/90 backdrop:backdrop-blur-md',
        lightboxMode === 'guide' ? 'project-lightbox-split w-[min(94vw,52rem)]' : 'project-lightbox w-[min(94vw,64rem)]'
      ]"
    >
      <!-- Split-View Mode untuk Screenshot Panduan Portrait -->
      <template v-if="lightboxMode === 'guide'">
        <div class="relative md:w-[56%] bg-navy-950 flex items-center justify-center p-4 sm:p-6 min-h-0">
          <button
            v-if="lightboxCount > 1"
            type="button"
            @click="prevLightboxItem"
            aria-label="Layar sebelumnya"
            class="absolute left-3 top-1/2 -translate-y-1/2 min-h-11 min-w-11 rounded-full bg-navy-900/85 hover:bg-navy-800 text-white border border-white/15 flex items-center justify-center cursor-pointer transition-colors motion-reduce:transition-none"
          >
            <ChevronLeft class="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          </button>

          <img
            v-if="currentLightboxItem"
            :src="currentLightboxItem.src"
            :alt="currentLightboxItem.alt"
            class="max-h-[50dvh] md:max-h-[78dvh] max-w-full w-auto h-auto object-contain rounded-2xl shadow-2xl ring-1 ring-white/10"
          />

          <button
            v-if="lightboxCount > 1"
            type="button"
            @click="nextLightboxItem"
            aria-label="Layar berikutnya"
            class="absolute right-3 top-1/2 -translate-y-1/2 min-h-11 min-w-11 rounded-full bg-navy-900/85 hover:bg-navy-800 text-white border border-white/15 flex items-center justify-center cursor-pointer transition-colors motion-reduce:transition-none"
          >
            <ChevronRight class="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>

        <div class="md:w-[44%] flex flex-col justify-between gap-4 p-5 sm:p-6 border-t md:border-t-0 md:border-l border-hairline-light dark:border-hairline-dark overflow-y-auto">
          <div class="space-y-4">
            <div class="flex items-start justify-between gap-3">
              <div class="space-y-1 min-w-0">
                <span v-if="currentLightboxItem?.subtitle" class="block text-[11px] font-mono uppercase tracking-caps text-navy-500 dark:text-navy-400 font-semibold">
                  {{ currentLightboxItem.subtitle }}
                </span>
                <span class="block text-xs font-mono text-navy-500 dark:text-navy-400">
                  Layar {{ lightboxCurrentNumber }} dari {{ lightboxCount }}
                </span>
              </div>
              <button
                type="button"
                autofocus
                @click="closeLightbox"
                aria-label="Tutup pratinjau"
                class="min-h-11 min-w-11 rounded-xl border border-hairline-light dark:border-hairline-dark text-navy-600 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white hover:border-navy-400 flex items-center justify-center cursor-pointer transition-colors motion-reduce:transition-none shrink-0"
              >
                <X class="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </button>
            </div>

            <div v-if="currentLightboxItem" class="space-y-2">
              <h2 id="lightbox-title" class="text-base sm:text-lg font-bold text-navy-900 dark:text-navy-50 leading-snug">
                {{ currentLightboxItem.title }}
              </h2>
              <p v-if="currentLightboxItem.description" class="text-xs sm:text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
                {{ currentLightboxItem.description }}
              </p>
            </div>
          </div>

          <div class="space-y-3 pt-3 border-t border-hairline-light dark:border-hairline-dark">
            <div
              v-if="allProjectGuideImages.length > 1"
              class="grid grid-cols-7 gap-1.5"
              role="group"
              aria-label="Pilih layar pratinjau"
            >
              <button
                v-for="(img, idx) in allProjectGuideImages"
                :key="img.src"
                type="button"
                @click="openGuideLightboxAtIndex(idx)"
                :aria-label="`Tampilkan layar ${idx + 1}: ${img.shortLabel || img.caption || img.stepTitle}`"
                :class="[
                  'aspect-[390/844] rounded-lg overflow-hidden border transition-all motion-reduce:transition-none cursor-pointer',
                  guideLightboxIndex === idx
                    ? 'ring-2 ring-navy-900 dark:ring-navy-100 border-navy-900 dark:border-navy-100 opacity-100'
                    : 'border-hairline-light dark:border-hairline-dark opacity-55 hover:opacity-100'
                ]"
              >
                <img :src="img.src" :alt="img.shortLabel || img.alt" class="w-full h-full object-cover object-top" />
              </button>
            </div>

            <div class="flex items-center justify-between gap-2 text-xs font-mono">
              <button
                type="button"
                @click="prevLightboxItem"
                class="inline-flex items-center gap-1 min-h-11 px-3 py-2 rounded-xl border border-hairline-light dark:border-hairline-dark text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white hover:border-navy-400 cursor-pointer transition-colors motion-reduce:transition-none"
              >
                <ChevronLeft class="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>
              <span class="hidden sm:inline text-[11px] text-navy-500 dark:text-navy-400">
                ← → · Esc
              </span>
              <button
                type="button"
                @click="nextLightboxItem"
                class="inline-flex items-center gap-1 min-h-11 px-3 py-2 rounded-xl border border-hairline-light dark:border-hairline-dark text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white hover:border-navy-400 cursor-pointer transition-colors motion-reduce:transition-none"
              >
                <span>Berikutnya</span>
                <ChevronRight class="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </template>

      <!-- Standard Mode untuk Galeri Utama Proyek -->
      <template v-else>
        <div class="shrink-0 flex items-center justify-between gap-3 px-5 py-4 border-b border-hairline-light dark:border-hairline-dark">
          <div class="min-w-0">
            <span
              v-if="currentLightboxItem?.subtitle"
              class="block text-[10px] font-mono uppercase tracking-caps text-navy-500 dark:text-navy-400 truncate"
            >
              {{ currentLightboxItem.subtitle }}
            </span>
            <h2 id="lightbox-title" class="text-xs sm:text-sm font-mono font-semibold truncate">
              {{ currentLightboxItem?.title }}
            </h2>
          </div>
          <button
            type="button"
            autofocus
            @click="closeLightbox"
            aria-label="Tutup pratinjau"
            class="min-h-11 min-w-11 rounded-xl border border-hairline-light dark:border-hairline-dark text-navy-500 hover:text-navy-900 dark:hover:text-white hover:border-navy-400 flex items-center justify-center cursor-pointer transition-colors motion-reduce:transition-none shrink-0"
          >
            <X class="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>

        <div class="relative flex-1 min-h-0 bg-navy-950 flex items-center justify-center p-4 sm:p-6">
          <button
            v-if="lightboxCount > 1"
            type="button"
            @click="prevLightboxItem"
            aria-label="Pratinjau sebelumnya"
            class="absolute left-3 top-1/2 -translate-y-1/2 min-h-11 min-w-11 rounded-full bg-navy-900/85 hover:bg-navy-800 text-white border border-white/15 flex items-center justify-center cursor-pointer transition-colors motion-reduce:transition-none"
          >
            <ChevronLeft class="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          </button>

          <img
            v-if="currentLightboxItem"
            :src="currentLightboxItem.src"
            :alt="currentLightboxItem.alt"
            class="max-h-[68dvh] max-w-full w-auto h-auto object-contain rounded-xl shadow-2xl"
          />

          <button
            v-if="lightboxCount > 1"
            type="button"
            @click="nextLightboxItem"
            aria-label="Pratinjau berikutnya"
            class="absolute right-3 top-1/2 -translate-y-1/2 min-h-11 min-w-11 rounded-full bg-navy-900/85 hover:bg-navy-800 text-white border border-white/15 flex items-center justify-center cursor-pointer transition-colors motion-reduce:transition-none"
          >
            <ChevronRight class="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>

        <div
          v-if="lightboxCount > 1"
          class="shrink-0 flex items-center justify-between gap-3 px-5 py-3 border-t border-hairline-light dark:border-hairline-dark text-xs font-mono"
        >
          <button
            type="button"
            @click="prevLightboxItem"
            class="inline-flex items-center gap-1 min-h-11 px-3 py-2 rounded-xl border border-hairline-light dark:border-hairline-dark text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white hover:border-navy-400 cursor-pointer transition-colors motion-reduce:transition-none"
          >
            <ChevronLeft class="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
            <span>Sebelumnya</span>
          </button>
          <span class="text-navy-500 dark:text-navy-400">
            {{ lightboxCurrentNumber }} / {{ lightboxCount }}
          </span>
          <button
            type="button"
            @click="nextLightboxItem"
            class="inline-flex items-center gap-1 min-h-11 px-3 py-2 rounded-xl border border-hairline-light dark:border-hairline-dark text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white hover:border-navy-400 cursor-pointer transition-colors motion-reduce:transition-none"
          >
            <span>Berikutnya</span>
            <ChevronRight class="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>
      </template>
    </dialog>
  </div>
</template>

<style scoped>
.project-lightbox[open] {
  display: flex;
  flex-direction: column;
}

.project-lightbox-split[open] {
  display: flex;
  flex-direction: column;
}

@media (min-width: 768px) {
  .project-lightbox-split[open] {
    flex-direction: row;
  }
}

.project-faq-summary {
  list-style: none;
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.project-faq-summary::-webkit-details-marker {
  display: none;
}

.project-faq-summary::before {
  content: '';
  inline-size: 0.55rem;
  block-size: 0.55rem;
  flex-shrink: 0;
  border-inline-end: 2px solid currentColor;
  border-block-end: 2px solid currentColor;
  transform: rotate(-45deg);
  margin-inline-end: 0.15rem;
}

.project-faq-item[open] > .project-faq-summary::before {
  transform: rotate(45deg);
}

.project-faq-item::details-content {
  interpolate-size: allow-keywords;
  overflow: clip;
  contain: layout;
}

.project-faq-item:not([open])::details-content {
  block-size: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .project-faq-summary::before {
    transition: transform 0.2s ease-out;
  }

  .project-faq-item::details-content {
    transition: block-size 0.28s ease-in-out, content-visibility 0.28s allow-discrete;
  }
}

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
