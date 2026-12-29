<!-- Available treatments: swipe row of cards, filled from the admin -->
<template>
  <section id="treatments" class="ai-section ai-grid-wrap">
    <div class="ai-section-head">
      <p class="eyebrow dark">{{ t.options.eyebrow }}</p>
      <h2 class="section-heading-serif">{{ t.options.heading }}</h2>
      <p class="ai-intro ai-note">{{ t.options.note }}</p>
    </div>
    <div ref="row" class="ai-products ai-products-over ai-products-bright ai-swipe" role="group" :aria-label="t.options.label" @scroll.passive="updateArrows">
      <article v-for="c in cards" :key="c.slug" class="ai-product" :id="c.id">
        <div class="editorial-card ai-portrait">
          <SitePhoto v-if="c.local" :src="c.image" :alt="c.alt" :style="c.style" loading="lazy" />
          <picture v-else class="site-photo">
            <source v-if="c.webp" media="(max-width: 1032px)" type="image/webp" :srcset="c.webp" />
            <img :src="c.image" :alt="c.alt" :style="c.style" loading="lazy" />
          </picture>
          <div class="card-scrim"></div>
          <div class="product-over-text"><p v-if="c.eyebrow" class="ai-product-eyebrow">{{ c.eyebrow }}</p><h3 class="ai-product-title">{{ c.title }}</h3><NuxtLink :to="c.to" class="sweeping-link light">{{ t.options.more }}</NuxtLink></div></div>
      </article>
    </div>
    <!-- Only shown when there are more cards than fit in the row -->
    <div v-if="arrows.show" class="ai-swipe-nav">
      <button type="button" :aria-label="t.options.previous" :disabled="arrows.start" @click="move(-1)">&#8249;</button>
      <span aria-live="polite" :dir="isAr ? 'ltr' : undefined">{{ arrows.current }} / {{ cards.length }}</span>
      <button type="button" :aria-label="t.options.next" :disabled="arrows.end" @click="move(1)">&#8250;</button>
    </div>
  </section>
</template>

<script setup>
const { isAr, lang, t } = useImplantologyText()

// Treatment cards: name, picture, order and visibility come from the admin (Laravel).
// The label and the built-in photo are in the wording files and here, by web address.
const CARDS = {
  'dental-implants': { id: 'dental-implants', to: '/dental-implants', position: '72% center', image: '/assets/implantology/dental-suite-1-v2.jpg' },
  'full-mouth-implants': { id: 'full-mouth', to: '/doctors', position: '47% center', image: '/assets/veritas-consultation.jpg', keepTitle: true },
  'same-day-dental-implants': { id: 'same-day', to: '/doctors', image: '/assets/implantology/hero-same-day-implants.jpg' }
}

const { data: treatments } = await useFetch('/api/v1/treatments/advanced-implantology', { key: `implantology-cards-${lang}`, query: { lang }, default: () => [] })

const card = (slug, admin) => {
  const c = CARDS[slug] || { id: slug, to: '/doctors' }
  const words = t.cards[slug] || {}
  // In Arabic, link to the Arabic pages: the treatment's own when it has one, the doctors otherwise
  const arabicLink = c.to === '/doctors' ? '/ar/doctors' : admin?.has_arabic ? `/ar${c.to}` : c.to
  return {
    slug,
    id: c.id,
    to: isAr ? arabicLink : c.to,
    eyebrow: words.eyebrow,
    style: c.position ? { objectPosition: c.position } : undefined,
    // Arabic names come from the admin; a few English cards keep the website's longer title
    title: admin && (isAr || !c.keepTitle) ? admin.name : words.title || admin?.name,
    alt: admin?.alt || words.alt || admin?.name,
    image: admin ? admin.image : c.image,
    webp: admin?.image_webp,
    local: !admin
  }
}

// If Laravel cannot be reached, the page shows its own three cards.
const cards = computed(() => treatments.value?.length
  ? treatments.value.map((item) => card(item.slug, item))
  : Object.keys(CARDS).map((slug) => card(slug)))

// Swipe row arrows.
const row = ref(null)
const arrows = reactive({ show: false, start: true, end: false, current: 1 })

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

// Width of one card plus the gap after it.
function stepWidth() {
  return row.value.querySelector('.ai-product').offsetWidth + parseFloat(getComputedStyle(row.value).columnGap)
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
