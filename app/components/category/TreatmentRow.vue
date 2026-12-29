<template>
  <div ref="row" class="ai-products ai-products-over ai-swipe" role="group" aria-label="Treatment options" @scroll.passive="updateArrows">
    <article v-for="c in cards" :key="c.slug" class="ai-product" :id="c.slug">
      <div class="editorial-card ai-portrait">
        <picture class="site-photo">
          <source v-if="c.webp" media="(max-width: 1032px)" type="image/webp" :srcset="c.webp" />
          <img :src="c.image" :alt="c.alt" :style="c.style" loading="lazy" />
        </picture>
        <div class="card-scrim"></div>
        <div class="product-over-text"><p v-if="c.eyebrow" class="ai-product-eyebrow">{{ c.eyebrow }}</p><h3 class="ai-product-title">{{ c.title }}</h3><NuxtLink :to="c.to" class="sweeping-link light">Explore more</NuxtLink></div>
      </div>
    </article>
  </div>
  <!-- Only shown when there are more cards than fit in the row -->
  <div v-if="arrows.show" class="ai-swipe-nav">
    <button type="button" aria-label="Previous treatments" :disabled="arrows.start" @click="move(-1)">&#8249;</button>
    <span aria-live="polite">{{ arrows.current }} / {{ cards.length }}</span>
    <button type="button" aria-label="Next treatments" :disabled="arrows.end" @click="move(1)">&#8250;</button>
  </div>
</template>

<script setup>
// A swipe row of the treatments of one category. Names, order and visibility come
// from the admin (Laravel). "defaults" holds, by web address, what the website adds
// to each card: label, built-in photo and link.
const props = defineProps({
  category: { type: String, required: true },
  defaults: { type: Object, required: true },
  fallbackImage: { type: String, required: true }
})

// photos: 'optional' also lists treatments that have no photo in the admin yet
const { data: treatments } = await useFetch(`/api/v1/treatments/${props.category}`, {
  key: `swiper-${props.category}`,
  query: { photos: 'optional' },
  default: () => []
})

const card = (slug, admin) => {
  const c = props.defaults[slug] || {}
  return {
    slug,
    eyebrow: c.eyebrow,
    // A fixed page first, then the page made in the admin, otherwise the call-back form
    to: c.to || (admin?.has_page ? `/${slug}` : '#book'),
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
  arrows.start = el.scrollLeft <= 2
  arrows.end = el.scrollLeft >= hidden - 2
  // The counter shows the number of the last card in view.
  const step = stepWidth()
  const inView = Math.max(1, Math.round((el.clientWidth - 48 + parseFloat(getComputedStyle(el).columnGap)) / step))
  arrows.current = Math.min(cards.value.length, Math.round(el.scrollLeft / step) + inView)
}

function move(direction) {
  row.value.scrollBy({ left: direction * stepWidth(), behavior: 'smooth' })
}

let observer
onMounted(() => {
  observer = new ResizeObserver(updateArrows)
  observer.observe(row.value)
})
onBeforeUnmount(() => observer?.disconnect())
watch(cards, () => nextTick(updateArrows))
</script>
