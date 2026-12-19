<script setup lang="ts">
const route = useRoute()
const lang = langOf(route.path)
const L = i18n[lang]
usePageSeo({ title: L.t.blog })
const { data: posts } = await useAsyncData(`all-posts-${lang}`, () =>
  queryCollection(collections(lang).posts).where('draft', '=', false).order('date', 'DESC').all()
)
const byYear = computed(() => {
  const groups: Record<string, NonNullable<typeof posts.value>> = {}
  for (const p of posts.value ?? []) (groups[new Date(p.date).getUTCFullYear()] ??= []).push(p)
  return Object.entries(groups).sort(([a], [b]) => Number(b) - Number(a))
})
</script>

<template>
  <div>
    <h2 class="text-base font-medium mb-4">{{ L.t.blog }}</h2>
    <section v-for="[year, list] in byYear" :key="year" class="mb-6">
      <h3 class="font-medium">{{ year }}</h3>
      <ul class="flex flex-col">
        <li v-for="post in list" :key="post.path" class="flex gap-3">
          <span class="aside w-28 shrink-0 pt-0.5">{{ formatDate(post.date, lang) }}</span>
          <NuxtLink :to="post.path">{{ post.title }}</NuxtLink>
        </li>
      </ul>
    </section>
    <p v-if="!posts?.length" class="aside">{{ L.t.none }}</p>
  </div>
</template>
