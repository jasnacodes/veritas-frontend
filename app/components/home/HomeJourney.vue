<template>
  <!-- 6. Warm Greige (#E5DFD7) Editorial Campaign & Patient Journey Band -->
  <section id="patient-journey" class="greige-campaign-band" :aria-label="t.journey.label">
    <!-- 2-Column Split on Greige -->
    <div class="grid-2-col greige-split">
      <article v-for="card in campaigns" :key="card.id" class="editorial-card portrait-tall" :data-treatment-id="card.id" @click="openCard(card.id)">
        <SitePhoto :src="card.image" :alt="t.journey.cards[card.id].alt" loading="lazy" />
        <div class="card-scrim"></div>
        <div class="card-overlay-center">
          <h3 class="campaign-split-title">{{ t.journey.cards[card.id].title }}</h3>
          <span class="sweeping-link light">{{ t.journey.discover }}</span>
        </div>
      </article>
    </div>

    <!-- Centered Framed Campaign Feature -->
    <div class="framed-campaign-block">
      <p class="eyebrow dark">{{ t.journey.eyebrow }}</p>
      <h2 class="section-heading-serif campaign-heading">{{ t.journey.heading }}</h2>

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
            :aria-label="t.journey.video"
          >
            <source src="/assets/patient-journey.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      <blockquote class="campaign-quote">
        {{ t.journey.quote }}
      </blockquote>

      <!-- Interactive 5-Stage Patient Journey Stepper -->
      <JourneyStepper />
    </div>
  </section>
</template>

<script setup>
const { t, openCard } = useHomeText()

const campaigns = [
  { id: 'smile-architecture', image: '/assets/smile-design.jpg' },
  { id: 'skin-longevity', image: '/assets/derma-atelier.jpg' }
]
</script>
