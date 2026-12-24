<script setup lang="ts">
import { ArrowDownRight, ArrowUpRight } from '@lucide/vue'
</script>

<template>
  <section
    class="pt-10 pb-16 md:pt-14 md:pb-20 border-b border-hairline-light dark:border-hairline-dark overflow-hidden">
    <div class="max-w-6xl mx-auto px-6">

      <!-- Main Grid Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

        <!-- Left Statement (Tight, Balanced 2-Line Headline) -->
        <div class="lg:col-span-8 space-y-6">
          <h1
            class="text-3xl sm:text-5xl lg:text-[3.15rem] font-bold text-navy-900 dark:text-navy-50 tracking-editorial leading-[1.12] [text-wrap:balance] animate-fade-up">
            Web &amp; aplikasi yang ramah pengguna.
          </h1>

          <p
            class="text-base sm:text-lg text-navy-800/80 dark:text-navy-200/80 leading-relaxed max-w-lg [text-wrap:balance] font-normal animate-fade-up [animation-delay:120ms]">
            Produk digital mandiri, web custom untuk klien, dan arsip eksplorasi rekayasa web.
          </p>

          <!-- Action Buttons -->
          <div class="pt-2 flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm font-mono animate-fade-up [animation-delay:240ms]">
            <a href="#produk"
              class="inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-navy-900 text-white hover:bg-navy-800 dark:bg-navy-100 dark:text-navy-950 dark:hover:bg-white active:scale-[0.98] transition-all shadow-sm group">
              <span>Jelajahi Produk</span>
              <ArrowDownRight
                class="w-4 h-4 stroke-[1.5] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </a>

            <a href="#proyek"
              class="inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark text-navy-800 dark:text-navy-200 hover:text-navy-950 dark:hover:text-white hover:border-navy-400 dark:hover:border-navy-600 active:scale-[0.98] transition-all group">
              <span>Karya Custom</span>
              <ArrowDownRight
                class="w-4 h-4 stroke-[1.5] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </a>

            <a href="https://wa.me/6285183310065?text=Halo%20Awan,%20saya%20tertarik%20berkonsultasi%20mengenai%20pembuatan%20sistem%20web."
              target="_blank" rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-2.5 py-2 text-navy-600 dark:text-navy-400 hover:text-navy-950 dark:hover:text-white transition-colors group">
              <span class="underline underline-offset-4">Konsultasi</span>
              <ArrowUpRight
                class="w-4 h-4 stroke-[1.5] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>

        <!-- Right Side: Editorial Portrait & Specs -->
        <div class="lg:col-span-4 space-y-5 lg:max-w-[330px] lg:w-full lg:ml-auto animate-fade-up [animation-delay:180ms]">
          <div
            class="relative overflow-hidden rounded-2xl border border-hairline-light dark:border-hairline-dark bg-navy-100/50 dark:bg-navy-950/60 group shadow-sm">
            <img src="/images/profil.webp" alt="Foto Profil Founder Awanbeo — Yodi Irawan (Awan)" width="400"
              height="500" fetchpriority="high"
              class="w-full aspect-[4/5] object-cover filter grayscale contrast-[1.05] group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-700 ease-out" />
          </div>

          <div class="space-y-2 pt-1 text-xs font-mono text-navy-600/70 dark:text-navy-400">
            <div class="flex justify-between py-1.5 border-b border-hairline-light dark:border-hairline-dark">
              <span class="text-navy-500/70 dark:text-navy-500">Founder</span>
              <span class="text-navy-900 dark:text-navy-100">Yodi Irawan (Awan)</span>
            </div>
            <div class="flex justify-between py-1.5 border-b border-hairline-light dark:border-hairline-dark">
              <span class="text-navy-500/70 dark:text-navy-500">Fokus</span>
              <span class="text-navy-900 dark:text-navy-100">Web App · PWA · Custom</span>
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
