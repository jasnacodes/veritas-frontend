<!-- Available treatments: swipe row of cards, filled from the admin -->
<template>
  <section id="treatments" class="ai-section ai-grid-wrap">
    <div class="ai-section-head">
      <p class="eyebrow dark">{{ t.options.eyebrow }}</p>
      <h2 class="section-heading-serif">{{ t.options.heading }}</h2>
      <p class="ai-intro ai-note">{{ t.options.note }}</p>
    </div>
    <div ref="row" class="ai-products ai-products-over ai-swipe" role="group" :aria-label="t.options.label" @scroll.passive="updateArrows">
      <article v-for="c in cards" :key="c.slug" class="ai-product" :id="c.slug">
        <div class="editorial-card ai-portrait" :class="{ 'is-blank': !c.image }">
          <!-- The photo from the admin, blank until there is one; the built-in photo only without a backend -->
          <picture v-if="c.image" class="site-photo">
            <source v-if="c.webp" media="(max-width: 1032px)" type="image/webp" :srcset="c.webp" />
            <img :src="c.image" :alt="c.alt" :style="c.style" loading="lazy" />
          </picture>
          <div class="card-scrim"></div>
          <div class="product-over-text"><p v-if="c.eyebrow" class="ai-product-eyebrow">{{ c.eyebrow }}</p><h3 class="ai-product-title">{{ c.title }}</h3><NuxtLink :to="c.to" class="sweeping-link light">{{ t.options.more }}</NuxtLink></div>
        </div>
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
const { isAr, lang, t } = useDentistryText()

// What the website adds to each treatment card: the label and title (wording files),
// a fixed page, and the photo used when there is no backend.
const CARDS = {
  'porcelain-veneers': { to: '/porcelain-veneers', image: '/assets/implantology/scene-dental-suite.jpg', position: '22% center', ...t.cards['porcelain-veneers'] },
  'teeth-whitening': { image: '/assets/dental-couture.jpg', ...t.cards['teeth-whitening'] },
  'clear-aligners': { image: '/assets/smile-design.jpg', position: 'center', ...t.cards['clear-aligners'] }
}

// photos: 'optional' also lists treatments that have no photo in the admin yet
const { data: treatments } = await useFetch('/api/v1/treatments/aesthetic-dentistry', {
  key: `dentistry-cards-${lang}`,
  query: { photos: 'optional', lang },
  default: () => null
})

// No list means there is no backend: only then are the website's own photos used
const offline = computed(() => !Array.isArray(treatments.value))

const card = (slug, admin) => {
  const c = CARDS[slug] || {}
  // A fixed page first, then the page made in the admin, otherwise the call-back form
  let to = c.to || (admin?.has_page ? `/${slug}` : '#book')
  // In Arabic: the treatment's own Arabic page when it has one, the Arabic doctors otherwise
  if (isAr && to !== '#book') to = admin?.has_arabic ? `/ar/${slug}` : '/ar/doctors'
  return {
    slug,
    to,
    // The treatment title from the admin; the website's own label when the box is empty,
    // and the category name for a new treatment that has neither
    eyebrow: admin?.title || t.cards[slug]?.eyebrow || t.hero.eyebrow,
    title: admin?.name || c.title,
    alt: admin?.alt || c.alt || admin?.name,
    image: offline.value ? c.image : admin?.image,
    webp: offline.value ? undefined : admin?.image_webp,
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
