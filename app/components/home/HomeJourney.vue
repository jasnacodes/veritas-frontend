<template>
  <!-- 6. Warm Greige (#E5DFD7) Editorial Campaign & Patient Journey Band -->
  <section id="patient-journey" class="greige-campaign-band" aria-label="Patient Journey and Campaigns">
    <!-- 2-Column Split on Greige -->
    <div class="grid-2-col greige-split">
      <article v-for="card in campaigns" :key="card.id" class="editorial-card portrait-tall" :data-treatment-id="card.id" @click="ui.openTreatment(card.id)">
        <SitePhoto :src="card.image" :alt="card.alt" loading="lazy" />
        <div class="card-scrim"></div>
        <div class="card-overlay-center">
          <h3 class="campaign-split-title">{{ card.title }}</h3>
          <span class="sweeping-link light">Discover</span>
        </div>
      </article>
    </div>

    <!-- Centered Framed Campaign Feature -->
    <div class="framed-campaign-block">
      <p class="eyebrow dark">THE PATIENT JOURNEY</p>
      <h2 class="section-heading-serif campaign-heading">From Private Arrival to Timeless Radiance</h2>

      <div class="cinema-frame-wrapper">
        <div class="cinema-frame">
          <video
            id="journey-cinema-video"
            data-lazy-video
            preload="none"
            muted
            loop
            playsinline
            poster="/assets/patient-journey.webp"
            aria-label="Patient journey film at Veritas Polyclinic Dubai"
          >
            <source src="/assets/patient-journey.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      <blockquote class="campaign-quote">
        “True aesthetic mastery never announces itself—it reveals itself in effortless harmony, stillness, and light.”
      </blockquote>

      <!-- Interactive 5-Stage Patient Journey Stepper -->
      <JourneyStepper />
    </div>
  </section>
</template>

<script setup>
const ui = useUi()

const campaigns = [
  { id: 'smile-architecture', image: '/assets/smile-design.jpg', alt: 'Bespoke Smile Architecture', title: 'Smile Architecture' },
  { id: 'skin-longevity', image: '/assets/derma-atelier.jpg', alt: 'Regenerative Skin Rituals', title: 'Skin Longevity' }
]
</script>
