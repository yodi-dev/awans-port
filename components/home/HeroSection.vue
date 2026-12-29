<script setup lang="ts">
import { ArrowDownRight } from '@lucide/vue'
</script>

<template>
  <section
    class="pt-8 pb-14 md:pt-14 md:pb-20 border-b border-hairline-light dark:border-hairline-dark overflow-hidden">
    <div class="max-w-6xl mx-auto px-6">

      <!-- Main Grid Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

        <!-- Left Statement (Centered on mobile, Left-aligned on desktop) -->
        <div class="lg:col-span-8 space-y-5 lg:space-y-6 text-center lg:text-left">
          <h1
            class="text-3xl sm:text-5xl lg:text-[3.15rem] font-bold text-navy-900 dark:text-navy-50 tracking-editorial leading-[1.12] [text-wrap:balance] mx-auto lg:mx-0 animate-fade-up">
            Web &amp; aplikasi yang ramah pengguna.
          </h1>

          <p
            class="text-base sm:text-lg text-navy-800/80 dark:text-navy-200/80 leading-relaxed max-w-lg [text-wrap:balance] mx-auto lg:mx-0 font-normal animate-fade-up [animation-delay:120ms]">
            Showcase produk digital mandiri dan sistem web custom untuk bisnis maupun personal.
          </p>

          <!-- Action Buttons -->
          <div class="pt-1 grid grid-cols-2 gap-3 max-w-sm mx-auto lg:mx-0 lg:max-w-none lg:flex lg:flex-wrap lg:items-center lg:gap-4 text-xs sm:text-sm font-mono animate-fade-up [animation-delay:240ms]">
            <a href="#produk"
              class="inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-xl border border-transparent bg-navy-900 text-white hover:bg-navy-800 dark:bg-navy-100 dark:text-navy-950 dark:hover:bg-white active:scale-[0.98] transition-all shadow-sm group">
              <span>Jelajahi Produk</span>
              <ArrowDownRight
                class="w-4 h-4 stroke-[1.5] shrink-0 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </a>

            <a href="#proyek"
              class="inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-800 dark:text-navy-200 hover:text-navy-950 dark:hover:text-white hover:border-navy-400 dark:hover:border-navy-600 active:scale-[0.98] transition-all group">
              <span>Karya Custom</span>
              <ArrowDownRight
                class="w-4 h-4 stroke-[1.5] shrink-0 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        <!-- Right Side: Editorial Portrait & Specs -->
        <div class="lg:col-span-4 space-y-5 lg:max-w-[330px] lg:w-full lg:ml-auto animate-fade-up [animation-delay:180ms]">
          <div
            class="relative overflow-hidden rounded-2xl border border-hairline-light dark:border-hairline-dark bg-navy-100/50 dark:bg-navy-950/60 group shadow-sm max-w-[240px] sm:max-w-[270px] mx-auto lg:max-w-none">
            <img src="/images/profil.webp" alt="Foto Profil Founder Awanbeo — Yodi Irawan (Awan)" width="400"
              height="500" fetchpriority="high"
              class="w-full aspect-[4/5] object-cover filter grayscale contrast-[1.05] group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-700 ease-out" />
          </div>

          <div class="space-y-2 pt-1 text-xs font-mono text-navy-600/70 dark:text-navy-400 max-w-sm mx-auto lg:max-w-none">
            <div class="flex justify-between py-1.5 border-b border-hairline-light dark:border-hairline-dark">
              <span class="text-navy-500/70 dark:text-navy-500">Founder</span>
              <span class="text-navy-900 dark:text-navy-100">Yodi Irawan (Awan)</span>
            </div>
            <div class="flex justify-between py-1.5 border-b border-hairline-light dark:border-hairline-dark">
              <span class="text-navy-500/70 dark:text-navy-500">Fokus</span>
              <span class="text-navy-900 dark:text-navy-100">Website · Aplikasi Web · Sistem Custom</span>
            </div>
            <div class="flex justify-between py-1.5">
              <span class="text-navy-500/70 dark:text-navy-500">Status</span>
              <span class="text-navy-900 dark:text-navy-100 font-medium flex items-center gap-1.5">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Terbuka untuk Kolaborasi
              </span>
            </div>
          </div>
        </div>

      </div>

    </div>
  </section>
</template>
