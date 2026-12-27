<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'

const currentYear = new Date().getFullYear()

const productLinks = [
  { label: 'Kasiry', href: 'https://kasiry.awanbeo.my.id/', note: 'POS Warung' },
  { label: 'Cataty', href: 'https://cataty.awanbeo.my.id/', note: 'Keuangan' },
  { label: 'Undangy', href: 'https://undangy-ella-yono.vercel.app/', note: 'Undangan' }
]

const showcaseLinks = [
  { label: 'Semua Proyek', href: '/projects', external: false },
  { label: 'Jef Lee Web', href: 'https://jef-lee.pages.dev/', external: true },
  { label: 'Cynest Web', href: 'https://cynest.my.id/', external: true },
  { label: 'Dok. Jef Lee', href: '/docs/jeff-photography', external: false }
]

const socialLinks = [
  { label: 'WhatsApp', href: 'https://wa.me/6285183310065' },
  { label: 'GitHub', href: 'https://github.com/yodi-dev' },
  { label: 'Email', href: 'mailto:yodiirawan.jobs@gmail.com' }
]
</script>

<template>
  <footer class="border-t border-hairline-light dark:border-hairline-dark py-12 md:py-16 bg-canvas-light dark:bg-canvas-dark text-xs font-mono transition-colors duration-300">
    <div class="max-w-6xl mx-auto px-6 space-y-10 md:space-y-12">
      
      <!-- Top Grid: Brand + Collections -->
      <div class="grid grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-8 md:gap-8">
        <!-- Brand Lockup -->
        <div class="col-span-2 md:col-span-5 space-y-3 max-w-sm">
          <NuxtLink to="/" class="inline-flex flex-col leading-none group">
            <span class="text-navy-900 dark:text-navy-50 font-sans font-bold text-lg leading-[1.05] tracking-tight group-hover:text-navy-600 dark:group-hover:text-navy-300 transition-colors">
              Awanbeo
            </span>
            <span class="font-mono text-[9px] leading-none uppercase tracking-[0.16em] text-navy-600/70 dark:text-navy-400/70 mt-0.5">
              Web Studio
            </span>
          </NuxtLink>
          <p class="text-navy-600/80 dark:text-navy-400 font-sans leading-relaxed text-xs">
            Aplikasi web, produk digital mandiri, dan sistem custom yang ramah pengguna awam.
          </p>
        </div>

        <!-- Collection: Produk Digital -->
        <div class="col-span-2 md:col-span-3 space-y-3">
          <div class="text-[10px] uppercase tracking-caps text-navy-500/80 dark:text-navy-500 font-semibold">
            Produk Digital
          </div>
          <ul class="space-y-1 md:space-y-2">
            <li v-for="item in productLinks" :key="item.label">
              <a
                :href="item.href"
                target="_blank"
                rel="noopener noreferrer"
                class="editorial-link py-1.5 md:py-0.5 text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white transition-colors"
              >
                <span>{{ item.label }}</span>
                <span class="text-navy-400 dark:text-navy-600 ml-1.5 text-[10px]">· {{ item.note }}</span>
                <ArrowUpRight class="w-3 h-3 stroke-[1.5] ml-1" />
              </a>
            </li>
          </ul>
        </div>

        <!-- Collection: Demo & Arsip -->
        <div class="col-span-1 md:col-span-2 space-y-3">
          <div class="text-[10px] uppercase tracking-caps text-navy-500/80 dark:text-navy-500 font-semibold">
            Koleksi &amp; Demo
          </div>
          <ul class="space-y-1 md:space-y-2">
            <li v-for="item in showcaseLinks" :key="item.label">
              <a
                v-if="item.external"
                :href="item.href"
                target="_blank"
                rel="noopener noreferrer"
                class="editorial-link py-1.5 md:py-0.5 text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white transition-colors"
              >
                <span>{{ item.label }}</span>
                <ArrowUpRight class="w-3 h-3 stroke-[1.5] ml-1" />
              </a>
              <NuxtLink
                v-else
                :to="item.href"
                class="editorial-link py-1.5 md:py-0.5 text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white transition-colors"
              >
                <span>{{ item.label }}</span>
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Social / Contact -->
        <div class="col-span-1 md:col-span-2 space-y-3">
          <div class="text-[10px] uppercase tracking-caps text-navy-500/80 dark:text-navy-500 font-semibold">
            Kanal
          </div>
          <ul class="space-y-1 md:space-y-2">
            <li v-for="s in socialLinks" :key="s.label">
              <a
                :href="s.href"
                target="_blank"
                rel="noopener noreferrer"
                class="editorial-link py-1.5 md:py-0.5 text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white transition-colors"
              >
                <span>{{ s.label }}</span>
                <ArrowUpRight class="w-3 h-3 stroke-[1.5] ml-1" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom Colophon -->
      <div class="pt-8 border-t border-hairline-light dark:border-hairline-dark flex flex-col sm:flex-row items-baseline justify-between gap-4 text-navy-500/70 dark:text-navy-500 text-[11px]">
        <div>
          © {{ currentYear }} Awanbeo. Sarolangun,&nbsp;Jambi &amp; Yogyakarta — Indonesia.
        </div>
        <div>
          Founder &amp; Lead Engineer: Yodi Irawan (Awan)
        </div>
      </div>

    </div>
  </footer>
</template>
