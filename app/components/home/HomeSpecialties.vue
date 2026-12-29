<template>
  <!-- 4. "Clinical Specialties & Treatments" Multi-Rhythm Grid -->
  <section id="signature-curations" class="curations-section" :aria-label="t.specialties.label">
    <h2 class="section-heading-serif">{{ t.specialties.heading }}</h2>

    <!-- Three rows: 4 portraits, 2 wide features, 3 portraits -->
    <div v-for="row in rows" :key="row.grid" :class="row.grid">
      <article v-for="card in row.cards" :key="card.id" class="editorial-card" :class="row.shape" :data-treatment-id="card.id" @click="openCard(card.id)">
        <SitePhoto :src="card.image" :alt="t.specialties.cards[card.id].alt" loading="lazy" />
        <div class="card-scrim"></div>
        <div class="card-overlay-bottom">
          <span class="sweeping-link light">{{ t.specialties.cards[card.id].title }}</span>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
const { t, openCard } = useHomeText()

// id = the treatment pop-up that the card opens
const rows = [
  {
    grid: 'grid-4-col',
    shape: 'portrait-standard',
    cards: [
      { id: 'porcelain-veneers', image: '/assets/veritas-smile-closeup.jpg' },
      { id: 'implantology', image: '/assets/veritas-consultation.jpg' },
      { id: 'cellular-laser', image: '/assets/derma-atelier.jpg' },
      { id: 'facial-harmonization', image: '/assets/veritas-smile-portrait.jpg' }
    ]
  },
  {
    grid: 'grid-2-col grid-row-gap',
    shape: 'landscape-wide',
    cards: [
      { id: 'digital-smile', image: '/assets/smile-design.jpg' },
      { id: 'private-lounges', image: '/assets/veritas-lounge-clients.jpg' }
    ]
  },
  {
    grid: 'grid-3-col grid-row-gap',
    shape: 'portrait-standard',
    cards: [
      { id: 'invisible-ortho', image: '/assets/dental-couture.jpg' },
      { id: 'biostimulators', image: '/assets/interiors-suite.jpg' },
      { id: 'longevity-iv', image: '/assets/hero-clinic.jpg' }
    ]
  }
]
</script>
