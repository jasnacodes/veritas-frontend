<template>
  <!-- 4. "Clinical Specialties & Treatments" Multi-Rhythm Grid -->
  <section id="signature-curations" class="curations-section" aria-label="Clinical Specialties">
    <h2 class="section-heading-serif">Clinical Specialties &amp; Treatments</h2>

    <!-- Three rows: 4 portraits, 2 wide features, 3 portraits -->
    <div v-for="row in rows" :key="row.grid" :class="row.grid">
      <article v-for="card in row.cards" :key="card.id" class="editorial-card" :class="row.shape" :data-treatment-id="card.id" @click="ui.openTreatment(card.id)">
        <SitePhoto :src="card.image" :alt="card.alt" loading="lazy" />
        <div class="card-scrim"></div>
        <div class="card-overlay-bottom">
          <span class="sweeping-link light">{{ card.title }}</span>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
const ui = useUi()

// id = the treatment pop-up that the card opens
const rows = [
  {
    grid: 'grid-4-col',
    shape: 'portrait-standard',
    cards: [
      { id: 'porcelain-veneers', image: '/assets/veritas-smile-closeup.jpg', alt: 'Ultra-Thin Porcelain Veneers Close-Up', title: 'Porcelain Veneers' },
      { id: 'implantology', image: '/assets/veritas-consultation.jpg', alt: 'Dutch Implantology and Oral Surgery Consultation', title: 'Dutch Implantology' },
      { id: 'cellular-laser', image: '/assets/derma-atelier.jpg', alt: 'Cellular Laser Resurfacing Suite', title: 'Cellular Laser Suite' },
      { id: 'facial-harmonization', image: '/assets/veritas-smile-portrait.jpg', alt: 'Bespoke Facial Harmonization', title: 'Facial Harmonization' }
    ]
  },
  {
    grid: 'grid-2-col grid-row-gap',
    shape: 'landscape-wide',
    cards: [
      { id: 'digital-smile', image: '/assets/smile-design.jpg', alt: '3D Digital Smile Design and Panoramic X-Ray Studio', title: '3D Smile & Panoramic X-Ray' },
      { id: 'private-lounges', image: '/assets/veritas-lounge-clients.jpg', alt: 'Private Male and Female Waiting Lounges', title: 'Male & Female VIP Lounges' }
    ]
  },
  {
    grid: 'grid-3-col grid-row-gap',
    shape: 'portrait-standard',
    cards: [
      { id: 'invisible-ortho', image: '/assets/dental-couture.jpg', alt: 'Invisible Couture Orthodontics', title: 'Invisible Orthodontics' },
      { id: 'biostimulators', image: '/assets/interiors-suite.jpg', alt: 'Exosome and Biostimulator Suite', title: 'Exosome & Biostimulators' },
      { id: 'longevity-iv', image: '/assets/hero-clinic.jpg', alt: 'Sterilization and Vital Care Excellence', title: 'Vital & Longevity Care' }
    ]
  }
]
</script>
