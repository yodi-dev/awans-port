<script setup lang="ts">
import FadeIn from '~/components/common/FadeIn.vue'

const stackCategories = [
  {
    name: 'Backend & Sistem',
    skills: ['Laravel', 'PHP', 'MySQL', 'REST API', 'Eloquent ORM', 'Database Architecture']
  },
  {
    name: 'Frontend & Reaktivitas',
    skills: ['Vue 3', 'Nuxt 3', 'Tailwind CSS', 'Livewire', 'TypeScript / JS']
  },
  {
    name: 'Infrastruktur & Delivery',
    skills: ['Cloudflare Pages', 'Git & GitHub', 'Linux VPS / Server', 'Postman']
  }
]
</script>

<template>
  <section id="tentang" class="py-24 md:py-32 border-b border-hairline-light dark:border-hairline-dark">
    <div class="max-w-6xl mx-auto px-6">
      
      <!-- Section Header -->
      <FadeIn>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 pb-8 border-b border-hairline-light dark:border-hairline-dark">
          <div class="lg:col-span-8 space-y-3">
            <span class="font-mono text-xs uppercase tracking-caps text-navy-500/80 dark:text-navy-400">
              [ 03 — Latar Belakang & Filosofi ]
            </span>
            <h2 class="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
              Teknologi yang Memanusiakan Pengguna
            </h2>
          </div>
          <div class="lg:col-span-4 lg:text-right">
            <p class="text-sm text-navy-600/70 dark:text-navy-400 leading-relaxed font-normal">
              Pendidikan TIK sebagai jembatan empati antara kode dan pengguna awam.
            </p>
          </div>
        </div>
      </FadeIn>

      <!-- Narrative & Technical Competency Columns -->
      <FadeIn :delay="150">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          <!-- Left: Personal Story & Manifesto -->
          <div class="lg:col-span-7 space-y-6 text-navy-800 dark:text-navy-200 text-base sm:text-lg leading-relaxed font-normal">
            <p>
              Menyelesaikan studi di bidang <strong>Pendidikan Teknologi Informasi & Komunikasi (Pendidikan TIK)</strong> dan berakar di Sumatera serta beraktivitas di Yogyakarta, saya melihat bahwa kegagalan adopsi sistem digital di sekolah atau daerah jarang disebabkan oleh keterbatasan teknologi.
            </p>
            <p>
              Masalah utamanya hampir selalu sama: sistem yang dirancang terlalu rumit bagi staf lapangan, proses pelatihan yang minim, dan kebiasaan pengembang yang sulit diajak berkomunikasi menggunakan bahasa sehari-hari.
            </p>
            <p class="text-navy-600 dark:text-navy-400 text-sm sm:text-base">
              Sebagai solo software engineer, saya memegang tiga prinsip: <em>menghilangkan friksi bagi pengguna awam</em>, <em>menjaga arsitektur kode tetap bersih dan mandiri</em>, serta <em>memberikan pendampingan langsung hingga sistem benar-benar berjalan alami dalam keseharian operasional.</em>
            </p>
          </div>

          <!-- Right: Technical Toolkit Index -->
          <div class="lg:col-span-5 space-y-8">
            <div class="space-y-6">
              <span class="font-mono text-xs uppercase tracking-caps text-navy-500/70 dark:text-navy-400 block pb-2 border-b border-hairline-light dark:border-hairline-dark font-bold">
                Spesifikasi Keahlian Teknis
              </span>

              <div class="space-y-6">
                <div
                  v-for="cat in stackCategories"
                  :key="cat.name"
                  class="space-y-2.5"
                >
                  <h3 class="font-mono text-xs text-navy-900 dark:text-navy-100 font-bold uppercase tracking-caps">
                    {{ cat.name }}
                  </h3>
                  <div class="flex flex-wrap gap-x-3 gap-y-1.5 text-xs font-mono text-navy-600/80 dark:text-navy-400">
                    <span
                      v-for="skill in cat.skills"
                      :key="skill"
                      class="after:content-['·'] last:after:content-none after:ml-3"
                    >
                      {{ skill }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- Base Note -->
              <div class="pt-6 border-t border-hairline-light dark:border-hairline-dark text-xs font-mono text-navy-500/80 dark:text-navy-400 space-y-1">
                <div>OWNER &amp; LEAD ENGINEER: Yodi Irawan (Awan)</div>
                <div>LOKASI: Sarolangun, Jambi &amp; D.I. Yogyakarta — Indonesia</div>
                <div>METODE: Daring (Remote) / Kunjungan Lapangan Berdasarkan Kesepakatan</div>
              </div>
            </div>
          </div>

        </div>
      </FadeIn>

    </div>
  </section>
</template>
