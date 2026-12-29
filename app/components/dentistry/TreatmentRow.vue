<template>
  <div ref="row" class="ai-products ai-products-over ai-swipe" role="group" :aria-label="labels.label" @scroll.passive="updateArrows">
    <article v-for="c in cards" :key="c.slug" class="ai-product" :id="c.slug">
      <div class="editorial-card ai-portrait">
        <picture class="site-photo">
          <source v-if="c.webp" media="(max-width: 1032px)" type="image/webp" :srcset="c.webp" />
          <img :src="c.image" :alt="c.alt" :style="c.style" loading="lazy" />
        </picture>
        <div class="card-scrim"></div>
        <div class="product-over-text"><p v-if="c.eyebrow" class="ai-product-eyebrow">{{ c.eyebrow }}</p><h3 class="ai-product-title">{{ c.title }}</h3><NuxtLink :to="c.to" class="sweeping-link light">{{ labels.more }}</NuxtLink></div>
      </div>
    </article>
  </div>
  <!-- Only shown when there are more cards than fit in the row -->
  <div v-if="arrows.show" class="ai-swipe-nav">
    <button type="button" :aria-label="labels.previous" :disabled="arrows.start" @click="move(-1)">&#8249;</button>
    <span aria-live="polite" :dir="isAr ? 'ltr' : undefined">{{ arrows.current }} / {{ cards.length }}</span>
    <button type="button" :aria-label="labels.next" :disabled="arrows.end" @click="move(1)">&#8250;</button>
  </div>
</template>

<script setup>
// A swipe row of the treatments of one category. Names, order and visibility come
// from the admin (Laravel). "defaults" holds, by web address, what the website adds
// to each card: label, built-in photo and link.
const props = defineProps({
  category: { type: String, required: true },
  defaults: { type: Object, required: true },
  fallbackImage: { type: String, required: true },
  lang: { type: String, default: 'en' },
  labels: { type: Object, required: true } // label, more, previous, next
})
const isAr = props.lang === 'ar'

// photos: 'optional' also lists treatments that have no photo in the admin yet
const { data: treatments } = await useFetch(`/api/v1/treatments/${props.category}`, {
  key: `swiper-${props.category}-${props.lang}`,
  query: { photos: 'optional', lang: props.lang },
  default: () => []
})

const card = (slug, admin) => {
  const c = props.defaults[slug] || {}
  // A fixed page first, then the page made in the admin, otherwise the call-back form
  let to = c.to || (admin?.has_page ? `/${slug}` : '#book')
  // In Arabic: the treatment's own Arabic page when it has one, the Arabic doctors otherwise
  if (isAr && to !== '#book') to = admin?.has_arabic ? `/ar/${slug}` : '/ar/doctors'
  return {
    slug,
    to,
    eyebrow: c.eyebrow,
    title: admin?.name || c.title,
    alt: admin?.alt || c.alt || admin?.name,
    image: admin?.image || c.image || props.fallbackImage,
    webp: admin?.image_webp,
    style: !admin?.image && c.position ? { objectPosition: c.position } : undefined
  }
}

// If Laravel cannot be reached, the row shows the built-in cards.
const cards = computed(() => treatments.value?.length
  ? treatments.value.map((item) => card(item.slug, item))
  : Object.keys(props.defaults).map((slug) => card(slug)))

const row = ref(null)
const arrows = reactive({ show: false, start: true, end: false, current: 1 })

// Width of one card plus the gap after it.
function stepWidth() {
  return row.value.querySelector('.ai-product').offsetWidth + parseFloat(getComputedStyle(row.value).columnGap)
}

function updateArrows() {
  const el = row.value
  if (!el) return
  const hidden = el.scrollWidth - el.clientWidth
  arrows.show = hidden > 2
  // Right to left, the scroll position counts down from zero
  const position = Math.abs(el.scrollLeft)
  arrows.start = position <= 2
  arrows.end = position >= hidden - 2
  // The counter shows the number of the last card in view.
  const step = stepWidth()
  const inView = Math.max(1, Math.round((el.clientWidth - 48 + parseFloat(getComputedStyle(el).columnGap)) / step))
  arrows.current = Math.min(cards.value.length, Math.round(position / step) + inView)
}

function move(direction) {
  row.value.scrollBy({ left: direction * stepWidth() * (isAr ? -1 : 1), behavior: 'smooth' })
}

let observer
onMounted(() => {
  observer = new ResizeObserver(updateArrows)
  observer.observe(row.value)
})
onBeforeUnmount(() => observer?.disconnect())
watch(cards, () => nextTick(updateArrows))
</script>
