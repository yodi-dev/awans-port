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
    '@vueuse/nuxt',
    '@vercel/analytics/nuxt'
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
      title: "Awanbeo Web Studio | Aplikasi Web, Produk Digital & Sistem Custom",
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Awanbeo Web Studio merancang website, produk digital mandiri (Kasiry, Cataty, Undangy), dan sistem web custom yang rapi serta mudah digunakan.'
        },
        { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
        { property: 'og:site_name', content: 'Awanbeo' },
        { property: 'og:locale', content: 'id_ID' },
        { property: 'og:title', content: "Awanbeo Web Studio | Aplikasi Web, Produk Digital & Sistem Custom" },
        { property: 'og:description', content: 'Showcase produk digital mandiri dan sistem web custom untuk bisnis maupun personal oleh Awanbeo Web Studio.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: 'https://awanbeo.my.id/og-image.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:type', content: 'image/png' },
        { name: 'theme-color', content: '#1B2C45' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:creator', content: '@awanbeo' },
        { name: 'twitter:title', content: "Awanbeo Web Studio | Aplikasi Web, Produk Digital & Sistem Custom" },
        { name: 'twitter:description', content: 'Website, produk digital mandiri, dan sistem web custom yang rapi dan mudah digunakan.' },
        { name: 'twitter:image', content: 'https://awanbeo.my.id/og-image.png' }
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon-48x48.png' },
        { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap' }
      ]
    }
  }
})
