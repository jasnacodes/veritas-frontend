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
        <div class="editorial-card ai-portrait" :class="{ 'is-blank': !c.image }">
          <!-- The photo from the admin, blank until there is one; the built-in photo only without a backend -->
          <picture v-if="c.image" class="site-photo">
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
// The label is in the wording files; the link and the photo used without a backend are here.
const CARDS = {
  'dental-implants': { id: 'dental-implants', to: '/dental-implants', position: '72% center', image: '/assets/implantology/dental-suite-1-v2.jpg' },
  'full-mouth-implants': { id: 'full-mouth', to: '/doctors', position: '47% center', image: '/assets/veritas-consultation.jpg' },
  'same-day-dental-implants': { id: 'same-day', to: '/doctors', image: '/assets/implantology/hero-same-day-implants.jpg' }
}

// photos: 'optional' also lists treatments that have no photo in the admin yet
const { data: treatments } = await useFetch('/api/v1/treatments/advanced-implantology', { key: `implantology-cards-${lang}`, query: { lang, photos: 'optional' }, default: () => null })

// No list means there is no backend: only then are the website's own photos used
const offline = computed(() => !Array.isArray(treatments.value))

const card = (slug, admin) => {
  const c = CARDS[slug] || { id: slug, to: '/doctors' }
  const words = t.cards[slug] || {}
  // In Arabic, link to the Arabic pages: the treatment's own when it has one, the doctors otherwise
  const arabicLink = c.to === '/doctors' ? '/ar/doctors' : admin?.has_arabic ? `/ar${c.to}` : c.to
  return {
    slug,
    id: c.id,
    to: isAr ? arabicLink : c.to,
    // The treatment title from the admin; the website's own label when the box is empty,
    // and the category name for a new treatment that has neither
    eyebrow: admin?.title || words.eyebrow || t.hero.eyebrow,
    title: admin?.name || words.title,
    alt: admin?.alt || words.alt || admin?.name,
    image: offline.value ? c.image : admin?.image,
    webp: offline.value ? c.image?.replace(/\.(jpe?g|png)$/i, '.webp') : admin?.image_webp,
    style: offline.value && c.position ? { objectPosition: c.position } : undefined
  }
}

// If Laravel cannot be reached, the page shows its own three cards with their photos.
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
