<script setup lang="ts">
useSeoMeta({
  title: 'Cataty — Catatan Keuangan Pribadi | Awanbeo',
  robots: 'noindex, follow'
})

await navigateTo('/projects/cataty', { redirectCode: 301, replace: true })
</script>

<template>
  <div class="py-24 text-center text-sm font-mono text-navy-600 dark:text-navy-400">
    Mengalihkan ke halaman Cataty...
  </div>
</template>
