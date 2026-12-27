<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  BookOpen,
  Cpu,
  MessageCircle,
  HardDrive,
  CheckCircle2,
  ShieldCheck,
  Server,
  Zap,
  Clock,
  Globe,
  LayoutDashboard
} from '@lucide/vue'

type DocTabId = 'guide' | 'tech'
const docTabs: Array<{ id: DocTabId; label: string }> = [
  { id: 'guide', label: '1. Client Handover Guide' },
  { id: 'tech', label: '2. Architecture & Cloud ($0/mo)' }
]

const activeTab = ref<DocTabId>('guide')
const tabRefs = ref<HTMLButtonElement[]>([])

const docsOrigin = useDocsOrigin()
const backTo = computed(() =>
  docsOrigin.value === 'home' ? '/#proyek' : '/projects/jeff-photography'
)
const backLabel = computed(() =>
  docsOrigin.value === 'home' ? 'Back to Home' : 'Back to Project Details'
)

const handleTabKeydown = async (event: KeyboardEvent, index: number) => {
  let targetIndex = -1
  if (event.key === 'ArrowRight') {
    targetIndex = (index + 1) % docTabs.length
  } else if (event.key === 'ArrowLeft') {
    targetIndex = (index - 1 + docTabs.length) % docTabs.length
  } else if (event.key === 'Home') {
    targetIndex = 0
  } else if (event.key === 'End') {
    targetIndex = docTabs.length - 1
  }

  if (targetIndex !== -1) {
    event.preventDefault()
    activeTab.value = docTabs[targetIndex].id
    await nextTick()
    const targetBtn = tabRefs.value[targetIndex]
    targetBtn?.focus()
    targetBtn?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }
}

useSeoMeta({
  title: 'Client Guide & Case Study: Jef Lee Photography | Awanbeo Web Studio',
  description: 'Client handover guide and decoupled architecture case study for Jef Lee Photography (Australia), built by Awanbeo Web Studio with zero monthly server cost.',
  ogTitle: 'Client Guide & Case Study: Jef Lee Photography | Awanbeo Web Studio',
  ogDescription: 'Decoupled architecture: Nuxt 3 public portfolio, Laravel 12 headless CMS dashboard, Cloudflare R2, and TiDB Serverless.',
  ogType: 'article',
  ogUrl: 'https://awanbeo.my.id/docs/jeff-photography',
  ogImage: 'https://awanbeo.my.id/images/jeff/preview1.jpeg',
  twitterCard: 'summary_large_image',
  twitterImage: 'https://awanbeo.my.id/images/jeff/preview1.jpeg'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://awanbeo.my.id/docs/jeff-photography' }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        'headline': 'Jef Lee Photography — Decoupled Platform & Client Handover Guide',
        'description': 'Technical documentation and operational client guide for Jef Lee Photography.',
        'author': {
          '@type': 'Person',
          'name': 'Yodi Irawan',
          'url': 'https://awanbeo.my.id'
        },
        'publisher': {
          '@type': 'Organization',
          'name': 'Awanbeo',
          'url': 'https://awanbeo.my.id'
        },
        'inLanguage': 'en-AU'
      })
    }
  ]
})
</script>

<template>
  <div class="pt-8 pb-16 md:pt-10 md:pb-20 bg-canvas-light dark:bg-canvas-dark min-h-screen transition-colors duration-300">
    <div class="max-w-5xl mx-auto px-6 space-y-12">

      <!-- Top Navigation & Client Meta -->
      <div class="flex flex-wrap items-center justify-between gap-4 text-xs font-mono border-b border-hairline-light dark:border-hairline-dark pb-6">
        <NuxtLink
          :to="backTo"
          class="inline-flex items-center gap-2 text-navy-600 dark:text-navy-400 hover:text-navy-950 dark:hover:text-white transition-colors"
        >
          <ArrowLeft class="w-3.5 h-3.5 stroke-[1.5]" />
          <span>{{ backLabel }}</span>
        </NuxtLink>

        <div class="flex items-center gap-2 text-navy-500/80 dark:text-navy-400">
          <span>Client: Jef Lee Photography</span>
          <span>·</span>
          <span>Sydney, Australia</span>
        </div>
      </div>

      <!-- Hero Header -->
      <header class="space-y-6">
        <span class="font-mono text-xs uppercase tracking-caps text-navy-500/80 dark:text-navy-400 block font-semibold">
          [ Documentation &amp; Client Handover ]
        </span>

        <h1 class="text-3xl sm:text-5xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial leading-tight [text-wrap:balance]">
          Jef Lee Photography — Platform Guide
        </h1>

        <p class="text-base sm:text-lg text-navy-700/80 dark:text-navy-300/80 leading-relaxed font-normal max-w-3xl">
          Editorial photography showcase and booking system designed with Japanese minimalist aesthetics, edge performance, and zero monthly server infrastructure cost.
        </p>

        <!-- Dedicated Two-Part System Cards: Public Website vs Admin Dashboard -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          <!-- Part 1: Public Website -->
          <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark flex flex-col justify-between gap-5 shadow-sm">
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-caps text-navy-900 dark:text-navy-100">
                  <Globe class="w-4 h-4 stroke-[1.5]" />
                  <span>01. Public Portfolio Website</span>
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                  Live Preview
                </span>
              </div>
              <p class="text-xs text-navy-600 dark:text-navy-400 leading-relaxed">
                Static-generated Nuxt 3 frontend hosted on Cloudflare Pages. Features 11 photography themes, keyboard-friendly lightbox galleries, and direct photoshoot booking.
              </p>
            </div>

            <div>
              <a
                href="https://jef-lee.pages.dev/"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-900 text-white dark:bg-navy-100 dark:text-navy-950 text-xs font-mono font-semibold hover:bg-navy-800 dark:hover:bg-white transition-colors"
              >
                <span>Open Public Website</span>
                <ExternalLink class="w-3.5 h-3.5 stroke-[1.5]" />
              </a>
            </div>
          </div>

          <!-- Part 2: Admin Dashboard CMS -->
          <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark flex flex-col justify-between gap-5 shadow-sm">
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-caps text-navy-900 dark:text-navy-100">
                  <LayoutDashboard class="w-4 h-4 stroke-[1.5]" />
                  <span>02. Admin Dashboard CMS</span>
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-amber-500/15 text-amber-800 dark:text-amber-300">
                  Demo Soon
                </span>
              </div>
              <p class="text-xs text-navy-600 dark:text-navy-400 leading-relaxed">
                Headless Laravel 12 management panel for uploading albums, setting the 21:9 hero focal point, and handling client bookings. Currently in client discussion prior to public demo setup.
              </p>
            </div>

            <div class="flex items-center gap-2 text-xs font-mono text-amber-800 dark:text-amber-300">
              <Clock class="w-3.5 h-3.5 stroke-[1.5]" />
              <span>Public demo access coming soon</span>
            </div>
          </div>
        </div>
      </header>

      <!-- Accessible Tabs Navigation -->
      <div>
        <div
          role="tablist"
          aria-label="Jef Lee Photography Documentation Sections"
          class="flex overflow-x-auto gap-8 border-b border-hairline-light dark:border-hairline-dark"
        >
          <button
            v-for="(tab, index) in docTabs"
            :key="tab.id"
            :ref="(el) => { if (el) tabRefs[index] = el as HTMLButtonElement }"
            type="button"
            role="tab"
            :id="`doc-tab-${tab.id}`"
            :aria-selected="activeTab === tab.id"
            :tabindex="activeTab === tab.id ? 0 : -1"
            @click="activeTab = tab.id"
            @keydown="handleTabKeydown($event, index)"
            class="doc-tab flex-none relative py-4 text-xs sm:text-sm font-mono uppercase tracking-caps whitespace-nowrap text-navy-500 dark:text-navy-400 hover:text-navy-900 dark:hover:text-navy-100 transition-colors focus:outline-none"
          >
            <span class="inline-flex items-center gap-2">
              <BookOpen v-if="tab.id === 'guide'" class="w-4 h-4 stroke-[1.5]" />
              <Cpu v-else class="w-4 h-4 stroke-[1.5]" />
              <span>{{ tab.label }}</span>
            </span>
          </button>
        </div>

        <!-- TAB 1: CLIENT HANDOVER GUIDE (ENGLISH) -->
        <div
          role="tabpanel"
          aria-labelledby="doc-tab-guide"
          :hidden="activeTab !== 'guide'"
          :tabindex="activeTab === 'guide' ? 0 : undefined"
        >
          <div class="pt-10 space-y-12">
            <!-- Quick Nav Strip -->
            <nav aria-label="Guide sections" class="p-4 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark flex flex-wrap items-center gap-2 text-xs font-mono">
              <span class="text-navy-500 font-bold uppercase mr-2">Jump to:</span>
              <a href="#guide-login" class="px-2.5 py-1 rounded bg-canvas-light dark:bg-canvas-dark hover:text-navy-950 dark:hover:text-white transition">01. Access</a>
              <a href="#guide-hero" class="px-2.5 py-1 rounded bg-canvas-light dark:bg-canvas-dark hover:text-navy-950 dark:hover:text-white transition">02. Studio Banner</a>
              <a href="#guide-portfolio" class="px-2.5 py-1 rounded bg-canvas-light dark:bg-canvas-dark hover:text-navy-950 dark:hover:text-white transition">03. 11 Themes</a>
              <a href="#guide-booking" class="px-2.5 py-1 rounded bg-canvas-light dark:bg-canvas-dark hover:text-navy-950 dark:hover:text-white transition">04. Booking &amp; WhatsApp</a>
              <a href="#guide-tips" class="px-2.5 py-1 rounded bg-canvas-light dark:bg-canvas-dark hover:text-navy-950 dark:hover:text-white transition">05. Image Optimization</a>
            </nav>

            <!-- Module 1: Dashboard Access & Security -->
            <section id="guide-login" class="space-y-4">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg bg-navy-900 text-white dark:bg-white dark:text-navy-950 flex items-center justify-center font-mono font-bold text-xs">
                  01
                </div>
                <h2 class="text-xl sm:text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
                  Dashboard Access &amp; Account Security
                </h2>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div class="md:col-span-2 p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-4 leading-relaxed text-navy-700 dark:text-navy-300">
                  <p>
                    The Admin Dashboard works on both desktop and mobile browsers. Your private login URL and initial credentials are shared directly upon handover.
                  </p>
                  <ul class="space-y-2 list-disc list-inside">
                    <li>Sign in using your assigned admin email address and password.</li>
                    <li>Check <strong>Remember Me</strong> to keep your session active on trusted devices.</li>
                    <li><strong>Change Password:</strong> Open the profile menu in the top-right corner, select <em>Profile</em>, and fill out the <em>Update Password</em> form.</li>
                  </ul>
                </div>

                <div class="p-6 rounded-2xl border border-amber-500/20 bg-amber-500/5 text-amber-900 dark:text-amber-200 text-xs space-y-3 leading-relaxed">
                  <div class="flex items-center gap-2 font-bold font-mono uppercase tracking-caps text-amber-800 dark:text-amber-300">
                    <Clock class="w-4 h-4" />
                    <span>Cold-Start Note</span>
                  </div>
                  <p>
                    Because the backend runs on a cost-free cloud tier, if the dashboard has been idle for more than 15 minutes, the first request takes around <strong>15–25 seconds</strong> to wake up. Subsequent actions run at normal speed.
                  </p>
                </div>
              </div>
            </section>

            <!-- Module 2: Hero Studio 21:9 & Focal Point Slider -->
            <section id="guide-hero" class="space-y-4 pt-6 border-t border-hairline-light dark:border-hairline-dark">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg bg-navy-900 text-white dark:bg-white dark:text-navy-950 flex items-center justify-center font-mono font-bold text-xs">
                  02
                </div>
                <h2 class="text-xl sm:text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
                  21:9 Studio Banner &amp; Rule-of-Thirds Focal Point
                </h2>
              </div>

              <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-6">
                <p class="text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
                  The homepage hero uses a cinematic <strong>21:9</strong> aspect ratio. Under <strong>Public Profile</strong> in the dashboard, you can switch between two display modes:
                </p>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                  <div class="p-5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark space-y-2.5">
                    <span class="font-mono uppercase tracking-caps text-navy-500 font-bold block">Option A: Automatic Highlight</span>
                    <p class="text-navy-700 dark:text-navy-300 leading-relaxed">
                      Enable <em>Use Highlighted Portfolio Photo</em>. The homepage automatically showcases your latest starred work and links visitors straight to that album when clicked.
                    </p>
                  </div>

                  <div class="p-5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark space-y-2.5">
                    <span class="font-mono uppercase tracking-caps text-navy-500 font-bold block">Option B: Custom 21:9 Banner</span>
                    <p class="text-navy-700 dark:text-navy-300 leading-relaxed">
                      Upload a dedicated seasonal or promotional banner. Use the <strong>Vertical Focal Point Slider (0% – 100%)</strong> with a live <em>Rule of Thirds</em> grid overlay so subjects stay framed properly on both mobile and desktop screens.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <!-- Module 3: 11 Photography Themes & Gallery -->
            <section id="guide-portfolio" class="space-y-4 pt-6 border-t border-hairline-light dark:border-hairline-dark">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg bg-navy-900 text-white dark:bg-white dark:text-navy-950 flex items-center justify-center font-mono font-bold text-xs">
                  03
                </div>
                <h2 class="text-xl sm:text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
                  Portfolio Management Across 11 Themes
                </h2>
              </div>

              <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-6">
                <p class="text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
                  All works are organized into 11 curated photography categories:
                </p>

                <div class="flex flex-wrap gap-2 text-xs font-mono">
                  <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">01. Family</span>
                  <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">02. Portrait</span>
                  <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">03. Couple</span>
                  <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">04. Newborn</span>
                  <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">05. Work Documentary</span>
                  <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">06. Animal</span>
                  <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">07. Plant</span>
                  <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">08. Sports</span>
                  <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">09. Event</span>
                  <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">10. Celebration</span>
                  <span class="px-3 py-1 rounded-md bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">11. Travel</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
                  <div class="space-y-1.5 p-4 rounded-xl bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">
                    <span class="font-bold text-navy-900 dark:text-white block">Multi-Image Gallery</span>
                    <p class="text-navy-600 dark:text-navy-400">Upload a cover thumbnail plus multiple supporting photos to build an exhibition series on each project page.</p>
                  </div>

                  <div class="space-y-1.5 p-4 rounded-xl bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">
                    <span class="font-bold text-navy-900 dark:text-white block">Instant Status Toggle</span>
                    <p class="text-navy-600 dark:text-navy-400">Show or hide albums from the public gallery (<em>Publish</em>) and star favorites for the homepage (<em>Highlight</em>) in one click.</p>
                  </div>

                  <div class="space-y-1.5 p-4 rounded-xl bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">
                    <span class="font-bold text-navy-900 dark:text-white block">Trash Safety Net</span>
                    <p class="text-navy-600 dark:text-navy-400">Deleted albums move to <em>Trash</em> instead of vanishing immediately, so you can restore them anytime.</p>
                  </div>
                </div>
              </div>
            </section>

            <!-- Module 4: Booking & 1-Click WhatsApp -->
            <section id="guide-booking" class="space-y-4 pt-6 border-t border-hairline-light dark:border-hairline-dark">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg bg-navy-900 text-white dark:bg-white dark:text-navy-950 flex items-center justify-center font-mono font-bold text-xs">
                  04
                </div>
                <h2 class="text-xl sm:text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
                  Handling Bookings &amp; 1-Click WhatsApp
                </h2>
              </div>

              <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-6">
                <p class="text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
                  Whenever a prospective client submits a photoshoot inquiry through the public booking form:
                </p>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed">
                  <div class="p-5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark space-y-3">
                    <div class="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-caps font-mono">
                      <CheckCircle2 class="w-4 h-4 stroke-[2]" />
                      <span>Instant Email Notification</span>
                    </div>
                    <p class="text-navy-700 dark:text-navy-300">
                      An email summary is sent to your registered address with the client's name, selected theme/package, location, preferred date, and concept notes.
                    </p>
                  </div>

                  <div class="p-5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark space-y-3">
                    <div class="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-caps font-mono">
                      <MessageCircle class="w-4 h-4 stroke-[2]" />
                      <span>1-Click WhatsApp Follow-Up</span>
                    </div>
                    <p class="text-navy-700 dark:text-navy-300">
                      Inside both the notification email and the admin booking view, click <strong>Chat with Client on WhatsApp</strong> to open a direct conversation without manually saving their phone number.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <!-- Module 5: Cloudflare R2 & Image Optimization -->
            <section id="guide-tips" class="space-y-4 pt-6 border-t border-hairline-light dark:border-hairline-dark">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg bg-navy-900 text-white dark:bg-white dark:text-navy-950 flex items-center justify-center font-mono font-bold text-xs">
                  05
                </div>
                <h2 class="text-xl sm:text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
                  Cloudflare R2 Storage &amp; Image Optimization Tips
                </h2>
              </div>

              <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-4 text-xs leading-relaxed text-navy-700 dark:text-navy-300">
                <p>
                  All uploaded photos are stored in <strong>Cloudflare R2 Object Storage</strong> and served through a dedicated CDN domain:
                  <code class="px-2 py-0.5 rounded bg-canvas-light dark:bg-canvas-dark font-mono text-emerald-600 dark:text-emerald-400">https://cdn.awanbeo.my.id/...</code>
                </p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div class="p-4 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark space-y-1.5">
                    <span class="font-bold text-navy-900 dark:text-white block">Recommended Dimensions</span>
                    <p class="text-navy-600 dark:text-navy-400">Export landscape photos at 1920px–2560px wide, and portrait photos at 1200px–1600px wide.</p>
                  </div>
                  <div class="p-4 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark space-y-1.5">
                    <span class="font-bold text-navy-900 dark:text-white block">Optimal File Size</span>
                    <p class="text-navy-600 dark:text-navy-400">Keep files between <strong>300 KB – 800 KB</strong> (JPEG 80% quality or WebP) so galleries load instantaneously on mobile connections.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>

        <!-- TAB 2: TECHNICAL ARCHITECTURE (ENGLISH) -->
        <div
          role="tabpanel"
          aria-labelledby="doc-tab-tech"
          :hidden="activeTab !== 'tech'"
          :tabindex="activeTab === 'tech' ? 0 : undefined"
        >
          <div class="pt-10 space-y-12">
            <!-- Architecture Topology -->
            <section class="space-y-6">
              <div class="space-y-2">
                <span class="font-mono text-xs uppercase tracking-caps text-navy-500 font-bold block">
                  [ Decoupled Architecture ]
                </span>
                <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
                  Zero-Cost Cloud Topology ($0 / Month)
                </h2>
                <p class="text-sm text-navy-700 dark:text-navy-300 leading-relaxed max-w-3xl">
                  Instead of coupling the frontend and backend on a single paid VPS, the platform is split into independent services leveraging generous enterprise free-tier cloud infrastructure:
                </p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
                <div class="p-5 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
                  <div class="w-8 h-8 rounded-lg bg-navy-100 dark:bg-navy-900 text-navy-900 dark:text-white flex items-center justify-center">
                    <Zap class="w-4 h-4 stroke-[1.75]" />
                  </div>
                  <span class="text-navy-900 dark:text-white font-bold block">Public Web Client</span>
                  <p class="text-navy-600 dark:text-navy-400 text-[11px] leading-relaxed">
                    Nuxt 3 SSG hosted on Cloudflare Pages with global Anycast CDN and unlimited bandwidth.
                  </p>
                </div>

                <div class="p-5 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
                  <div class="w-8 h-8 rounded-lg bg-navy-100 dark:bg-navy-900 text-navy-900 dark:text-white flex items-center justify-center">
                    <Server class="w-4 h-4 stroke-[1.75]" />
                  </div>
                  <span class="text-navy-900 dark:text-white font-bold block">Headless API &amp; CMS</span>
                  <p class="text-navy-600 dark:text-navy-400 text-[11px] leading-relaxed">
                    Laravel 12 + Breeze running on Render Web Service (Docker FrankenPHP runtime).
                  </p>
                </div>

                <div class="p-5 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
                  <div class="w-8 h-8 rounded-lg bg-navy-100 dark:bg-navy-900 text-navy-900 dark:text-white flex items-center justify-center">
                    <HardDrive class="w-4 h-4 stroke-[1.75]" />
                  </div>
                  <span class="text-navy-900 dark:text-white font-bold block">Serverless Database</span>
                  <p class="text-navy-600 dark:text-navy-400 text-[11px] leading-relaxed">
                    TiDB Cloud Serverless (MySQL 8 compatible) on AWS Singapore with enforced SSL/TLS.
                  </p>
                </div>

                <div class="p-5 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
                  <div class="w-8 h-8 rounded-lg bg-navy-100 dark:bg-navy-900 text-navy-900 dark:text-white flex items-center justify-center">
                    <ShieldCheck class="w-4 h-4 stroke-[1.75]" />
                  </div>
                  <span class="text-navy-900 dark:text-white font-bold block">Object Storage</span>
                  <p class="text-navy-600 dark:text-navy-400 text-[11px] leading-relaxed">
                    Cloudflare R2 Storage (10 GB free, $0 egress fee) served via custom SSL CDN subdomain.
                  </p>
                </div>
              </div>
            </section>

            <!-- Technical Highlights -->
            <section class="space-y-6 pt-6 border-t border-hairline-light dark:border-hairline-dark">
              <h2 class="text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial">
                Engineering Highlights &amp; Reliability
              </h2>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed">
                <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
                  <div class="flex items-center gap-2 font-bold font-mono uppercase tracking-caps text-navy-900 dark:text-white">
                    <CheckCircle2 class="w-4 h-4 text-emerald-600" />
                    <span>Dual-Channel HTTPS Email Engine</span>
                  </div>
                  <p class="text-navy-700 dark:text-navy-300">
                    Bypasses cloud free-tier SMTP port blocks (25, 465, 587) by routing transactional booking emails through Resend and Brevo REST APIs over HTTPS Port 443 with a 5-second fail-fast timeout.
                  </p>
                </div>

                <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
                  <div class="flex items-center gap-2 font-bold font-mono uppercase tracking-caps text-navy-900 dark:text-white">
                    <CheckCircle2 class="w-4 h-4 text-emerald-600" />
                    <span>60 Automated Tests (224 Assertions)</span>
                  </div>
                  <p class="text-navy-700 dark:text-navy-300">
                    Comprehensive automated feature suite covering authentication lifecycles, role isolation, booking validation, multi-image gallery uploads, soft-delete trash recovery, and public API integrity.
                  </p>
                </div>

                <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
                  <div class="flex items-center gap-2 font-bold font-mono uppercase tracking-caps text-navy-900 dark:text-white">
                    <CheckCircle2 class="w-4 h-4 text-emerald-600" />
                    <span>Multiples-of-3 Exhibition Grid &amp; Lightbox</span>
                  </div>
                  <p class="text-navy-700 dark:text-navy-300">
                    Curated in multiples of 3 so the 3-column desktop layout never leaves awkward orphan gaps, paired with a full-resolution keyboard-navigable lightbox modal.
                  </p>
                </div>

                <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
                  <div class="flex items-center gap-2 font-bold font-mono uppercase tracking-caps text-navy-900 dark:text-white">
                    <CheckCircle2 class="w-4 h-4 text-emerald-600" />
                    <span>Editorial Error Recovery (error.vue)</span>
                  </div>
                  <p class="text-navy-700 dark:text-navy-300">
                    Custom Nuxt 3 error screen styled with a 35mm framing motif (<em>"Out of Frame"</em>) and a one-click return path to the exhibition gallery.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      <!-- Bottom Consultation Banner -->
      <div class="p-8 sm:p-12 rounded-3xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark shadow-sm space-y-6">
        <div class="max-w-3xl space-y-3">
          <span class="font-mono text-xs uppercase tracking-caps text-navy-500 font-bold block">
            [ Need a Similar Platform? ]
          </span>
          <h2 class="text-2xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial leading-tight">
            Want a fast, custom portfolio or booking system without heavy monthly server costs?
          </h2>
          <p class="text-sm sm:text-base text-navy-700/80 dark:text-navy-300/80 leading-relaxed font-normal">
            Awanbeo builds tailored web platforms that are clean, fast, and cost-effective for creative studios and growing businesses.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono">
          <a
            href="https://wa.me/6285183310065?text=Halo%20Awanbeo,%20saya%20melihat%20studi%20kasus%20Jef%20Lee%20Photography%20dan%20tertarik%20konsultasi%20sistem%20serupa."
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-navy-900 text-white dark:bg-white dark:text-navy-950 font-medium hover:bg-navy-800 dark:hover:bg-navy-100 transition-colors shadow-sm"
          >
            <span>Discuss via WhatsApp</span>
            <ArrowUpRight class="w-4 h-4 stroke-[1.5]" />
          </a>

          <a
            href="mailto:yodiirawan.jobs@gmail.com?subject=Inquiry%20Custom%20Portfolio%20Website"
            class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-hairline-light dark:border-hairline-dark text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white transition-colors"
          >
            <span>Send Email</span>
            <ExternalLink class="w-4 h-4 stroke-[1.5]" />
          </a>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
.doc-tab[aria-selected='true'] {
  @apply text-navy-950 dark:text-white font-semibold;
}

.doc-tab[aria-selected='true']::after {
  content: '';
  position: absolute;
  inset: auto 0 0;
  border-block-end: 2px solid currentColor;
}
</style>
