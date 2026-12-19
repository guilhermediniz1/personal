<script setup lang="ts">
const route = useRoute()
const lang = langOf(route.path)
const path = route.path.replace(/\/$/, '')
const { data: post } = await useAsyncData('post-' + path, () =>
  queryCollection(collections(lang).posts).path(path).first()
)
if (!post.value) throw createError({ statusCode: 404, statusMessage: i18n[lang].t.notFound, fatal: true })

usePageSeo({ title: post.value.title, description: post.value.description, type: 'article' })
useSeoMeta({ articlePublishedTime: post.value.date, articleAuthor: [absUrl(lang === 'pt' ? '/pt/sobre' : '/about')] })
useHead({
  script: [{
    type: 'application/ld+json',
    key: 'ld-article',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.value.title,
      description: post.value.description,
      datePublished: post.value.date,
      inLanguage: i18n[lang].htmlLang,
      url: absUrl(path),
      author: { '@id': site.url + '/#person' },
    }),
  }],
})
</script>

<template>
  <article v-if="post">
    <header class="mb-8">
      <h2 class="text-2xl font-medium">{{ post.title }}</h2>
      <p class="aside mt-1">{{ formatDate(post.date, lang) }}</p>
    </header>
    <div class="prose">
      <ContentRenderer :value="post" />
    </div>
  </article>
</template>
