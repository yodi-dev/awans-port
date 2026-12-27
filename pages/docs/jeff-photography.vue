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
const docTabs: Array<{ id: DocTabId; label: string; shortLabel: string }> = [
  { id: 'guide', label: '1. Client Handover Guide', shortLabel: '1. Client Guide' },
  { id: 'tech', label: '2. Architecture & Cloud ($0/mo)', shortLabel: '2. Cloud ($0/mo)' }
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
  title: 'Client Guide & Case Study: Jef Lee — Writing & Photography | Awanbeo Web Studio',
  description: 'Client handover guide and decoupled architecture case study for Jef Lee (Australia), a personal writing and photography website with a Laravel 12 headless CMS running at $0/month.',
  ogTitle: 'Client Guide & Case Study: Jef Lee — Writing & Photography | Awanbeo Web Studio',
  ogDescription: 'Decoupled architecture: Nuxt 3 personal writing & photography website, Laravel 12 headless CMS, Cloudflare R2, and TiDB Serverless ($0/mo).',
  ogType: 'article',
  ogUrl: 'https://awanbeo.my.id/docs/jeff-photography',
  ogImage: 'https://awanbeo.my.id/images/jeff/banner.webp',
  ogImageType: 'image/webp',
  ogImageAlt: 'Jef Lee — Personal Writing & Photography Platform by Awanbeo',
  twitterCard: 'summary_large_image',
  twitterImage: 'https://awanbeo.my.id/images/jeff/banner.webp'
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
        'headline': 'Jef Lee — Writing & Photography Platform & Client Handover Guide',
        'description': 'Technical architecture case study and operational client handover guide for Jef Lee’s personal writing and photography platform.',
        'image': 'https://awanbeo.my.id/images/jeff/banner.webp',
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
      <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs font-mono border-b border-hairline-light dark:border-hairline-dark pb-5">
        <NuxtLink
          :to="backTo"
          class="inline-flex items-center gap-2 min-h-[44px] py-2 -my-2 whitespace-nowrap shrink-0 text-navy-600 dark:text-navy-400 hover:text-navy-950 dark:hover:text-white transition-colors"
        >
          <ArrowLeft class="w-3.5 h-3.5 stroke-[1.5]" />
          <span>{{ backLabel }}</span>
        </NuxtLink>

        <div class="flex items-center gap-2 text-navy-600 dark:text-navy-400 whitespace-nowrap">
          <span>Client: Jef Lee</span>
          <span>·</span>
          <span>Australia</span>
        </div>
      </div>

      <!-- Hero Header -->
      <header class="space-y-6">
        <span class="font-mono text-xs uppercase tracking-caps text-navy-600 dark:text-navy-400 block font-semibold">
          [ Documentation &amp; Client Handover ]
        </span>

        <h1 class="text-3xl sm:text-5xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial leading-tight [text-wrap:balance]">
          Jef Lee — Platform Guide
        </h1>

        <p class="text-base sm:text-lg text-navy-700/80 dark:text-navy-300/80 leading-relaxed font-normal max-w-3xl">
          Quiet personal space for writing and photography, designed with Japanese Washi editorial aesthetics, edge delivery, and zero monthly server cost.
        </p>

        <!-- Dedicated Two-Part System Cards: Public Website vs Admin Dashboard -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          <!-- Part 1: Public Website -->
          <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark flex flex-col justify-between gap-5 shadow-sm">
            <div class="space-y-2.5">
              <div class="flex items-start sm:items-center justify-between gap-3">
                <span class="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-caps text-navy-900 dark:text-navy-100">
                  <Globe class="w-4 h-4 stroke-[1.5] shrink-0" />
                  <span>01. Writing &amp; Photography Site</span>
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold whitespace-nowrap shrink-0 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                  Live Preview
                </span>
              </div>
              <p class="text-xs text-navy-600 dark:text-navy-400 leading-relaxed">
                Static-generated Nuxt 3 frontend on Cloudflare Pages featuring <code class="font-mono">/photography</code> galleries with keyboard lightbox, <code class="font-mono">/writing</code> essays, <code class="font-mono">/about</code>, and a direct <code class="font-mono">/contact</code> form.
              </p>
            </div>

            <div>
              <a
                href="https://jef-lee.pages.dev/"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto px-4 py-2.5 rounded-xl bg-navy-900 text-white dark:bg-navy-100 dark:text-navy-950 text-xs font-mono font-semibold hover:bg-navy-800 dark:hover:bg-white transition-colors"
              >
                <span>Open Public Website</span>
                <ExternalLink class="w-3.5 h-3.5 stroke-[1.5]" />
              </a>
            </div>
          </div>

          <!-- Part 2: Admin Dashboard CMS -->
          <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark flex flex-col justify-between gap-5 shadow-sm">
            <div class="space-y-2.5">
              <div class="flex items-start sm:items-center justify-between gap-3">
                <span class="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-caps text-navy-900 dark:text-navy-100">
                  <LayoutDashboard class="w-4 h-4 stroke-[1.5] shrink-0" />
                  <span>02. Admin Dashboard CMS</span>
                </span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold whitespace-nowrap shrink-0 bg-amber-500/15 text-amber-800 dark:text-amber-300">
                  Demo Soon
                </span>
              </div>
              <p class="text-xs text-navy-600 dark:text-navy-400 leading-relaxed">
                Headless Laravel 12 panel for managing photo series, personal essays, the 21:9 hero focal point, public profile, and incoming contact messages. Public demo setup coming soon.
              </p>
            </div>

            <div class="flex items-center gap-2 min-h-[44px] text-xs font-mono text-amber-800 dark:text-amber-300">
              <Clock class="w-3.5 h-3.5 stroke-[1.5] shrink-0" />
              <span>Public demo access coming soon</span>
            </div>
          </div>
        </div>
      </header>

      <!-- Accessible Tabs Navigation -->
      <div>
        <div
          role="tablist"
          aria-label="Jef Lee Platform Documentation Sections"
          class="grid grid-cols-2 sm:flex sm:gap-8 border-b border-hairline-light dark:border-hairline-dark"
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
            class="doc-tab relative flex items-center justify-center sm:justify-start min-h-[44px] py-3.5 sm:py-4 px-2 sm:px-0 text-[11px] sm:text-sm font-mono uppercase tracking-wide sm:tracking-caps whitespace-nowrap text-navy-600 dark:text-navy-400 hover:text-navy-900 dark:hover:text-navy-100 transition-colors focus:outline-none"
          >
            <span class="inline-flex items-center gap-1.5 sm:gap-2">
              <BookOpen v-if="tab.id === 'guide'" class="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.5] shrink-0" />
              <Cpu v-else class="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.5] shrink-0" />
              <span class="sm:hidden">{{ tab.shortLabel }}</span>
              <span class="hidden sm:inline">{{ tab.label }}</span>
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
            <nav aria-label="Guide sections" class="p-3 sm:p-4 rounded-xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark flex items-center gap-2 text-xs font-mono overflow-x-auto no-scrollbar sm:flex-wrap">
              <span class="text-navy-600 dark:text-navy-400 font-bold uppercase mr-1 whitespace-nowrap shrink-0">Jump to:</span>
              <a href="#guide-login" class="inline-flex items-center min-h-[36px] px-3 py-1.5 rounded-lg bg-canvas-light dark:bg-canvas-dark text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white transition whitespace-nowrap shrink-0">01. Access</a>
              <a href="#guide-hero" class="inline-flex items-center min-h-[36px] px-3 py-1.5 rounded-lg bg-canvas-light dark:bg-canvas-dark text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white transition whitespace-nowrap shrink-0">02. Hero 21:9</a>
              <a href="#guide-content" class="inline-flex items-center min-h-[36px] px-3 py-1.5 rounded-lg bg-canvas-light dark:bg-canvas-dark text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white transition whitespace-nowrap shrink-0">03. Photos &amp; Writing</a>
              <a href="#guide-contact" class="inline-flex items-center min-h-[36px] px-3 py-1.5 rounded-lg bg-canvas-light dark:bg-canvas-dark text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white transition whitespace-nowrap shrink-0">04. Contact &amp; WhatsApp</a>
              <a href="#guide-tips" class="inline-flex items-center min-h-[36px] px-3 py-1.5 rounded-lg bg-canvas-light dark:bg-canvas-dark text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white transition whitespace-nowrap shrink-0">05. R2 &amp; Images</a>
            </nav>

            <!-- Module 1: Dashboard Access & Security -->
            <section id="guide-login" class="space-y-4">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg shrink-0 bg-navy-900 text-white dark:bg-white dark:text-navy-950 flex items-center justify-center font-mono font-bold text-xs">
                  01
                </div>
                <h2 class="text-xl sm:text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial [text-wrap:balance]">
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
                    <Clock class="w-4 h-4 shrink-0" />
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
                <div class="w-8 h-8 rounded-lg shrink-0 bg-navy-900 text-white dark:bg-white dark:text-navy-950 flex items-center justify-center font-mono font-bold text-xs">
                  02
                </div>
                <h2 class="text-xl sm:text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial [text-wrap:balance]">
                  21:9 Hero Studio &amp; Rule-of-Thirds Focal Point
                </h2>
              </div>

              <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-6">
                <p class="text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
                  Under <strong>Public Profile</strong> in the dashboard, you can edit your display name, location, personal intro statement, and switch between two <strong>21:9</strong> homepage hero modes:
                </p>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                  <div class="p-5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark space-y-2.5">
                    <span class="font-mono uppercase tracking-caps text-navy-600 dark:text-navy-400 font-bold block">Option A: Automatic Highlight</span>
                    <p class="text-navy-700 dark:text-navy-300 leading-relaxed">
                      Enable <em>Use Highlighted Photo</em> so the homepage automatically showcases your latest starred photography series and links straight to its gallery.
                    </p>
                  </div>

                  <div class="p-5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark space-y-2.5">
                    <span class="font-mono uppercase tracking-caps text-navy-600 dark:text-navy-400 font-bold block">Option B: Custom 21:9 Banner</span>
                    <p class="text-navy-700 dark:text-navy-300 leading-relaxed">
                      Upload a dedicated cover image and adjust the <strong>Vertical Focal Point Slider (0%–100%)</strong> using the live <em>Rule of Thirds</em> grid overlay so subjects stay cleanly framed on mobile and desktop.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <!-- Module 3: Photography & Writing Management -->
            <section id="guide-content" class="space-y-4 pt-6 border-t border-hairline-light dark:border-hairline-dark">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg shrink-0 bg-navy-900 text-white dark:bg-white dark:text-navy-950 flex items-center justify-center font-mono font-bold text-xs">
                  03
                </div>
                <h2 class="text-xl sm:text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial [text-wrap:balance]">
                  Photography &amp; Writing Management
                </h2>
              </div>

              <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-6">
                <p class="text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
                  All creative work is managed from dedicated CMS modules so you can publish visual series and personal essays independently:
                </p>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
                  <div class="space-y-1.5 p-4 rounded-xl bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">
                    <span class="font-bold text-navy-900 dark:text-white block">Photography Series (/photography)</span>
                    <p class="text-navy-600 dark:text-navy-400">Upload a cover thumbnail plus multiple photographs per series. Categories are completely optional—group freely or leave uncategorized—and control visibility with one-click <em>Publish</em> and <em>Highlight</em> toggles.</p>
                  </div>

                  <div class="space-y-1.5 p-4 rounded-xl bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">
                    <span class="font-bold text-navy-900 dark:text-white block">Personal Writing (/writing)</span>
                    <p class="text-navy-600 dark:text-navy-400">Draft and publish essays, notes, and reflections directly in the editor. Output is automatically XSS-sanitized and styled in editorial serif typography with instant <em>Publish</em> control.</p>
                  </div>

                  <div class="space-y-1.5 p-4 rounded-xl bg-canvas-light dark:bg-canvas-dark border border-hairline-light dark:border-hairline-dark">
                    <span class="font-bold text-navy-900 dark:text-white block">Trash Safety Net</span>
                    <p class="text-navy-600 dark:text-navy-400">Deleted photo series or essays move to <em>Trash</em> (soft delete) instead of vanishing permanently, so you can restore them anytime.</p>
                  </div>
                </div>
              </div>
            </section>

            <!-- Module 4: Contact Messages & 1-Click WhatsApp -->
            <section id="guide-contact" class="space-y-4 pt-6 border-t border-hairline-light dark:border-hairline-dark">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg shrink-0 bg-navy-900 text-white dark:bg-white dark:text-navy-950 flex items-center justify-center font-mono font-bold text-xs">
                  04
                </div>
                <h2 class="text-xl sm:text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial [text-wrap:balance]">
                  Contact Messages &amp; 1-Click WhatsApp
                </h2>
              </div>

              <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-6">
                <p class="text-sm text-navy-700 dark:text-navy-300 leading-relaxed">
                  Whenever a reader or visitor sends a message through the public <code class="font-mono">/contact</code> page:
                </p>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed">
                  <div class="p-5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark space-y-3">
                    <div class="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold uppercase tracking-caps font-mono">
                      <CheckCircle2 class="w-4 h-4 stroke-[2] shrink-0" />
                      <span>Instant Email Notification</span>
                    </div>
                    <p class="text-navy-700 dark:text-navy-300">
                      An email summary arrives at your registered address with the sender's name, contact details, and message, while also being logged inside the admin inbox for reference.
                    </p>
                  </div>

                  <div class="p-5 rounded-xl border border-hairline-light dark:border-hairline-dark bg-canvas-light dark:bg-canvas-dark space-y-3">
                    <div class="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold uppercase tracking-caps font-mono">
                      <MessageCircle class="w-4 h-4 stroke-[2] shrink-0" />
                      <span>1-Click WhatsApp Follow-Up</span>
                    </div>
                    <p class="text-navy-700 dark:text-navy-300">
                      When a visitor shares a phone or WhatsApp number, both the notification email and admin message view provide a direct <strong>Open WhatsApp Chat</strong> button to reply immediately without manually saving their number.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <!-- Module 5: Cloudflare R2 & Image Optimization -->
            <section id="guide-tips" class="space-y-4 pt-6 border-t border-hairline-light dark:border-hairline-dark">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg shrink-0 bg-navy-900 text-white dark:bg-white dark:text-navy-950 flex items-center justify-center font-mono font-bold text-xs">
                  05
                </div>
                <h2 class="text-xl sm:text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial [text-wrap:balance]">
                  Cloudflare R2 Storage &amp; Image Optimization Tips
                </h2>
              </div>

              <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-4 text-xs leading-relaxed text-navy-700 dark:text-navy-300">
                <p>
                  All uploaded photos are stored in <strong>Cloudflare R2 Object Storage</strong> and served through a dedicated CDN domain:
                  <code class="px-2 py-0.5 rounded bg-canvas-light dark:bg-canvas-dark font-mono text-emerald-700 dark:text-emerald-400 break-all">https://cdn.awanbeo.my.id/...</code>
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
                <span class="font-mono text-xs uppercase tracking-caps text-navy-600 dark:text-navy-400 font-bold block">
                  [ Decoupled Architecture ]
                </span>
                <h2 class="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial [text-wrap:balance]">
                  Zero-Cost Cloud Topology <span class="whitespace-nowrap">($0 / Month)</span>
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
                    Nuxt 3 SSG on Cloudflare Pages with global Anycast CDN, Japanese Washi UI (#FAF9F6), and unlimited bandwidth.
                  </p>
                </div>

                <div class="p-5 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
                  <div class="w-8 h-8 rounded-lg bg-navy-100 dark:bg-navy-900 text-navy-900 dark:text-white flex items-center justify-center">
                    <Server class="w-4 h-4 stroke-[1.75]" />
                  </div>
                  <span class="text-navy-900 dark:text-white font-bold block">Headless API &amp; CMS</span>
                  <p class="text-navy-600 dark:text-navy-400 text-[11px] leading-relaxed">
                    Laravel 12 + Breeze + Sanctum running on Render Web Service (Docker FrankenPHP runtime).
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
                    Cloudflare R2 Storage (10 GB free, $0 egress fee) served via custom HTTPS CDN subdomain.
                  </p>
                </div>
              </div>
            </section>

            <!-- Technical Highlights -->
            <section class="space-y-6 pt-6 border-t border-hairline-light dark:border-hairline-dark">
              <h2 class="text-2xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial [text-wrap:balance]">
                Engineering Highlights &amp; Reliability
              </h2>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed">
                <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
                  <div class="flex items-center gap-2 font-bold font-mono uppercase tracking-caps text-navy-900 dark:text-white">
                    <CheckCircle2 class="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>Dual-Channel HTTPS Email Engine</span>
                  </div>
                  <p class="text-navy-700 dark:text-navy-300">
                    Bypasses cloud free-tier SMTP port blocks (25, 465, 587) by routing transactional contact notifications through Resend and Brevo REST APIs over HTTPS Port 443 with a 5-second fail-fast timeout.
                  </p>
                </div>

                <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
                  <div class="flex items-center gap-2 font-bold font-mono uppercase tracking-caps text-navy-900 dark:text-white">
                    <CheckCircle2 class="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>58+ Automated Feature Tests</span>
                  </div>
                  <p class="text-navy-700 dark:text-navy-300">
                    Laravel automated feature test suite covering authentication lifecycles, photography &amp; writing publishing, contact API rate limiting (6/min), soft-delete trash recovery, profile updates, and public API integrity.
                  </p>
                </div>

                <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
                  <div class="flex items-center gap-2 font-bold font-mono uppercase tracking-caps text-navy-900 dark:text-white">
                    <CheckCircle2 class="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>Editorial Gallery, Lightbox &amp; Custom R2 URLs</span>
                  </div>
                  <p class="text-navy-700 dark:text-navy-300">
                    Responsive photography layout paired with a full-resolution keyboard-navigable lightbox, dynamic OpenGraph/JSON-LD metadata, and automatic <code class="font-mono">https://</code> normalization for Cloudflare R2 custom domain media URLs.
                  </p>
                </div>

                <div class="p-6 rounded-2xl border border-hairline-light dark:border-hairline-dark bg-surface-light dark:bg-surface-dark space-y-3">
                  <div class="flex items-center gap-2 font-bold font-mono uppercase tracking-caps text-navy-900 dark:text-white">
                    <CheckCircle2 class="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>Editorial Error Recovery &amp; Legacy Redirects</span>
                  </div>
                  <p class="text-navy-700 dark:text-navy-300">
                    Custom Nuxt 3 <code class="font-mono">error.vue</code> styled with a 35mm framing motif (<em>"Out of Frame"</em>) plus seamless compatibility redirects from legacy <code class="font-mono">/works</code> and <code class="font-mono">/booking</code> paths to <code class="font-mono">/photography</code> and <code class="font-mono">/contact</code>.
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
          <span class="font-mono text-xs uppercase tracking-caps text-navy-600 dark:text-navy-400 font-bold block">
            [ Need a Similar Platform? ]
          </span>
          <h2 class="text-2xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 tracking-editorial leading-tight [text-wrap:balance]">
            Want a fast, custom portfolio or editorial platform without heavy monthly server costs?
          </h2>
          <p class="text-sm sm:text-base text-navy-700/80 dark:text-navy-300/80 leading-relaxed font-normal">
            Awanbeo builds clean, lightweight web platforms with headless CMS control and low-overhead cloud infrastructure.
          </p>
        </div>

        <div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2 text-xs font-mono">
          <a
            href="https://wa.me/6285183310065?text=Halo%20Awanbeo,%20saya%20melihat%20studi%20kasus%20Jef%20Lee%20dan%20tertarik%20konsultasi%20platform%20serupa."
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-xl border border-transparent bg-navy-900 text-white dark:bg-white dark:text-navy-950 font-medium hover:bg-navy-800 dark:hover:bg-navy-100 transition-colors shadow-sm"
          >
            <span>Discuss via WhatsApp</span>
            <ArrowUpRight class="w-4 h-4 stroke-[1.5]" />
          </a>

          <a
            href="mailto:yodiirawan.jobs@gmail.com?subject=Inquiry%20Custom%20Web%20Platform"
            class="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-xl border border-hairline-light dark:border-hairline-dark text-navy-700 dark:text-navy-300 hover:text-navy-950 dark:hover:text-white transition-colors"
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
