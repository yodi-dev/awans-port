<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { projects, projectKindMeta, getProjectById } from '~/data/projects'
import FadeIn from '~/components/common/FadeIn.vue'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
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

// Lightbox & Gallery (exclude hero banner so it isn't duplicated alone)
const galleryScreenshots = computed(() =>
  (project.value?.screenshots ?? []).filter((src) => src !== project.value?.banner)
)

const isLightboxOpen = ref(false)
const activeImageIndex = ref(0)

const openLightbox = (index: number) => {
  activeImageIndex.value = index
  isLightboxOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  isLightboxOpen.value = false
  document.body.style.overflow = ''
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
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowRight') nextImage()
  if (e.key === 'ArrowLeft') prevImage()
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <article v-if="project" class="pt-8 pb-16 md:pt-10 md:pb-20 max-w-5xl mx-auto px-6 space-y-10">

    <!-- Back Navigation -->
    <div class="flex items-center justify-between gap-4 text-xs font-mono pb-5 border-b border-hairline-light dark:border-hairline-dark">
      <NuxtLink
        :to="backTo"
        class="inline-flex items-center gap-1.5 py-2 -my-2 whitespace-nowrap shrink-0 text-navy-600 dark:text-navy-400 hover:text-navy-950 dark:hover:text-white transition-colors"
      >
        <ArrowLeft class="w-3.5 h-3.5 stroke-[1.5]" />
        <span>{{ backLabel }}</span>
      </NuxtLink>
      <span class="text-navy-500/80 dark:text-navy-500 uppercase tracking-caps whitespace-nowrap">
        <span class="sm:hidden">{{ projectKindMeta[project.kind].shortLabel }}</span>
        <span class="hidden sm:inline">{{ projectKindMeta[project.kind].label }}</span>
        · {{ project.year }}
      </span>
    </div>

    <!-- Header -->
    <FadeIn>
      <header class="space-y-6">
        <div class="flex flex-wrap items-center gap-2.5 text-xs font-mono">
          <span
            :class="[
              'px-2.5 py-1 rounded-full text-[10px] uppercase tracking-caps font-semibold',
              project.status === 'Segera Hadir'
                ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
            ]"
          >
            {{ project.status }}
          </span>
          <span class="text-navy-500 dark:text-navy-400">{{ project.badge }}</span>
        </div>

        <h1 class="text-3xl sm:text-5xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial leading-[1.12] [text-wrap:balance]">
          {{ project.title }}
          <span
            v-if="project.kind === 'product'"
            class="block sm:inline text-base sm:text-xl font-mono font-normal text-navy-500 dark:text-navy-400 sm:ml-2 mt-1 sm:mt-0"
          >
            by Awanbeo
          </span>
        </h1>

        <p class="text-base sm:text-lg text-navy-700/85 dark:text-navy-300/85 leading-relaxed max-w-3xl">
          {{ project.subtitle }}
        </p>

        <!-- Primary Links -->
        <div class="flex flex-wrap items-center gap-3 sm:gap-4 pt-2 text-xs font-mono">
          <a
            v-if="project.links.demo"
            :href="project.links.demo"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 flex-1 sm:flex-none min-h-[44px] px-5 py-2.5 rounded-xl border border-transparent bg-navy-900 text-white hover:bg-navy-800 dark:bg-navy-100 dark:text-navy-950 dark:hover:bg-white transition-colors font-medium whitespace-nowrap"
          >
            <span>{{ project.links.demoLabel || 'Buka Live Demo' }}</span>
            <ExternalLink class="w-3.5 h-3.5 stroke-[1.5]" />
          </a>

          <a
            v-if="project.links.mirror"
            :href="project.links.mirror"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-1.5 flex-1 sm:flex-none min-h-[44px] px-4 py-2.5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-700 dark:text-navy-300 hover:border-navy-400 dark:hover:border-navy-600 transition-colors whitespace-nowrap"
          >
            <span>{{ project.links.mirrorLabel || 'Mirror' }}</span>
            <ArrowUpRight class="w-3.5 h-3.5 stroke-[1.5]" />
          </a>

          <NuxtLink
            v-if="project.links.docs"
            :to="project.links.docs"
            class="inline-flex items-center justify-center gap-1.5 flex-1 sm:flex-none min-h-[44px] px-4 py-2.5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-700 dark:text-navy-300 hover:border-navy-400 dark:hover:border-navy-600 transition-colors whitespace-nowrap"
          >
            <span>{{ project.links.docsLabel || 'Dokumentasi' }}</span>
            <ArrowUpRight class="w-3.5 h-3.5 stroke-[1.5]" />
          </NuxtLink>

          <a
            v-if="project.links.github"
            :href="project.links.github"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 py-2 -my-2 text-navy-600 dark:text-navy-400 hover:text-navy-950 dark:hover:text-white transition-colors"
          >
            <IconGithub class="w-4 h-4" />
            <span class="underline underline-offset-4">GitHub</span>
          </a>
        </div>
      </header>
    </FadeIn>

    <!-- Main Banner -->
    <FadeIn v-if="project.banner" :delay="80">
      <div class="rounded-2xl overflow-hidden border border-hairline-light dark:border-hairline-dark bg-navy-950 shadow-sm aspect-[1200/630]">
        <img
          :src="project.banner"
          :alt="project.title"
          class="w-full h-full object-cover"
        />
      </div>
    </FadeIn>

    <!-- Showcase Summary: Problem -> Solution -> Benefits & Tech -->
    <FadeIn :delay="100">
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-4">
        <!-- Left: Value & Impact -->
        <div class="lg:col-span-7 space-y-8">
          <div class="space-y-2">
            <span class="font-mono text-[11px] uppercase tracking-caps text-navy-500 dark:text-navy-400 font-semibold">
              Untuk Siapa
            </span>
            <p class="text-sm sm:text-base text-navy-900 dark:text-navy-100 leading-relaxed">
              {{ project.clientView.targetAudience }}
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="p-5 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-2">
              <span class="font-mono text-[10px] uppercase tracking-caps text-navy-500 dark:text-navy-400 font-semibold">
                Masalah
              </span>
              <p class="text-xs sm:text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
                {{ project.clientView.problem }}
              </p>
            </div>
            <div class="p-5 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-2">
              <span class="font-mono text-[10px] uppercase tracking-caps text-navy-500 dark:text-navy-400 font-semibold">
                Solusi
              </span>
              <p class="text-xs sm:text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
                {{ project.clientView.solution }}
              </p>
            </div>
          </div>

          <div class="space-y-3">
            <span class="font-mono text-[11px] uppercase tracking-caps text-navy-500 dark:text-navy-400 font-semibold block">
              Highlight Utama
            </span>
            <ul class="space-y-2.5 text-sm text-navy-800 dark:text-navy-200">
              <li
                v-for="benefit in project.clientView.keyBenefits"
                :key="benefit"
                class="flex items-start gap-2.5"
              >
                <CheckCircle2 class="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5 stroke-[1.75]" />
                <span>{{ benefit }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Right: Technical Specs -->
        <aside class="lg:col-span-5 space-y-6">
          <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-5">
            <div class="space-y-2.5">
              <span class="font-mono text-[10px] uppercase tracking-caps text-navy-500 dark:text-navy-400 font-semibold block">
                Tech Stack
              </span>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="tech in project.techView.stack"
                  :key="tech"
                  class="px-2.5 py-1 rounded-md text-xs font-mono bg-canvas-light dark:bg-canvas-dark text-navy-800 dark:text-navy-200 border border-hairline-light dark:border-hairline-dark"
                >
                  {{ tech }}
                </span>
              </div>
            </div>

            <div class="space-y-2 pt-4 border-t border-hairline-light dark:border-hairline-dark">
              <span class="font-mono text-[10px] uppercase tracking-caps text-navy-500 dark:text-navy-400 font-semibold block">
                Arsitektur
              </span>
              <p class="text-xs font-mono text-navy-700 dark:text-navy-300 leading-relaxed">
                {{ project.techView.architecture }}
              </p>
            </div>

            <div class="space-y-2 pt-4 border-t border-hairline-light dark:border-hairline-dark">
              <span class="font-mono text-[10px] uppercase tracking-caps text-navy-500 dark:text-navy-400 font-semibold block">
                Catatan Teknis
              </span>
              <ul class="space-y-1.5 text-xs text-navy-600 dark:text-navy-400">
                <li
                  v-for="point in project.techView.technicalHighlights"
                  :key="point"
                  class="flex items-start gap-2"
                >
                  <span class="font-mono text-navy-400 select-none">―</span>
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>

            <!-- Legal links if any (e.g. Cataty) -->
            <div
              v-if="project.legalLinks?.privacy || project.legalLinks?.terms"
              class="pt-4 border-t border-hairline-light dark:border-hairline-dark flex flex-wrap gap-4 text-[11px] font-mono text-navy-500 dark:text-navy-400"
            >
              <a
                v-if="project.legalLinks.privacy"
                :href="project.legalLinks.privacy"
                target="_blank"
                rel="noopener noreferrer"
                class="underline underline-offset-4 hover:text-navy-900 dark:hover:text-white"
              >
                Privacy Policy
              </a>
              <a
                v-if="project.legalLinks.terms"
                :href="project.legalLinks.terms"
                target="_blank"
                rel="noopener noreferrer"
                class="underline underline-offset-4 hover:text-navy-900 dark:hover:text-white"
              >
                Terms
              </a>
            </div>
          </div>

          <!-- Note for Digital Products -->
          <div
            v-if="project.kind === 'product'"
            class="p-5 rounded-2xl border border-dashed border-hairline-light dark:border-hairline-dark text-xs text-navy-600 dark:text-navy-400 leading-relaxed"
          >
            Halaman ini adalah ringkasan showcase di <strong>Awanbeo Web Studio</strong>. Panduan penggunaan lengkap, FAQ, dan pembaruan rilis disiapkan di website khusus produk masing-masing.
          </div>
        </aside>
      </section>
    </FadeIn>

    <!-- Modules (e.g. Jef Lee Public Web + Admin Dashboard) -->
    <FadeIn v-if="project.modules?.length" :delay="110">
      <section class="pt-10 border-t border-hairline-light dark:border-hairline-dark space-y-6">
        <span class="font-mono text-xs uppercase tracking-caps text-navy-500/80 dark:text-navy-400 font-semibold block">
          [ Modul Sistem ]
        </span>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            v-for="mod in project.modules"
            :key="mod.code"
            class="p-5 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-2.5"
          >
            <div class="flex items-center justify-between gap-2 text-[11px] font-mono">
              <span class="text-navy-500 dark:text-navy-400">{{ mod.code }}</span>
              <span
                :class="[
                  'px-2 py-0.5 rounded-full text-[10px] uppercase tracking-caps font-semibold',
                  mod.status === 'Live Preview' || mod.status === 'Active'
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                ]"
              >
                {{ mod.status }}
              </span>
            </div>
            <h2 class="text-lg font-bold text-navy-900 dark:text-navy-50">
              {{ mod.title }}
            </h2>
            <p class="text-xs text-navy-600 dark:text-navy-400 leading-relaxed">
              {{ mod.description }}
            </p>
            <a
              v-if="mod.url"
              :href="mod.url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 pt-1 py-2 -my-2 text-xs font-mono text-emerald-700 dark:text-emerald-400 underline underline-offset-4"
            >
              <span>{{ mod.urlLabel || 'Buka Tautan' }}</span>
              <ExternalLink class="w-3 h-3 stroke-[1.5]" />
            </a>
          </div>
        </div>
      </section>
    </FadeIn>

    <!-- Screenshots Gallery -->
    <FadeIn v-if="galleryScreenshots.length" :delay="120">
      <section class="pt-10 border-t border-hairline-light dark:border-hairline-dark space-y-6">
        <span class="font-mono text-xs uppercase tracking-caps text-navy-500/80 dark:text-navy-400 font-semibold block">
          [ Galeri Pratinjau ]
        </span>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            v-for="(src, idx) in galleryScreenshots"
            :key="src"
            type="button"
            @click="openLightbox(idx)"
            class="group relative overflow-hidden rounded-xl border border-hairline-light dark:border-hairline-dark bg-navy-950 aspect-video text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-600"
          >
            <img
              :src="src"
              :alt="`${project.title} screenshot ${idx + 1}`"
              loading="lazy"
              class="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
            />
            <span class="absolute bottom-2.5 right-2.5 p-1.5 rounded-lg bg-navy-950/75 text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 class="w-3.5 h-3.5 stroke-[1.5]" />
            </span>
          </button>
        </div>
      </section>
    </FadeIn>

    <!-- Prev / Next Navigation -->
    <nav class="pt-10 border-t border-hairline-light dark:border-hairline-dark grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
      <NuxtLink
        v-if="prevProject"
        :to="`/projects/${prevProject.id}`"
        class="p-4 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark hover:border-navy-400 dark:hover:border-navy-600 transition-colors flex items-center gap-3"
      >
        <ArrowLeft class="w-4 h-4 stroke-[1.5] shrink-0 text-navy-400" />
        <div>
          <span class="block text-[10px] uppercase tracking-caps text-navy-500 dark:text-navy-500">Sebelumnya</span>
          <span class="text-sm font-sans font-semibold text-navy-900 dark:text-navy-100">{{ prevProject.title }}</span>
        </div>
      </NuxtLink>
      <div v-else></div>

      <NuxtLink
        v-if="nextProject"
        :to="`/projects/${nextProject.id}`"
        class="p-4 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark hover:border-navy-400 dark:hover:border-navy-600 transition-colors flex items-center justify-end text-right gap-3"
      >
        <div>
          <span class="block text-[10px] uppercase tracking-caps text-navy-500 dark:text-navy-500">Berikutnya</span>
          <span class="text-sm font-sans font-semibold text-navy-900 dark:text-navy-100">{{ nextProject.title }}</span>
        </div>
        <ArrowRight class="w-4 h-4 stroke-[1.5] shrink-0 text-navy-400" />
      </NuxtLink>
    </nav>

    <!-- Lightbox -->
    <Teleport to="body">
      <div
        v-if="isLightboxOpen"
        role="dialog"
        aria-modal="true"
        :aria-label="`Pratinjau gambar ${project.title}`"
        class="fixed inset-0 z-50 bg-navy-950/90 backdrop-blur-sm flex items-center justify-center p-4"
        @click.self="closeLightbox"
      >
        <button
          type="button"
          @click="closeLightbox"
          aria-label="Tutup pratinjau"
          class="absolute top-4 right-4 w-11 h-11 inline-flex items-center justify-center rounded-full bg-navy-900 text-white hover:bg-navy-800 border border-navy-700"
        >
          <X class="w-5 h-5 stroke-[1.5]" />
        </button>

        <button
          v-if="galleryScreenshots.length > 1"
          type="button"
          @click="prevImage"
          aria-label="Gambar sebelumnya"
          class="absolute left-4 p-2.5 rounded-full bg-navy-900/90 text-white hover:bg-navy-800 border border-navy-700"
        >
          <ChevronLeft class="w-5 h-5 stroke-[1.5]" />
        </button>

        <img
          :src="galleryScreenshots[activeImageIndex]"
          :alt="`${project.title} screenshot ${activeImageIndex + 1}`"
          class="max-w-full max-h-[85vh] rounded-xl object-contain shadow-2xl"
        />

        <button
          v-if="galleryScreenshots.length > 1"
          type="button"
          @click="nextImage"
          aria-label="Gambar berikutnya"
          class="absolute right-4 p-2.5 rounded-full bg-navy-900/90 text-white hover:bg-navy-800 border border-navy-700"
        >
          <ChevronRight class="w-5 h-5 stroke-[1.5]" />
        </button>
      </div>
    </Teleport>

  </article>
</template>
