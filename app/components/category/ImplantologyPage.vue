<!-- Advanced Implantology page, used by /advanced-implantology and /ar/advanced-implantology. -->
<template>
  <main id="top" :class="{ 'di-ar': isAr }" :dir="isAr ? 'rtl' : undefined" :lang="isAr ? 'ar' : undefined">
    <!-- Page header (same style as the Doctors page) -->
    <PageHero
      :crumbs="[{ label: t.hero.home, to: isAr ? '/ar' : '/' }, { label: t.hero.treatments }]"
      :eyebrow="t.hero.eyebrow"
      :title="t.hero.title"
      :subtitle="t.hero.subtitle"
      :label="t.hero.label"
    />

    <!-- Intro heading after the section links -->
    <!-- Overview: full-bleed 50/50 push -->
    <section id="overview" class="ai-push ai-section ai-push-16x10 ai-push-taupe">
      <div class="ai-push-media"><SitePhoto src="/assets/implantology/implant-consult-overview.jpg" :alt="t.overview.alt" fetchpriority="high" /></div>
      <div class="ai-push-copy">
        <p class="eyebrow dark">{{ t.overview.eyebrow }}</p>
        <h2 class="ai-h2">{{ t.overview.heading }}</h2>
        <p class="ai-body">{{ t.overview.body1 }}</p>
        <p class="ai-body">{{ t.overview.body2 }}</p>
        <NuxtLink :to="isAr ? '/ar/doctors' : '/doctors'" class="sweeping-link dark">{{ t.overview.book }}</NuxtLink>
      </div>
    </section>

    <!-- Available treatments: Dior product grid with big portrait images -->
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

    <!-- Suitability: heading on top, list and image below -->
    <section id="suitability" class="ai-section ai-suit">
      <div class="ai-section-head">
        <p class="eyebrow dark">{{ t.suitability.eyebrow }}</p>
        <h2 class="section-heading-serif">{{ t.suitability.heading }}</h2>
      </div>
      <div class="ai-suit-grid">
        <div class="ai-suit-lists">
          <ul class="ai-list">
            <li v-for="item in t.suitability.items" :key="item">{{ item }}</li>
          </ul>
        </div>
        <div class="ai-suit-media"><SitePhoto src="/assets/interiors/suite-xray-consult.jpg" :alt="t.suitability.alt" loading="lazy" /></div>
      </div>
    </section>

    <!-- Process: full-bleed image banner, then the steps -->
    <section id="process" class="ai-section">
      <div class="hero-section ai-banner">
        <div class="hero-media-wrap"><SitePhoto class="hero-media" src="/assets/implantology/implant-consult-banner.jpg" :alt="t.process.alt" style="object-position:center 55%;" loading="lazy" /><div class="hero-scrim"></div></div>
        <div class="hero-overlay-content">
          <p class="eyebrow">{{ t.process.eyebrow }}</p>
          <h2 class="hero-title ai-banner-title">{{ t.process.heading }}</h2>
        </div>
      </div>
      <div class="ai-wrap">
        <ol class="ai-steps">
          <li v-for="(step, i) in t.process.steps" :key="step.title"><div class="editorial-card step-media"><SitePhoto :src="STEP_PHOTOS[i]" :alt="step.alt" loading="lazy" /></div><h3 class="ai-h3">{{ step.title }}</h3><p>{{ step.copy }}</p></li>
        </ol>
      </div>
    </section>

    <!-- Inside our implant suites: Dior editorial gallery -->
    <section class="ai-section ai-gallery-wrap" :aria-label="t.suites.label">
      <div class="ai-section-head">
        <p class="eyebrow dark">{{ t.suites.eyebrow }}</p>
        <h2 class="section-heading-serif">{{ t.suites.heading }}</h2>
      </div>
      <div class="ai-gallery ai-gallery-2">
        <figure class="editorial-card"><SitePhoto src="/assets/interiors/oral-surgery-2.jpg" :alt="t.suites.surgeryAlt" loading="lazy" /><div class="card-scrim"></div>
          <figcaption class="card-overlay-bottom"><span class="card-label-title">{{ t.suites.surgery }}</span></figcaption></figure>
        <figure class="editorial-card"><SitePhoto src="/assets/interiors/private-office-consult.jpg" :alt="t.suites.officeAlt" loading="lazy" /><div class="card-scrim"></div>
          <figcaption class="card-overlay-bottom"><span class="card-label-title">{{ t.suites.office }}</span></figcaption></figure>
      </div>
    </section>

    <!-- Aftercare: heading on top, text and image below -->
    <section id="aftercare" class="ai-section ai-suit">
      <div class="ai-section-head">
        <p class="eyebrow dark">{{ t.aftercare.eyebrow }}</p>
        <h2 class="section-heading-serif">{{ t.aftercare.heading }}</h2>
      </div>
      <div class="ai-suit-grid">
        <div class="ai-suit-media"><SitePhoto src="/assets/interiors/dental-suite-dialogue.jpg" :alt="t.aftercare.alt" loading="lazy" /></div>
        <div class="ai-suit-lists">
          <p class="ai-body">{{ t.aftercare.body }}</p>
          <div class="ai-timeline">
            <div v-for="step in t.aftercare.times" :key="step.time"><p class="ai-time">{{ step.time }}</p><p>{{ step.copy }}</p></div>
        </div>
        </div>
      </div>
    </section>

    <!-- Doctor: full-bleed 50/50 push, portrait on the right -->
    <DoctorHighlight doctor="dr-rawa"
      image="/assets/dr-rawa-taher.jpg" webp
      :alt="t.doctor.name"
      :heading="t.doctor.heading"
      :body="t.doctor.body"
      :name="t.doctor.name"
      :credentials="t.doctor.credentials"
    />

    <!-- FAQs -->
    <section id="faqs" class="ai-section ai-faq-wrap">
      <div class="ai-wrap ai-narrow">
        <p class="eyebrow dark ai-center">{{ t.faqs.eyebrow }}</p>
        <h2 class="section-heading-serif">{{ t.faqs.heading }}</h2>
        <div class="ai-faq">
          <details v-for="faq in t.faqs.items" :key="faq.q"><summary>{{ faq.q }}</summary><p>{{ faq.a }}</p></details>
        </div>
      </div>
    </section>

    <!-- Call back -->
    <section id="book" class="ai-greige ai-section">
      <div class="ai-wrap ai-cta">
        <div class="ai-cta-copy">
          <p class="eyebrow dark">{{ t.cta.eyebrow }}</p>
          <h2 class="ai-h2">{{ t.cta.heading }}</h2>
          <p class="ai-lead" :style="{ textAlign: isAr ? 'right' : 'left' }">{{ t.cta.lead }}</p>
          <p class="ai-cta-talk">{{ t.cta.talk }}</p>
          <p class="ai-cta-contact"><bdi dir="ltr">[+971 5X XXX XXXX]</bdi><br /><bdi dir="ltr">[hello@domain]</bdi></p>
        </div>
        <form class="booking-form ai-form" id="ai-callback-form">
          <h3 class="ai-h3">{{ t.form.heading }}</h3>
          <label>{{ t.form.name }}<input class="dior-input" type="text" name="name" required /></label>
          <label>{{ t.form.email }}<input class="dior-input" type="email" name="email" required /></label>
          <label>{{ t.form.phone }}<input class="dior-input" type="tel" name="phone" required /></label>
          <label>{{ t.form.treatment }}
            <select class="dior-input" name="treatment">
              <option v-for="option in t.form.options" :key="option">{{ option }}</option>
            </select>
          </label>
          <label class="ai-check"><input type="checkbox" required /> {{ t.form.agree }}</label>
          <button type="submit" class="dior-btn-primary">{{ t.form.submit }}</button>
          <p class="form-feedback" id="ai-callback-msg" role="status"></p>
        </form>
      </div>
    </section>
  </main>
</template>

<script setup>
import english from '#shared/data/implantology-en'
import arabic from '#shared/data/implantology-ar'

const path = useRoute().path
const isAr = path.startsWith('/ar/')
const lang = isAr ? 'ar' : 'en'
const t = isAr ? arabic : english
// The doctor block takes its fixed words from here
provide('treatmentLang', lang)

if (isAr) {
  useHead({
    htmlAttrs: { lang: 'ar' },
    link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&display=swap' }]
  })
}

// Header link to the other language
const { register } = useLanguageSwitch()
onMounted(() => register(path, isAr ? '/advanced-implantology' : '/ar/advanced-implantology', isAr ? 'en' : 'ar'))

// Photos of the four steps, in order
const STEP_PHOTOS = ['/assets/veritas-lounge-clients.jpg', '/assets/interiors/reception-emerald-wide.jpg', '/assets/implantology/scene-implant-suite.jpg', '/assets/interiors/lounge-arch-glass.jpg']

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

useSeoMeta({ title: t.seo.title, description: t.seo.description })
</script>
