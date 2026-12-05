<script setup lang="ts">
import HeroSection from '~/components/home/HeroSection.vue'
import SolutionsSection from '~/components/home/SolutionsSection.vue'
import ProjectsSection from '~/components/home/ProjectsSection.vue'
import AboutSection from '~/components/home/AboutSection.vue'
import ContactSection from '~/components/home/ContactSection.vue'

useSeoMeta({
  title: 'Awanbeo | Rekayasa Web & Produk Digital Mandiri',
  description: 'Awanbeo membangun sistem web dan produk digital fungsional, mandiri, dan ramah pengguna awam untuk UMKM, institusi pendidikan, dan layanan daerah.',
  ogTitle: 'Awanbeo | Rekayasa Web & Produk Digital Mandiri',
  ogDescription: 'Awanbeo membangun sistem web dan produk digital fungsional, mandiri, dan ramah pengguna awam untuk UMKM, institusi pendidikan, dan layanan daerah.',
  ogUrl: 'https://awanbeo.my.id/',
  ogImage: 'https://awanbeo.my.id/og-image.png',
  twitterCard: 'summary_large_image',
  twitterImage: 'https://awanbeo.my.id/og-image.png'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://awanbeo.my.id/' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': 'https://awanbeo.my.id/#website',
            'url': 'https://awanbeo.my.id/',
            'name': 'Awanbeo',
            'description': 'Awanbeo membangun sistem web dan produk digital fungsional, mandiri, dan ramah pengguna awam.',
            'inLanguage': 'id-ID'
          },
          {
            '@type': 'Person',
            '@id': 'https://awanbeo.my.id/#person',
            'name': 'Yodi Irawan',
            'alternateName': 'Awanbeo',
            'jobTitle': 'Founder & Lead Software Engineer at Awanbeo',
            'url': 'https://awanbeo.my.id/',
            'image': 'https://awanbeo.my.id/images/profil.webp',
            'knowsAbout': [
              'Web Engineering',
              'Laravel',
              'Vue.js',
              'Nuxt 3',
              'CodeIgniter 4',
              'Pendidikan TIK',
              'Sistem Informasi Sekolah',
              'Aplikasi Kasir POS'
            ],
            'sameAs': [
              'https://github.com/yodi-dev',
              'https://www.linkedin.com/in/yodi-irawan/'
            ]
          }
        ]
      })
    }
  ]
})
</script>

<template>
  <div>
    <HeroSection />
    <SolutionsSection />
    <ProjectsSection />
    <AboutSection />
    <ContactSection />
  </div>
</template>

