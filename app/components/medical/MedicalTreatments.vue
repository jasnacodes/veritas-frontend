<!-- Available treatments: swipe row of cards, filled from the admin -->
<template>
  <section id="treatments" class="ai-section ai-grid-wrap">
    <div class="ai-section-head">
      <p class="eyebrow dark">Treatments</p>
      <h2 class="section-heading-serif">Available treatment options</h2>
      <p class="ai-intro ai-note">Only treatments offered at Veritas Clinic are listed. [Confirm list with the clinic.]</p>
    </div>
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
  </section>
</template>

<script setup>
// What the website adds to each treatment card. Names, photos and order come from the admin.
const CARDS = {
  botox: { eyebrow: 'Injectables / Anti wrinkle', title: 'Botox', to: '/botox', image: '/assets/veritas-smile-portrait.jpg', alt: 'Anti-wrinkle treatment' },
  'dermal-fillers': { eyebrow: 'Injectables / Volume', title: 'Dermal Fillers', image: '/assets/implantology/treatment-room.jpg', position: '62% center', alt: "Doctor assessing a patient's face before dermal fillers" },
  'skin-boosters': { eyebrow: 'Skin / Rejuvenation', title: 'Skin Boosters', image: '/assets/derma-atelier.jpg', alt: 'Skin treatment room' }
}

// photos: 'optional' also lists treatments that have no photo in the admin yet
const { data: treatments } = await useFetch('/api/v1/treatments/medical-aesthetics', {
  key: 'medical-cards',
  query: { photos: 'optional' },
  default: () => []
})

const card = (slug, admin) => {
  const c = CARDS[slug] || {}
  // A fixed page first, then the page made in the admin, otherwise the call-back form
  const to = c.to || (admin?.has_page ? `/${slug}` : '#book')
  return {
    slug,
    to,
    eyebrow: c.eyebrow,
    title: admin?.name || c.title,
    alt: admin?.alt || c.alt || admin?.name,
    image: admin?.image || c.image || '/assets/derma-atelier.jpg',
    webp: admin?.image_webp,
    style: !admin?.image && c.position ? { objectPosition: c.position } : undefined
  }
}

// If Laravel cannot be reached, the page shows its own three cards.
const cards = computed(() => treatments.value?.length
  ? treatments.value.map((item) => card(item.slug, item))
  : Object.keys(CARDS).map((slug) => card(slug)))

// Swipe row arrows.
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
  const position = el.scrollLeft
  arrows.start = position <= 2
  arrows.end = position >= hidden - 2
  // The counter shows the number of the last card in view.
  const step = stepWidth()
  const inView = Math.max(1, Math.round((el.clientWidth - 48 + parseFloat(getComputedStyle(el).columnGap)) / step))
  arrows.current = Math.min(cards.value.length, Math.round(position / step) + inView)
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
