<script setup lang="ts">
import { ref } from 'vue'
import { projects, customProjects, archiveProjects, type Project } from '~/data/projects'
import ProjectModal from '~/components/home/ProjectModal.vue'
import FadeIn from '~/components/common/FadeIn.vue'
import { ArrowRight, ArrowUpRight, ExternalLink, Eye } from '@lucide/vue'
import IconGithub from '~/components/icons/IconGithub.vue'

const selectedProject = ref<Project | null>(null)
const isModalOpen = ref(false)

const openProjectModal = (project: Project) => {
  selectedProject.value = project
  isModalOpen.value = true
}

const closeProjectModal = () => {
  isModalOpen.value = false
  selectedProject.value = null
}
</script>

<template>
  <section id="proyek" class="pt-10 pb-16 md:pt-12 md:pb-20 border-b border-hairline-light dark:border-hairline-dark">
    <div class="max-w-6xl mx-auto px-6">

      <!-- Section Header -->
      <FadeIn>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8 pb-6 border-b border-hairline-light dark:border-hairline-dark">
          <div class="lg:col-span-7 space-y-2.5">
            <span class="block font-mono text-xs uppercase tracking-caps text-navy-500/80 dark:text-navy-400">
              [ 02 — Web Custom &amp; Arsip ]
            </span>
            <h2 class="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial [text-wrap:balance]">
              Web Custom Pesanan Klien
            </h2>
          </div>
          <div class="lg:col-span-5 lg:text-right">
            <p class="text-sm text-navy-600/80 dark:text-navy-400 leading-relaxed [text-wrap:balance]">
              Website &amp; sistem khusus sesuai kebutuhan klien.
            </p>
          </div>
        </div>
      </FadeIn>

      <!-- Custom Client Projects (2-Column Clean Grid, No Subtitle Clutter) -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        <FadeIn
          v-for="(project, idx) in customProjects"
          :key="project.id"
          :delay="idx * 80"
        >
          <article class="h-full flex flex-col rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark overflow-hidden shadow-sm hover:shadow-xl hover:border-navy-400/50 dark:hover:border-navy-600/50 transition-all duration-300 group">
            <!-- Preview / Clean Placeholder -->
            <div
              v-if="project.banner"
              @click="openProjectModal(project)"
              @keydown.enter.prevent="openProjectModal(project)"
              @keydown.space.prevent="openProjectModal(project)"
              role="button"
              tabindex="0"
              :aria-label="`Pratinjau screenshot ${project.title}`"
              class="relative aspect-[1200/630] overflow-hidden bg-navy-950 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-600"
            >
              <img
                :src="project.banner"
                :alt="project.title"
                loading="lazy"
                class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
              />
              <span class="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-navy-950/80 text-white text-[10px] font-mono backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                <Eye class="w-3 h-3 stroke-[1.5]" />
                <span>Pratinjau</span>
              </span>
            </div>
            <NuxtLink
              v-else
              :to="`/projects/${project.id}`"
              class="aspect-[1200/630] bg-gradient-to-br from-navy-900 via-navy-950 to-slate-900 flex flex-col items-center justify-center p-6 text-center select-none"
            >
              <span class="font-mono text-[10px] uppercase tracking-caps text-navy-300/80 border border-navy-700 bg-navy-900/60 px-3 py-1 rounded-full mb-3">
                {{ project.status }}
              </span>
              <span class="text-xl sm:text-2xl font-bold text-white tracking-editorial">
                {{ project.title }}
              </span>
            </NuxtLink>

            <!-- Compact Body -->
            <div class="p-6 flex-1 flex flex-col justify-between gap-5">
              <div class="space-y-2">
                <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-navy-500/80 dark:text-navy-400">
                  <span>{{ project.year }}</span>
                  <span class="text-navy-600 dark:text-navy-300">{{ project.badge }}</span>
                </div>

                <NuxtLink :to="`/projects/${project.id}`" class="block">
                  <h3 class="text-xl sm:text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial group-hover:text-navy-600 dark:group-hover:text-navy-300 transition-colors">
                    {{ project.title }}
                  </h3>
                </NuxtLink>

                <p
                  v-if="project.tagline"
                  class="text-sm text-navy-600 dark:text-navy-400 leading-snug [text-wrap:balance]"
                >
                  {{ project.tagline }}
                </p>
              </div>

              <!-- Footer Actions -->
              <div class="pt-4 border-t border-hairline-light dark:border-hairline-dark flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <NuxtLink
                  :to="`/projects/${project.id}`"
                  class="editorial-link text-navy-900 dark:text-navy-100 hover:text-navy-600 dark:hover:text-navy-300 font-semibold"
                >
                  <span>Studi Kasus</span>
                  <ArrowRight class="w-3.5 h-3.5 stroke-[1.5] ml-1" />
                </NuxtLink>

                <div class="flex items-center gap-4">
                  <a
                    v-if="project.links.demo"
                    :href="project.links.demo"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 font-medium"
                  >
                    <span class="underline underline-offset-4">{{ project.links.demoLabel || 'Live Demo' }}</span>
                    <ExternalLink class="w-3 h-3 stroke-[1.5]" />
                  </a>
                  <NuxtLink
                    v-if="project.links.docs"
                    :to="project.links.docs"
                    class="inline-flex items-center gap-1 text-navy-600 dark:text-navy-400 hover:text-navy-950 dark:hover:text-white"
                  >
                    <span class="underline underline-offset-4">Dok.</span>
                    <ArrowUpRight class="w-3 h-3 stroke-[1.5]" />
                  </NuxtLink>
                </div>
              </div>
            </div>
          </article>
        </FadeIn>
      </div>

      <!-- Compact Tier 3: Exploration & Learning Archive -->
      <FadeIn v-if="archiveProjects.length" :delay="120">
        <div class="mt-16 pt-10 border-t border-hairline-light dark:border-hairline-dark space-y-6">
          <div class="space-y-1">
            <span class="font-mono text-[11px] uppercase tracking-caps text-navy-500/80 dark:text-navy-400 font-semibold">
              Eksplorasi &amp; Arsip Belajar
            </span>
            <p class="text-xs text-navy-600/80 dark:text-navy-400">
              Proyek pribadi, prototipe, dan riwayat sistem yang pernah dibangun sebagai proses belajar.
            </p>
          </div>

          <div class="divide-y divide-hairline-light dark:divide-hairline-dark border-y border-hairline-light dark:border-hairline-dark">
            <div
              v-for="item in archiveProjects"
              :key="item.id"
              class="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-navy-50/50 dark:hover:bg-navy-950/40 transition-colors px-2"
            >
              <div class="space-y-1 max-w-2xl">
                <div class="flex flex-wrap items-center gap-2 text-xs font-mono text-navy-500/80 dark:text-navy-400">
                  <span>{{ item.year }}</span>
                  <span>·</span>
                  <span>{{ item.category }}</span>
                </div>
                <NuxtLink :to="`/projects/${item.id}`" class="block">
                  <h3 class="text-base sm:text-lg font-bold text-navy-900 dark:text-navy-50 hover:text-navy-600 dark:hover:text-navy-300 transition-colors">
                    {{ item.title }}
                  </h3>
                </NuxtLink>
                <p class="text-xs text-navy-600 dark:text-navy-400 leading-relaxed">
                  {{ item.subtitle }}
                </p>
              </div>

              <div class="flex items-center gap-4 text-xs font-mono shrink-0">
                <a
                  v-if="item.links.github"
                  :href="item.links.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1 text-navy-500 hover:text-navy-950 dark:hover:text-white"
                >
                  <IconGithub class="w-3.5 h-3.5" />
                  <span class="underline underline-offset-4">GitHub</span>
                </a>
                <NuxtLink
                  :to="`/projects/${item.id}`"
                  class="editorial-link text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white font-medium"
                >
                  <span>Ringkasan</span>
                  <ArrowRight class="w-3.5 h-3.5 stroke-[1.5] ml-1" />
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </FadeIn>

      <!-- View All Catalog CTA -->
      <FadeIn :delay="150">
        <div class="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p class="text-xs font-mono text-navy-600/80 dark:text-navy-400">
            Total {{ projects.length }} karya tersimpan dalam 3 kelompok.
          </p>
          <NuxtLink
            to="/projects"
            class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-xs font-mono font-medium text-navy-900 dark:text-navy-100 hover:border-navy-400 dark:hover:border-navy-600 transition-all group shrink-0"
          >
            <span>Buka Katalog Lengkap ({{ projects.length }})</span>
            <ArrowRight class="w-3.5 h-3.5 stroke-[1.5] group-hover:translate-x-1 transition-transform" />
          </NuxtLink>
        </div>
      </FadeIn>

      <!-- Quick Screenshot Modal -->
      <ProjectModal
        :project="selectedProject"
        :show="isModalOpen"
        @close="closeProjectModal"
      />

    </div>
  </section>
</template>
