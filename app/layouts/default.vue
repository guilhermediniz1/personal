<script setup lang="ts">
const route = useRoute()
const lang = computed(() => langOf(route.path))
const L = computed(() => i18n[lang.value])
const home = computed(() => (lang.value === 'pt' ? '/pt' : '/'))
const nav = computed(() => lang.value === 'pt'
  ? [{ to: '/pt', label: L.value.t.home }, { to: '/pt/blog', label: L.value.t.blog }, { to: '/pt/sobre', label: L.value.t.about }]
  : [{ to: '/', label: L.value.t.home }, { to: '/blog', label: L.value.t.blog }, { to: '/about', label: L.value.t.about }])
const isActive = (to: string) => (to === home.value ? (route.path.replace(/\/$/, '') || '/') === to : route.path.startsWith(to))

// json-ld da pessoa em todas as páginas, com os mesmos textos de site.ts
useHead(() => ({
  script: [{ type: 'application/ld+json', key: 'ld-person', innerHTML: JSON.stringify(personJsonLd(lang.value)) }],
}))
</script>

<template>
  <div class="mx-auto flex min-h-dvh max-w-[40rem] flex-col px-6">
    <header class="flex items-baseline justify-between gap-6 pt-8 pb-12 font-mono text-[13px]">
      <nav class="flex flex-wrap gap-x-4 gap-y-1">
        <NuxtLink
          v-for="n in nav" :key="n.to" :to="n.to"
          :class="{ active: isActive(n.to) }"
        >{{ n.label }}</NuxtLink>
      </nav>
      <NuxtLink :to="altPath(route.path)" :hreflang="lang === 'pt' ? 'en' : 'pt-BR'">{{ L.t.switchTo }}</NuxtLink>
    </header>

    <main class="flex-1 pb-16">
      <slot />
    </main>

    <footer class="aside pb-10">guilherme diniz // {{ new Date().getFullYear() }}</footer>
  </div>
</template>
