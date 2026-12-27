<script setup lang="ts">
import { ref } from 'vue'
import { useDark, useToggle } from '@vueuse/core'
import { Sun, Moon, ArrowUpRight, Menu, X } from '@lucide/vue'

const isDark = useDark()
const toggleDark = useToggle(isDark)

const isMobileOpen = ref(false)
const route = useRoute()

const navLinks = [
  { label: 'Produk', href: '/#produk' },
  { label: 'Proyek', href: '/projects' },
  { label: 'Tentang', href: '/#tentang' },
  { label: 'Jurnal', href: '/blog' },
]

const isLinkActive = (href: string) => {
  if (href === '/projects') {
    return route.path.startsWith('/projects') || route.path.startsWith('/docs/')
  }
  if (href === '/blog') {
    return route.path.startsWith('/blog')
  }
  return false
}
</script>

<template>
  <header class="sticky top-0 z-40 w-full border-b border-hairline-light dark:border-hairline-dark bg-canvas-light/95 dark:bg-canvas-dark/95 backdrop-blur-md transition-colors duration-300">
    <div class="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
      
      <!-- Wordmark (Stacked: Awanbeo / Web Studio) -->
      <NuxtLink to="/" @click="isMobileOpen = false" class="group flex flex-col leading-none">
        <span class="font-bold text-lg leading-[1.05] text-navy-900 dark:text-navy-50 tracking-tight group-hover:text-navy-600 dark:group-hover:text-navy-300 transition-colors">
          Awanbeo
        </span>
        <span class="font-mono text-[9px] leading-none uppercase tracking-[0.16em] text-navy-600/70 dark:text-navy-400/70 mt-0.5">
          Web Studio
        </span>
      </NuxtLink>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-8 text-sm font-medium">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.label"
          :to="link.href"
          :aria-current="isLinkActive(link.href) ? 'page' : undefined"
          :class="[
            'editorial-link transition-colors py-1',
            isLinkActive(link.href)
              ? 'text-navy-950 dark:text-white font-semibold after:!scale-x-100'
              : 'text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white'
          ]"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <!-- Desktop Right Controls -->
      <div class="hidden md:flex items-center gap-6">
        <!-- Theme Switcher with ClientOnly to prevent SSR hydration mismatch -->
        <button
          @click="toggleDark()"
          type="button"
          aria-label="Ganti Tema"
          class="text-navy-600 dark:text-navy-400 hover:text-navy-950 dark:hover:text-white transition-colors p-1.5 hover:rotate-12 transition-transform duration-300"
        >
          <ClientOnly>
            <Sun v-if="isDark" class="w-4 h-4 stroke-[1.5]" />
            <Moon v-else class="w-4 h-4 stroke-[1.5]" />
            <template #fallback>
              <span class="block w-4 h-4" aria-hidden="true"></span>
            </template>
          </ClientOnly>
        </button>

        <span class="w-px h-4 bg-hairline-light dark:bg-hairline-dark"></span>

        <!-- Direct Contact Action -->
        <a
          href="https://wa.me/6285183310065?text=Halo%20Awan,%20saya%20tertarik%20berkonsultasi%20mengenai%20pembuatan%20sistem%20web."
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-xs font-mono font-medium tracking-tight text-navy-900 dark:text-navy-100 hover:text-navy-600 dark:hover:text-navy-300 transition-colors group"
        >
          <span>Konsultasi Proyek</span>
          <ArrowUpRight class="w-3.5 h-3.5 stroke-[1.5] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform duration-200" />
        </a>
      </div>

      <!-- Mobile Hamburger Button -->
      <div class="flex items-center gap-1 md:hidden">
        <button
          @click="toggleDark()"
          type="button"
          aria-label="Ganti Tema"
          class="w-11 h-11 inline-flex items-center justify-center rounded-lg text-navy-700 dark:text-navy-300"
        >
          <ClientOnly>
            <Sun v-if="isDark" class="w-4 h-4 stroke-[1.5]" />
            <Moon v-else class="w-4 h-4 stroke-[1.5]" />
            <template #fallback>
              <span class="block w-4 h-4" aria-hidden="true"></span>
            </template>
          </ClientOnly>
        </button>
        <button
          @click="isMobileOpen = !isMobileOpen"
          type="button"
          aria-label="Toggle Navigasi"
          class="w-11 h-11 inline-flex items-center justify-center rounded-lg text-navy-900 dark:text-navy-100"
        >
          <X v-if="isMobileOpen" class="w-5 h-5 stroke-[1.5]" />
          <Menu v-else class="w-5 h-5 stroke-[1.5]" />
        </button>
      </div>

    </div>

    <!-- Mobile Drawer -->
    <div
      v-if="isMobileOpen"
      class="md:hidden border-b border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark px-6 py-4 space-y-1 animate-fade-in"
    >
      <NuxtLink
        v-for="link in navLinks"
        :key="link.label"
        :to="link.href"
        :aria-current="isLinkActive(link.href) ? 'page' : undefined"
        @click="isMobileOpen = false"
        :class="[
          'min-h-[44px] flex items-center text-base transition-colors',
          isLinkActive(link.href)
            ? 'font-semibold text-navy-950 dark:text-white'
            : 'font-medium text-navy-800 dark:text-navy-200 hover:text-navy-950 dark:hover:text-white'
        ]"
      >
        {{ link.label }}
      </NuxtLink>

      <div class="pt-3 mt-2 border-t border-hairline-light dark:border-hairline-dark">
        <a
          href="https://wa.me/6285183310065?text=Halo%20Awan,%20saya%20tertarik%20berkonsultasi%20mengenai%20pembuatan%20sistem%20web."
          target="_blank"
          rel="noopener noreferrer"
          class="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-navy-900 text-white dark:bg-navy-100 dark:text-navy-950 text-xs font-mono font-medium"
        >
          <span>Konsultasi via WhatsApp</span>
          <ArrowUpRight class="w-4 h-4 stroke-[1.5]" />
        </a>
      </div>
    </div>
  </header>
</template>
