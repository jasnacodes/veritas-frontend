<!-- Available treatments: swipe row of cards, filled from the admin -->
<template>
  <section id="treatments" class="ai-section ai-grid-wrap">
    <div class="ai-section-head">
      <p class="eyebrow dark">Treatments</p>
      <h2 class="section-heading-serif">Available treatment options</h2>
      <p class="ai-intro ai-note">Only treatments offered at Veritas Clinic are listed. [Confirm list with the clinic.]</p>
    </div>
    <TreatmentRow category="aesthetic-dentistry" :defaults="CARDS" fallback-image="/assets/dental-couture.jpg" />
  </section>
</template>

<script setup>
// What the website adds to each treatment card. Names and order come from the admin.
const CARDS = {
  'porcelain-veneers': { eyebrow: 'Veneers / Porcelain', title: 'Porcelain Veneers', to: '/porcelain-veneers', image: '/assets/implantology/scene-dental-suite.jpg', position: '22% center', alt: 'Dentist matching the tooth shade for porcelain veneers' },
  'teeth-whitening': { eyebrow: 'Whitening / Brightening', title: 'Teeth Whitening', image: '/assets/dental-couture.jpg', alt: 'Bright, natural smile after teeth whitening' },
  'clear-aligners': { eyebrow: 'Alignment / Orthodontics', title: 'Clear Aligners', image: '/assets/smile-design.jpg', position: 'center', alt: 'Digital smile design for clear aligners' }
}
</script>
