<script setup lang="ts">
import HeroSection from '~/components/home/HeroSection.vue'
import ProductsSection from '~/components/home/ProductsSection.vue'
import ProjectsSection from '~/components/home/ProjectsSection.vue'
import AboutSection from '~/components/home/AboutSection.vue'
import ContactSection from '~/components/home/ContactSection.vue'

useSeoMeta({
  title: 'Awanbeo Web Studio | Aplikasi Web, Produk Digital & Sistem Custom',
  description: 'Showcase produk digital mandiri (Kasiry, Cataty, Undangy), web custom pesanan klien, dan eksplorasi rekayasa web oleh Awanbeo Web Studio.',
  ogTitle: 'Awanbeo Web Studio | Aplikasi Web, Produk Digital & Sistem Custom',
  ogDescription: 'Aplikasi web, produk digital mandiri, dan sistem custom yang ramah pengguna awam.',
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
            'alternateName': 'Awanbeo Web Studio',
            'description': 'Aplikasi web, produk digital mandiri, dan sistem custom yang ramah pengguna awam.',
            'inLanguage': 'id-ID'
          },
          {
            '@type': 'Person',
            '@id': 'https://awanbeo.my.id/#person',
            'name': 'Yodi Irawan',
            'alternateName': 'Awanbeo',
            'jobTitle': 'Founder & Lead Engineer at Awanbeo Web Studio',
            'url': 'https://awanbeo.my.id/',
            'image': 'https://awanbeo.my.id/images/profil.webp',
            'knowsAbout': [
              'Web Engineering',
              'Progressive Web Apps (PWA)',
              'Laravel',
              'Vue.js',
              'Nuxt 3',
              'CodeIgniter 4',
              'Pendidikan TIK'
            ],
            'sameAs': [
              'https://github.com/yodi-dev'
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
    <ProductsSection />
    <ProjectsSection />
    <AboutSection />
    <ContactSection />
  </div>
</template>
