<script setup lang="ts">
const { lang, L } = usePageSeo()
const { data: posts } = await useAsyncData(`recent-posts-${lang}`, () =>
  queryCollection(collections(lang).posts).where('draft', '=', false).order('date', 'DESC').limit(5).all()
)
const photos = [
  '20260905_171808',
  '20251115_175610',
  '20250103_090204',
  '20241205_234343',
  'car',
]
const open = ref<string | null>(null)
const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') open.value = null }
onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div>
    <h2 class="text-base font-medium">{{ site.name.toLowerCase() }} — {{ L.role }}</h2>
    <p class="text-base mt-2">{{ L.intro }}<a :href="site.employer.url" target="_blank" rel="noopener">{{ site.employer.name.toLowerCase() }}</a>{{ L.introEnd }}</p>
    <p class="text-base mt-2">{{ L.intro2 }}</p>

    <h2 id="services" class="font-medium text-base mt-10 mb-2">{{ L.t.services }}</h2>
    <dl class="flex flex-col gap-3">
      <div v-for="s in L.services" :key="s.name">
        <dt class="font-medium">{{ s.name }}</dt>
        <dd>{{ s.description }}</dd>
      </div>
    </dl>

    <h2 class="font-medium text-base mt-10 mb-2">{{ L.t.latest }}</h2>
    <ul v-if="posts?.length" class="flex flex-col gap-3">
      <li v-for="post in posts" :key="post.path">
        <NuxtLink :to="post.path">{{ post.title }}</NuxtLink>
        <span class="aside"> — {{ formatDate(post.date, lang) }}</span>
        <p v-if="post.description" class="aside mt-0.5">{{ post.description }}</p>
      </li>
    </ul>
    <p v-else class="aside">{{ L.t.none }}</p>
    <p class="mt-4"><NuxtLink :to="lang === 'pt' ? '/pt/blog' : '/blog'">{{ L.t.more }}</NuxtLink></p>

    <h2 id="photos" class="font-medium text-base mt-10 mb-2">{{ L.t.photos }}</h2>
    <div class="grid grid-cols-3 gap-1 sm:grid-cols-5">
      <a v-for="(f, i) in photos" :key="f" :href="`/media/${f}.webp`" :aria-label="`${L.t.photos} ${i + 1}`" @click.prevent="open = f">
        <img :src="`/media/${f}-thumb.webp`" alt="" width="300" height="300" loading="lazy" decoding="async" class="block w-full aspect-square object-cover">
      </a>
    </div>

    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-12 bg-white/40 backdrop-blur-md cursor-zoom-out"
      @click="open = null"
    >
      <img :src="`/media/${open}.webp`" :alt="L.t.photos" class="max-w-full max-h-full object-contain">
    </div>
  </div>
</template>
