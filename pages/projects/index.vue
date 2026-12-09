<script setup lang="ts">
import { ref, computed } from 'vue'
import { projects, type ProjectCategory } from '~/data/projects'
import FadeIn from '~/components/common/FadeIn.vue'
import { ArrowUpRight, BookOpen, ExternalLink, Layers, Sparkles } from '@lucide/vue'
import IconGithub from '~/components/icons/IconGithub.vue'

useSeoMeta({
  title: 'Daftar Seluruh Proyek & Produk Digital | Awanbeo',
  description: 'Katalog lengkap produk digital dan sistem web yang dibangun oleh Awanbeo: Kasiry, Cataty, Undangy, Jef Lee Photography, POS App, sistem sekolah, dan layanan klinik.',
  ogTitle: 'Daftar Seluruh Proyek & Produk Digital | Awanbeo',
  ogDescription: 'Katalog lengkap produk digital dan sistem web yang dibangun oleh Awanbeo untuk UMKM, sekolah, dan institusi.',
  ogUrl: 'https://awanbeo.my.id/projects',
  ogImage: 'https://awanbeo.my.id/og-image.png',
  twitterCard: 'summary_large_image',
  twitterImage: 'https://awanbeo.my.id/og-image.png'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://awanbeo.my.id/projects' }
  ]
})

const categories: Array<'Semua' | ProjectCategory> = [
  'Semua',
  'Produk Digital',
  'Bisnis & UMKM',
  'Pendidikan & Sekolah',
  'Layanan & Institusi Daerah'
]

const selectedCategory = ref<'Semua' | ProjectCategory>('Semua')
const onlyWithDemo = ref(false)

const filteredProjects = computed(() => {
  return projects.filter((project) => {
    const matchCategory =
      selectedCategory.value === 'Semua' || project.category === selectedCategory.value
    const matchDemo = !onlyWithDemo.value || Boolean(project.links.demo)
    return matchCategory && matchDemo
  })
})
</script>

<template>
  <div class="py-20 md:py-28 max-w-6xl mx-auto px-6">
    <!-- Editorial Header -->
    <FadeIn>
      <header class="space-y-4 mb-12 pb-8 border-b border-hairline-light dark:border-hairline-dark">
        <span class="font-mono text-xs uppercase tracking-caps text-navy-500/80 dark:text-navy-400 block font-semibold">
          [ Katalog Karya &amp; Produk ]
        </span>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div class="lg:col-span-8">
            <h1 class="text-4xl sm:text-5xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial leading-tight">
              Seluruh Proyek Awanbeo
            </h1>
          </div>
          <div class="lg:col-span-4 lg:text-right">
            <p class="text-sm text-navy-600/80 dark:text-navy-400 leading-relaxed">
              Dari produk digital mandiri hingga sistem operasional sekolah dan institusi. Klik tiap proyek untuk melihat penjelasan, studi kasus, dan panduan penggunaan.
            </p>
          </div>
        </div>
      </header>
    </FadeIn>

    <!-- Filter Controls -->
    <FadeIn :delay="80">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
        <!-- Category Pills -->
        <div class="flex flex-wrap items-center gap-2" role="group" aria-label="Filter kategori proyek">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            @click="selectedCategory = cat"
            :aria-pressed="selectedCategory === cat"
            :class="[
              'px-3.5 py-2 rounded-xl text-xs font-mono transition-all border',
              selectedCategory === cat
                ? 'bg-navy-900 text-white border-navy-900 dark:bg-navy-100 dark:text-navy-950 dark:border-navy-100 font-semibold'
                : 'bg-surface-light dark:bg-surface-dark text-navy-700 dark:text-navy-300 border-hairline-light dark:border-hairline-dark hover:border-navy-400 dark:hover:border-navy-600'
            ]"
          >
            {{ cat }}
          </button>
        </div>

        <!-- Demo Only Toggle -->
        <button
          type="button"
          @click="onlyWithDemo = !onlyWithDemo"
          :aria-pressed="onlyWithDemo"
          :class="[
            'inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono border transition-all self-start md:self-auto',
            onlyWithDemo
              ? 'bg-emerald-600/10 text-emerald-800 dark:text-emerald-300 border-emerald-500/40 font-semibold'
              : 'bg-surface-light dark:bg-surface-dark text-navy-600 dark:text-navy-400 border-hairline-light dark:border-hairline-dark hover:border-navy-400'
          ]"
        >
          <span
            :class="[
              'w-2 h-2 rounded-full transition-colors',
              onlyWithDemo ? 'bg-emerald-500' : 'bg-navy-300 dark:bg-navy-700'
            ]"
          ></span>
          <span>Live App &amp; Demo ({{ projects.filter(p => p.links.demo).length }})</span>
        </button>
      </div>
    </FadeIn>

    <!-- Projects Grid -->
    <div v-if="filteredProjects.length" class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <FadeIn
        v-for="(project, idx) in filteredProjects"
        :key="project.id"
        :delay="idx * 70"
      >
        <article class="h-full flex flex-col rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark overflow-hidden shadow-sm hover:shadow-xl hover:border-navy-400/50 dark:hover:border-navy-600/50 transition-all duration-300 group">
          <!-- Preview Image / Coming Soon Cover -->
          <NuxtLink
            :to="`/projects/${project.id}`"
            class="relative aspect-[1200/630] overflow-hidden bg-navy-950 block"
          >
            <img
              v-if="project.banner"
              :src="project.banner"
              :alt="project.title"
              loading="lazy"
              class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
            />
            <div
              v-else
              class="w-full h-full bg-gradient-to-br from-navy-900 via-navy-950 to-slate-900 flex flex-col items-center justify-center p-6 text-center select-none"
            >
              <span class="font-mono text-[10px] uppercase tracking-caps text-amber-300/90 border border-amber-400/30 bg-amber-400/10 px-3 py-1 rounded-full mb-3">
                Coming Soon
              </span>
              <span class="text-xl sm:text-2xl font-bold text-white tracking-editorial">
                {{ project.title }}
              </span>
            </div>
          </NuxtLink>

          <!-- Card Body -->
          <div class="p-6 flex-1 flex flex-col justify-between space-y-6">
            <div class="space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-navy-500/80 dark:text-navy-400">
                <div class="flex flex-wrap items-center gap-2">
                  <span>{{ project.category }}</span>
                  <span>·</span>
                  <span>{{ project.year }}</span>
                </div>
                <span
                  v-if="project.featured && project.links.demo"
                  class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-caps bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold"
                >
                  <Sparkles class="w-3 h-3" />
                  Highlight
                </span>
                <span
                  v-else-if="project.status === 'Segera Hadir'"
                  class="px-2 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-caps bg-amber-500/15 text-amber-800 dark:text-amber-300 font-semibold"
                >
                  Soon
                </span>
              </div>

              <NuxtLink :to="`/projects/${project.id}`" class="block">
                <h2 class="text-xl sm:text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial group-hover:text-navy-600 dark:group-hover:text-navy-300 transition-colors">
                  {{ project.title }}
                </h2>
              </NuxtLink>

              <p class="text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
                {{ project.subtitle }}
              </p>

              <!-- Tech Stack -->
              <div class="flex flex-wrap gap-1.5 pt-1">
                <span
                  v-for="tech in project.techView.stack.slice(0, 4)"
                  :key="tech"
                  class="px-2 py-0.5 rounded-md text-[11px] font-mono bg-canvas-light dark:bg-canvas-dark text-navy-700 dark:text-navy-300 border border-hairline-light dark:border-hairline-dark"
                >
                  {{ tech }}
                </span>
              </div>
            </div>

            <!-- Card Footer Actions -->
            <div class="pt-4 border-t border-hairline-light dark:border-hairline-dark flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
              <NuxtLink
                :to="`/projects/${project.id}`"
                class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-navy-900 text-white hover:bg-navy-800 dark:bg-navy-100 dark:text-navy-950 dark:hover:bg-white transition-colors font-medium"
              >
                <BookOpen class="w-3.5 h-3.5 stroke-[1.5]" />
                <span>Detail &amp; Panduan</span>
              </NuxtLink>

              <div class="flex items-center gap-4">
                <a
                  v-if="project.links.demo"
                  :href="project.links.demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 font-semibold"
                >
                  <span class="underline underline-offset-4">{{ project.links.demoLabel || 'Live Demo' }}</span>
                  <ExternalLink class="w-3 h-3 stroke-[1.5]" />
                </a>

                <a
                  v-if="project.links.github"
                  :href="project.links.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Repositori GitHub"
                  class="inline-flex items-center gap-1 text-navy-500 hover:text-navy-950 dark:hover:text-navy-100 transition-colors"
                >
                  <IconGithub class="w-3.5 h-3.5" />
                  <span class="underline underline-offset-4">GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </article>
      </FadeIn>
    </div>

    <!-- Empty State -->
    <div
      v-else
      class="py-20 text-center rounded-2xl border border-dashed border-hairline-light dark:border-hairline-dark space-y-3"
    >
      <Layers class="w-8 h-8 mx-auto text-navy-400" />
      <p class="text-sm text-navy-600 dark:text-navy-400 font-mono">
        Belum ada proyek pada filter kategori ini.
      </p>
      <button
        type="button"
        @click="selectedCategory = 'Semua'; onlyWithDemo = false"
        class="text-xs font-mono underline underline-offset-4 text-navy-900 dark:text-navy-100"
      >
        Reset filter
      </button>
    </div>

    <!-- Consultation Banner -->
    <FadeIn :delay="120">
      <div class="mt-20 p-8 sm:p-10 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div class="space-y-2 max-w-xl">
          <h2 class="text-xl sm:text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
            Butuh sistem khusus atau adaptasi produk Awanbeo untuk usaha Anda?
          </h2>
          <p class="text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
            Diskusikan alur kerja Anda bersama tim Awanbeo tanpa perlu menyusun dokumen teknis yang rumit.
          </p>
        </div>
        <a
          href="https://wa.me/6285183310065?text=Halo%20Awanbeo,%20saya%20melihat%20daftar%20proyek%20dan%20tertarik%20berkonsultasi."
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-navy-900 text-white hover:bg-navy-800 dark:bg-navy-100 dark:text-navy-950 dark:hover:bg-white transition-all text-sm font-mono font-medium shrink-0"
        >
          <span>Konsultasi via WhatsApp</span>
          <ArrowUpRight class="w-4 h-4 stroke-[1.5]" />
        </a>
      </div>
    </FadeIn>
  </div>
</template>
