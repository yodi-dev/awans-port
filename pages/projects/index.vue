<script setup lang="ts">
import { ref, computed } from 'vue'
import { projects, projectKindMeta, type ProjectKind } from '~/data/projects'
import FadeIn from '~/components/common/FadeIn.vue'
import { ArrowRight, ArrowUpRight, ExternalLink, Layers } from '@lucide/vue'
import IconGithub from '~/components/icons/IconGithub.vue'

useSeoMeta({
  title: 'Katalog Produk & Proyek | Awanbeo Web Studio',
  description: 'Katalog lengkap Awanbeo Web Studio: Produk Digital mandiri (Kasiry, Cataty, Undangy), Web Custom pesanan klien, dan arsip eksplorasi rekayasa web.',
  ogTitle: 'Katalog Produk & Proyek | Awanbeo Web Studio',
  ogDescription: 'Produk digital mandiri, web custom pesanan klien, dan arsip eksplorasi oleh Awanbeo Web Studio.',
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

const kinds: Array<'all' | ProjectKind> = ['all', 'product', 'custom', 'archive']
const selectedKind = ref<'all' | ProjectKind>('all')
const onlyWithDemo = ref(false)

const countByKind = (kind: 'all' | ProjectKind) => {
  if (kind === 'all') return projects.length
  return projects.filter((p) => p.kind === kind).length
}

const labelByKind = (kind: 'all' | ProjectKind) => {
  if (kind === 'all') return 'Semua'
  return projectKindMeta[kind].label
}

const activeDescription = computed(() => {
  if (selectedKind.value === 'all') {
    return 'Seluruh karya Awanbeo terbagi menjadi tiga kelompok: Produk Digital mandiri, Web Custom pesanan klien, serta Eksplorasi & Arsip Belajar.'
  }
  return projectKindMeta[selectedKind.value].description
})

const filteredProjects = computed(() => {
  return projects.filter((project) => {
    const matchKind = selectedKind.value === 'all' || project.kind === selectedKind.value
    const matchDemo = !onlyWithDemo.value || Boolean(project.links.demo)
    return matchKind && matchDemo
  })
})
</script>

<template>
  <div class="py-16 md:py-24 max-w-6xl mx-auto px-6">
    <!-- Header -->
    <FadeIn>
      <header class="space-y-4 mb-12 pb-8 border-b border-hairline-light dark:border-hairline-dark">
        <span class="font-mono text-xs uppercase tracking-caps text-navy-500/80 dark:text-navy-400 block font-semibold">
          [ Katalog Showcase ]
        </span>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div class="lg:col-span-7">
            <h1 class="text-4xl sm:text-5xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial leading-tight">
              Produk &amp; Proyek Awanbeo
            </h1>
          </div>
          <div class="lg:col-span-5 lg:text-right">
            <p class="text-sm text-navy-600/80 dark:text-navy-400 leading-relaxed">
              {{ activeDescription }}
            </p>
          </div>
        </div>
      </header>
    </FadeIn>

    <!-- Filter Controls -->
    <FadeIn :delay="80">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
        <!-- 3-Pillar Tabs -->
        <div class="flex flex-wrap items-center gap-2" role="group" aria-label="Filter kelompok proyek">
          <button
            v-for="kind in kinds"
            :key="kind"
            type="button"
            @click="selectedKind = kind"
            :aria-pressed="selectedKind === kind"
            :class="[
              'px-3.5 py-2 rounded-xl text-xs font-mono transition-all border',
              selectedKind === kind
                ? 'bg-navy-900 text-white border-navy-900 dark:bg-navy-100 dark:text-navy-950 dark:border-navy-100 font-semibold'
                : 'bg-surface-light dark:bg-surface-dark text-navy-700 dark:text-navy-300 border-hairline-light dark:border-hairline-dark hover:border-navy-400 dark:hover:border-navy-600'
            ]"
          >
            {{ labelByKind(kind) }} ({{ countByKind(kind) }})
          </button>
        </div>

        <!-- Live Link Toggle -->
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
          <span>Live Link ({{ projects.filter(p => p.links.demo).length }})</span>
        </button>
      </div>
    </FadeIn>

    <!-- Grid -->
    <div v-if="filteredProjects.length" class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
      <FadeIn
        v-for="(project, idx) in filteredProjects"
        :key="project.id"
        :delay="idx * 60"
      >
        <article class="h-full flex flex-col rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark overflow-hidden shadow-sm hover:shadow-xl hover:border-navy-400/50 dark:hover:border-navy-600/50 transition-all duration-300 group">
          <!-- Preview -->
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
              <span class="font-mono text-[10px] uppercase tracking-caps text-navy-300/80 border border-navy-700 bg-navy-900/60 px-3 py-1 rounded-full mb-3">
                {{ project.status }}
              </span>
              <span class="text-xl sm:text-2xl font-bold text-white tracking-editorial">
                {{ project.title }}
              </span>
            </div>
          </NuxtLink>

          <!-- Body -->
          <div class="p-6 flex-1 flex flex-col justify-between gap-6">
            <div class="space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-navy-500/80 dark:text-navy-400">
                <div class="flex flex-wrap items-center gap-2">
                  <span>{{ projectKindMeta[project.kind].shortLabel }}</span>
                  <span>·</span>
                  <span>{{ project.year }}</span>
                </div>
                <span
                  :class="[
                    'px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-caps font-semibold',
                    project.status === 'Segera Hadir'
                      ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                      : project.kind === 'product'
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'bg-navy-100 dark:bg-navy-900 text-navy-700 dark:text-navy-300'
                  ]"
                >
                  {{ project.status === 'Segera Hadir' ? 'Soon' : project.status }}
                </span>
              </div>

              <NuxtLink :to="`/projects/${project.id}`" class="block">
                <h2 class="text-xl sm:text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial group-hover:text-navy-600 dark:group-hover:text-navy-300 transition-colors">
                  {{ project.title }}
                  <span
                    v-if="project.kind === 'product'"
                    class="text-xs font-mono font-normal text-navy-500 dark:text-navy-400 ml-1.5"
                  >
                    by Awanbeo
                  </span>
                </h2>
              </NuxtLink>

              <p
                v-if="project.tagline || project.kind === 'archive'"
                class="text-sm text-navy-600 dark:text-navy-400 leading-relaxed"
              >
                {{ project.tagline || project.subtitle }}
              </p>

              <div class="flex flex-wrap gap-1.5 pt-1">
                <span
                  v-for="tech in project.techView.stack.slice(0, 3)"
                  :key="tech"
                  class="px-2 py-0.5 rounded-md text-[11px] font-mono bg-canvas-light dark:bg-canvas-dark text-navy-700 dark:text-navy-300 border border-hairline-light dark:border-hairline-dark"
                >
                  {{ tech }}
                </span>
              </div>
            </div>

            <!-- Footer Actions -->
            <div class="pt-4 border-t border-hairline-light dark:border-hairline-dark flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
              <NuxtLink
                :to="`/projects/${project.id}`"
                class="editorial-link text-navy-900 dark:text-navy-100 hover:text-navy-600 dark:hover:text-navy-300 font-semibold"
              >
                <span>Ringkasan</span>
                <ArrowRight class="w-3.5 h-3.5 stroke-[1.5] ml-1" />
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
        Belum ada proyek pada filter ini.
      </p>
      <button
        type="button"
        @click="selectedKind = 'all'; onlyWithDemo = false"
        class="text-xs font-mono underline underline-offset-4 text-navy-900 dark:text-navy-100"
      >
        Reset filter
      </button>
    </div>

    <!-- Consultation Banner -->
    <FadeIn :delay="120">
      <div class="mt-16 p-8 sm:p-10 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div class="space-y-2 max-w-xl">
          <h2 class="text-xl sm:text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
            Butuh web custom atau sistem serupa untuk usaha maupun institusi Anda?
          </h2>
          <p class="text-sm text-navy-600 dark:text-navy-400 leading-relaxed">
            Ceritakan alur kerja yang ingin dipermudah — tanpa perlu menyusun dokumen teknis yang rumit.
          </p>
        </div>
        <a
          href="https://wa.me/6285183310065?text=Halo%20Awanbeo,%20saya%20melihat%20katalog%20proyek%20dan%20tertarik%20berkonsultasi."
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
