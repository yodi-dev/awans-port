<script setup lang="ts">
import { digitalProducts } from '~/data/projects'
import FadeIn from '~/components/common/FadeIn.vue'
import { ArrowRight, ExternalLink } from '@lucide/vue'
</script>

<template>
  <section id="produk" class="pt-10 pb-16 md:pt-12 md:pb-20 border-b border-hairline-light dark:border-hairline-dark">
    <div class="max-w-6xl mx-auto px-6">

      <!-- Section Header -->
      <FadeIn>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8 pb-6 border-b border-hairline-light dark:border-hairline-dark">
          <div class="lg:col-span-7 space-y-2.5">
            <span class="block font-mono text-xs uppercase tracking-caps text-navy-500/80 dark:text-navy-400">
              [ 01 — Produk Digital ]
            </span>
            <h2 class="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial [text-wrap:balance]">
              Produk Mandiri by&nbsp;Awanbeo
            </h2>
          </div>
          <div class="lg:col-span-5 lg:text-right">
            <p class="text-sm text-navy-600/80 dark:text-navy-400 leading-relaxed lg:[text-wrap:balance]">
              Aplikasi siap pakai yang ringan dan mudah digunakan.
            </p>
          </div>
        </div>
      </FadeIn>

      <!-- Products 3-Column Single Row -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FadeIn
          v-for="(product, idx) in digitalProducts"
          :key="product.id"
          :delay="idx * 70"
        >
          <article class="h-full flex flex-col rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark overflow-hidden shadow-sm hover:shadow-xl hover:border-navy-400/50 dark:hover:border-navy-600/50 transition-all duration-300 group">
            <!-- Visual Preview -->
            <NuxtLink
              :to="`/projects/${product.id}`"
              class="relative aspect-[1200/630] overflow-hidden bg-navy-950 block"
            >
              <img
                v-if="product.banner"
                :src="product.banner"
                :alt="`${product.title} by Awanbeo`"
                loading="lazy"
                class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
              />
            </NuxtLink>

            <!-- Compact Body (No Subtitle Clutter) -->
            <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
              <div class="space-y-1.5">
                <div class="flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span class="text-navy-500/80 dark:text-navy-400">
                    {{ product.year }}
                  </span>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-caps font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                    Aktif
                  </span>
                </div>

                <NuxtLink :to="`/projects/${product.id}`" class="block">
                  <h3 class="text-xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial group-hover:text-navy-600 dark:group-hover:text-navy-300 transition-colors">
                    {{ product.title }}
                  </h3>
                </NuxtLink>

                <p
                  v-if="product.tagline"
                  class="text-sm text-navy-600 dark:text-navy-400 leading-snug [text-wrap:balance]"
                >
                  {{ product.tagline }}
                </p>
              </div>

              <!-- Actions -->
              <div class="pt-4 border-t border-hairline-light dark:border-hairline-dark flex items-center justify-between gap-3 text-xs font-mono">
                <a
                  v-if="product.links.demo"
                  :href="product.links.demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-navy-900 text-white hover:bg-navy-800 dark:bg-navy-100 dark:text-navy-950 dark:hover:bg-white transition-colors font-medium"
                >
                  <span>{{ product.links.demoLabel || 'Buka' }}</span>
                  <ExternalLink class="w-3.5 h-3.5 stroke-[1.5]" />
                </a>

                <NuxtLink
                  :to="`/projects/${product.id}`"
                  class="editorial-link py-2 -my-2 text-navy-600 dark:text-navy-400 hover:text-navy-950 dark:hover:text-white transition-colors font-medium"
                >
                  <span>Ringkasan</span>
                  <ArrowRight class="w-3.5 h-3.5 stroke-[1.5] ml-1" />
                </NuxtLink>
              </div>
            </div>
          </article>
        </FadeIn>
      </div>

    </div>
  </section>
</template>
