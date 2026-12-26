<script setup lang="ts">
import FadeIn from '~/components/common/FadeIn.vue'

const principles = [
  {
    index: '01',
    title: 'Ramah Pengguna',
    description:
      'Tampilan dibuat jelas dan tidak membingungkan, supaya bisa langsung dipakai tanpa harus jago teknologi.'
  },
  {
    index: '02',
    title: 'Benar-Benar Terpakai',
    description:
      'Dibangun dari kebutuhan nyata di lapangan, bukan sekadar fitur pajangan yang akhirnya ditinggalkan.'
  },
  {
    index: '03',
    title: 'Menyelesaikan Masalah',
    description:
      'Fokus merapikan pekerjaan harian, mulai dari pencatatan sederhana hingga sistem web pesanan klien.'
  }
]

const coreTools = ['Vue', 'Nuxt', 'Laravel', 'MySQL', 'Tailwind', 'Cloudflare']
</script>

<template>
  <section id="tentang" class="pt-10 pb-16 md:pt-12 md:pb-20 border-b border-hairline-light dark:border-hairline-dark">
    <div class="max-w-6xl mx-auto px-6">

      <!-- Section Header (One Clear Idea) -->
      <FadeIn>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8 pb-6 border-b border-hairline-light dark:border-hairline-dark">
          <div class="lg:col-span-8 space-y-2.5">
            <span class="block font-mono text-xs uppercase tracking-caps text-navy-600 dark:text-navy-400">
              [ 03 — Tentang Awanbeo ]
            </span>
            <h2 class="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial leading-[1.15] [text-wrap:balance]">
              Ramah, terpakai, dan menyelesaikan masalah.
            </h2>
          </div>
          <div class="lg:col-span-4 lg:text-right">
            <p class="text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
              Dikelola langsung oleh <strong>Yodi Irawan (Awan)</strong>.
            </p>
          </div>
        </div>
      </FadeIn>

      <!-- Three Scannable Principles -->
      <FadeIn :delay="100">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <div
            v-for="item in principles"
            :key="item.index"
            class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3"
          >
            <span class="font-mono text-xs font-semibold text-navy-600 dark:text-navy-400 block">
              {{ item.index }}
            </span>
            <h3 class="text-lg font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
              {{ item.title }}
            </h3>
            <p class="text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
              {{ item.description }}
            </p>
          </div>
        </div>
      </FadeIn>

      <!-- Quiet Founder Context & Core Tools Row -->
      <FadeIn :delay="160">
        <div class="mt-10 pt-8 border-t border-hairline-light dark:border-hairline-dark grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <p class="lg:col-span-7 text-sm text-navy-700 dark:text-navy-300 leading-relaxed max-w-2xl">
            Berangkat dari latar belakang <strong>Pendidikan TIK</strong>, setiap produk di Awanbeo dikerjakan langsung dari diskusi awal sampai siap dipakai—dengan bahasa sehari-hari yang mudah dipahami.
          </p>

          <div class="lg:col-span-5 lg:text-right space-y-2">
            <span class="font-mono text-[11px] uppercase tracking-caps text-navy-600 dark:text-navy-400 block">
              Teknologi Utama
            </span>
            <div class="grid grid-cols-3 sm:flex sm:flex-wrap lg:justify-end gap-1.5">
              <span
                v-for="tool in coreTools"
                :key="tool"
                class="px-2.5 py-1 rounded-md text-center text-xs font-mono bg-canvas-light dark:bg-canvas-dark text-navy-800 dark:text-navy-200 border border-hairline-light dark:border-hairline-dark"
              >
                {{ tool }}
              </span>
            </div>
          </div>
        </div>
      </FadeIn>

    </div>
  </section>
</template>
