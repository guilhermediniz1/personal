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
const card = ref<HTMLElement | null>(null)
const backdropOn = ref(false)
const placed = ref(false)
let closing = false

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function thumbRect(id: string) {
  return document.querySelector<HTMLElement>(`[data-photo="${id}"]`)?.getBoundingClientRect() ?? null
}

function invertFrom(el: HTMLElement, from: DOMRect) {
  const to = el.getBoundingClientRect()
  const dx = from.left + from.width / 2 - (to.left + to.width / 2)
  const dy = from.top + from.height / 2 - (to.top + to.height / 2)
  const scale = Math.min(from.width / to.width, from.height / to.height)
  el.style.transition = 'none'
  el.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`
}

async function waitForImage(el: HTMLElement) {
  const img = el.querySelector('img')
  if (!img || img.complete) return
  await new Promise<void>((resolve) => {
    img.addEventListener('load', () => resolve(), { once: true })
    img.addEventListener('error', () => resolve(), { once: true })
  })
}

async function openPhoto(id: string, e: MouseEvent) {
  if (open.value || closing) return
  const from = (e.currentTarget as HTMLElement).getBoundingClientRect()
  placed.value = false
  backdropOn.value = false
  open.value = id
  document.body.style.overflow = 'hidden'
  await nextTick()
  const el = card.value
  if (!el) return
  await waitForImage(el)
  await nextTick()
  if (reduceMotion()) {
    placed.value = true
    backdropOn.value = true
    el.style.transform = 'rotate(-1.5deg)'
    return
  }
  invertFrom(el, from)
  placed.value = true
  el.getBoundingClientRect()
  requestAnimationFrame(() => {
    backdropOn.value = true
    el.style.transition = 'transform 480ms cubic-bezier(.22, 1, .36, 1)'
    el.style.transform = 'rotate(-1.5deg)'
  })
}

async function closePhoto() {
  if (!open.value || closing) return
  closing = true
  const id = open.value
  const el = card.value
  const from = thumbRect(id)
  if (el && from && !reduceMotion()) {
    const box = el.getBoundingClientRect()
    const dx = from.left + from.width / 2 - (box.left + box.width / 2)
    const dy = from.top + from.height / 2 - (box.top + box.height / 2)
    const scale = Math.min(from.width / box.width, from.height / box.height)
    el.style.transition = 'transform 380ms cubic-bezier(.4, 0, .2, 1)'
    el.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`
    await new Promise(resolve => setTimeout(resolve, 380))
  }
  backdropOn.value = false
  if (!reduceMotion()) await new Promise(resolve => setTimeout(resolve, 180))
  open.value = null
  placed.value = false
  document.body.style.overflow = ''
  closing = false
}

const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closePhoto() }
onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
</script>

<template>
  <div>
    <h2 class="text-base font-medium">{{ site.name.toLowerCase() }} — {{ L.role }}</h2>
    <p class="text-base mt-2">{{ L.intro }}</p>
    <p class="text-base mt-2">{{ L.intro2 }}<a :href="site.employer.url" target="_blank" rel="noopener">{{ site.employer.name.toLowerCase() }}</a>{{ L.intro2End }}</p>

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
      <a
        v-for="(f, i) in photos" :key="f"
        :href="`/media/${f}.webp`"
        :data-photo="f"
        :aria-label="`${L.t.photos} ${i + 1}`"
        :class="{ 'photo-away': open === f }"
        @click.prevent="openPhoto(f, $event)"
      >
        <img :src="`/media/${f}-thumb.webp`" alt="" width="300" height="300" loading="lazy" decoding="async" class="block w-full aspect-square object-cover">
      </a>
    </div>

    <div
      v-if="open"
      class="photo-stage"
      :class="{ on: backdropOn }"
      role="dialog"
      aria-modal="true"
      :aria-label="L.t.photos"
      @click="closePhoto"
    >
      <figure ref="card" class="polaroid" :class="{ placed }" @click.stop="closePhoto">
        <img :src="`/media/${open}.webp`" :alt="L.t.photos">
      </figure>
    </div>
  </div>
</template>

<style scoped>
.photo-away { visibility: hidden; }

.photo-stage {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: rgb(0 0 0 / 0.28);
  backdrop-filter: blur(8px);
  opacity: 0;
  transition: opacity 280ms ease;
  cursor: zoom-out;
}
.photo-stage.on { opacity: 1; }

.polaroid {
  margin: 0;
  background: #fff;
  padding: 0.7rem 0.7rem 2.35rem;
  box-shadow: 0 18px 48px rgb(0 0 0 / 0.22);
  transform: rotate(-1.5deg);
  opacity: 0;
  will-change: transform;
}
.polaroid.placed { opacity: 1; }
.polaroid img {
  display: block;
  max-width: min(86vw, 28rem);
  max-height: calc(86vh - 3.4rem);
  width: auto;
  height: auto;
}

@media (prefers-reduced-motion: reduce) {
  .photo-stage { transition: none; }
}
</style>
