<!-- Available treatments: swipe row of cards, filled from the admin -->
<template>
  <section id="treatments" class="ai-section ai-grid-wrap">
    <div class="ai-section-head">
      <p class="eyebrow dark">{{ t.options.eyebrow }}</p>
      <h2 class="section-heading-serif">{{ t.options.heading }}</h2>
      <p class="ai-intro ai-note">{{ t.options.note }}</p>
    </div>
    <TreatmentRow category="aesthetic-dentistry" :defaults="CARDS" fallback-image="/assets/dental-couture.jpg" :lang="lang" :labels="t.options" />
  </section>
</template>

<script setup>
const { lang, t } = useDentistryText()

// What the website adds to each treatment card. Names and order come from the admin;
// the label and built-in title are in the wording files.
const PHOTOS = {
  'porcelain-veneers': { to: '/porcelain-veneers', image: '/assets/implantology/scene-dental-suite.jpg', position: '22% center' },
  'teeth-whitening': { image: '/assets/dental-couture.jpg' },
  'clear-aligners': { image: '/assets/smile-design.jpg', position: 'center' }
}
const CARDS = Object.fromEntries(Object.entries(PHOTOS).map(([slug, card]) => [slug, { ...card, ...t.cards[slug] }]))
</script>
