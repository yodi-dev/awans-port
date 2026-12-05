// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  nitro: {
    preset: 'cloudflare-pages',
    prerender: {
      crawlLinks: true,
      routes: ['/', '/projects', '/blog']
    }
  },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/content',
    '@vueuse/nuxt'
  ],

  tailwindcss: {
    cssPath: '~/assets/css/main.css',
    configPath: 'tailwind.config.js'
  },

  content: {
    highlight: {
      theme: 'github-dark'
    }
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'id'
      },
      title: "Awanbeo | Rekayasa Web & Produk Digital Mandiri",
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Awanbeo membangun sistem web dan produk digital yang fungsional, mandiri, dan ramah pengguna awam untuk UMKM, institusi pendidikan, dan layanan daerah.'
        },
        { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
        { property: 'og:site_name', content: 'Awanbeo' },
        { property: 'og:locale', content: 'id_ID' },
        { property: 'og:title', content: "Awanbeo | Rekayasa Web & Produk Digital Mandiri" },
        { property: 'og:description', content: 'Membangun sistem web terpadu, produk digital mandiri, dan solusi ramah pengguna awam untuk UMKM, sekolah, dan institusi daerah.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: 'https://awanbeo.my.id/og-image.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:type', content: 'image/png' },
        { name: 'theme-color', content: '#1B2C45' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:creator', content: '@awanbeo' },
        { name: 'twitter:title', content: "Awanbeo | Rekayasa Web & Produk Digital Mandiri" },
        { name: 'twitter:description', content: 'Awanbeo membangun sistem web dan produk digital yang fungsional, mandiri, dan ramah pengguna awam.' },
        { name: 'twitter:image', content: 'https://awanbeo.my.id/og-image.png' }
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon-48x48.png' },
        { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap' }
      ]
    }
  }
})
