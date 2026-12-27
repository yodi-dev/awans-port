<script setup lang="ts">
import { ArrowLeft, ArrowUpRight } from '@lucide/vue'

const route = useRoute()
const { data: post } = await useAsyncData(`content-${route.path}`, () =>
  queryContent(route.path).findOne()
)

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Artikel tidak ditemukan' })
}

useSeoMeta({
  title: () => `${post.value?.title || 'Artikel'} | Awanbeo Web Studio`,
  description: () => post.value?.description || '',
  ogTitle: () => `${post.value?.title || 'Artikel'} | Awanbeo Web Studio`,
  ogDescription: () => post.value?.description || '',
  ogType: 'article',
  ogUrl: () => `https://awanbeo.my.id${route.path}`,
  ogImage: 'https://awanbeo.my.id/og-image.png',
  twitterCard: 'summary_large_image',
  twitterImage: 'https://awanbeo.my.id/og-image.png',
  articlePublishedTime: () => post.value?.date,
  articleAuthor: ['Yodi Irawan']
})

useHead({
  link: [
    { rel: 'canonical', href: `https://awanbeo.my.id${route.path}` }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: computed(() =>
        JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BlogPosting',
              '@id': `https://awanbeo.my.id${route.path}#article`,
              'headline': post.value?.title,
              'description': post.value?.description,
              'datePublished': post.value?.date,
              'dateModified': post.value?.date,
              'mainEntityOfPage': `https://awanbeo.my.id${route.path}`,
              'inLanguage': 'id-ID',
              'image': 'https://awanbeo.my.id/og-image.png',
              'author': {
                '@type': 'Person',
                'name': 'Yodi Irawan',
                'alternateName': 'Awan',
                'url': 'https://awanbeo.my.id/'
              },
              'publisher': {
                '@type': 'Organization',
                'name': 'Awanbeo',
                'url': 'https://awanbeo.my.id/'
              }
            },
            {
              '@type': 'BreadcrumbList',
              '@id': `https://awanbeo.my.id${route.path}#breadcrumb`,
              'itemListElement': [
                {
                  '@type': 'ListItem',
                  'position': 1,
                  'name': 'Beranda',
                  'item': 'https://awanbeo.my.id/'
                },
                {
                  '@type': 'ListItem',
                  'position': 2,
                  'name': 'Jurnal',
                  'item': 'https://awanbeo.my.id/blog'
                },
                {
                  '@type': 'ListItem',
                  'position': 3,
                  'name': post.value?.title,
                  'item': `https://awanbeo.my.id${route.path}`
                }
              ]
            }
          ]
        })
      )
    }
  ]
})
</script>

<template>
  <div class="pt-8 pb-16 md:pt-10 md:pb-20 max-w-2xl mx-auto px-6">
    
    <!-- Return Navigation -->
    <NuxtLink
      to="/blog"
      class="inline-flex items-center gap-2 py-2 -my-2 text-xs font-mono uppercase tracking-caps text-navy-500/80 hover:text-navy-950 dark:hover:text-white mb-8 transition-colors group"
    >
      <ArrowLeft class="w-3.5 h-3.5 stroke-[1.5] group-hover:-translate-x-1 transition-transform" />
      <span>Kembali ke Indeks Jurnal</span>
    </NuxtLink>

    <article v-if="post" class="space-y-10 animate-fade-in">
      
      <!-- Article Header -->
      <header class="space-y-6 pb-8 border-b border-hairline-light dark:border-hairline-dark">
        <!-- Metadata -->
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono uppercase tracking-caps text-navy-500/80 dark:text-navy-400">
          <span class="text-navy-900 dark:text-navy-100 font-bold">
            {{ post.category || 'Artikel' }}
          </span>
          <span class="inline-flex items-center gap-2 whitespace-nowrap">
            <span>{{ post.date }}</span>
            <span v-if="post.readTime" aria-hidden="true">·</span>
            <span v-if="post.readTime">{{ post.readTime }} baca</span>
          </span>
        </div>

        <!-- Headline -->
        <h1 class="text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-navy-900 dark:text-navy-50 tracking-editorial leading-[1.18] [text-wrap:balance]">
          {{ post.title }}
        </h1>

        <!-- Excerpt / Dek -->
        <p class="text-lg text-navy-700/80 dark:text-navy-300/80 leading-relaxed font-normal">
          {{ post.description }}
        </p>
      </header>

      <!-- Editorial Body Reading Content -->
      <div class="article-prose text-navy-900 dark:text-navy-100 text-base leading-[1.85] font-normal">
        <ContentRenderer :value="post" />
      </div>

      <!-- Article Footer / Invitation -->
      <footer class="pt-12 border-t border-hairline-light dark:border-hairline-dark mt-16 space-y-6">
        <div class="space-y-2">
          <span class="font-mono text-xs uppercase tracking-caps text-navy-500/80 dark:text-navy-400 block font-semibold">
            [ Kolaborasi & Tanya Jawab ]
          </span>
          <h3 class="text-xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial [text-wrap:balance]">
            Punya alur kerja yang ingin dibuatkan web atau aplikasi?
          </h3>
          <p class="text-sm text-navy-600/80 dark:text-navy-400 leading-relaxed">
            Ceritakan alur kerja yang ingin dirapikan — terbuka untuk diskusi santai tanpa perlu dokumen teknis yang rumit.
          </p>
        </div>

        <div class="pt-2">
          <a
            :href="`https://wa.me/6285183310065?text=Halo%20Awan,%20saya%20membaca%20artikel%20'${encodeURIComponent(post.title)}'%20dan%20tertarik%20konsultasi.`"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 py-2 -my-2 text-xs font-mono font-medium text-navy-900 dark:text-navy-100 hover:text-navy-600 dark:hover:text-white transition-colors underline underline-offset-4"
          >
            <span>Mulai Diskusi via WhatsApp</span>
            <ArrowUpRight class="w-3.5 h-3.5 stroke-[1.5]" />
          </a>
        </div>
      </footer>

    </article>
  </div>
</template>

<style scoped>
.article-prose :deep(p) {
  margin-bottom: 1.25rem;
}

.article-prose :deep(p:last-child) {
  margin-bottom: 0;
}

.article-prose :deep(h2) {
  @apply text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial;
  line-height: 1.25;
  margin-top: 2.5rem;
  margin-bottom: 1rem;
}

.article-prose :deep(h3) {
  @apply text-xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial;
  line-height: 1.3;
  margin-top: 2rem;
  margin-bottom: 0.75rem;
}

.article-prose :deep(ol) {
  list-style-type: decimal;
  padding-left: 1.5rem;
  margin-bottom: 1.5rem;
}

.article-prose :deep(ol > li) {
  margin-bottom: 0.625rem;
}

.article-prose :deep(ul) {
  list-style: none;
  padding-left: 0;
  margin-bottom: 1.5rem;
}

.article-prose :deep(ul > li) {
  position: relative;
  padding-left: 1.25rem;
  margin-bottom: 0.625rem;
}

.article-prose :deep(ul > li)::before {
  content: '―';
  position: absolute;
  left: 0;
  @apply text-navy-400 dark:text-navy-600;
}

.article-prose :deep(strong) {
  @apply font-semibold text-navy-950 dark:text-white;
}

.article-prose :deep(p a),
.article-prose :deep(li a) {
  @apply underline underline-offset-4 decoration-navy-400 dark:decoration-navy-500 text-navy-950 dark:text-white font-medium hover:text-navy-600 dark:hover:text-navy-300 transition-colors;
}

.article-prose :deep(h2 a),
.article-prose :deep(h3 a) {
  font-weight: inherit;
  text-decoration: none;
}
</style>
