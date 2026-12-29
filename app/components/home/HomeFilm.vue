<template>
  <!-- 5. Mid-Page Full-Bleed Storytelling Hero Video (Doctor & Patient Suite Experience) -->
  <section id="interiors" class="hero-section mid-hero" :aria-label="t.film.label">
    <div class="hero-media-wrap">
      <video
        id="mid-hero-video"
        class="hero-media"
        data-lazy-video
        preload="none"
        muted
        loop
        playsinline
        poster="/assets/veritas-consultation.webp"
        :aria-label="t.film.video"
      >
        <source src="/assets/dentist-consultation.mp4" type="video/mp4" />
      </video>
      <div class="hero-scrim"></div>
    </div>

    <div class="hero-overlay-content">
      <p class="eyebrow">{{ t.film.eyebrow }}</p>
      <h2 class="hero-title">{{ t.film.title }}</h2>
      <NuxtLink to="/interiors" class="sweeping-link light">{{ t.film.link }}</NuxtLink>
    </div>

    <button
      id="mid-motion-btn"
      class="video-control-pill"
      :aria-label="t.film.pause"
      aria-pressed="false"
    >
      <span class="pause-bars" aria-hidden="true">
        <span></span><span></span>
      </span>
    </button>
  </section>
</template>

<script setup>
const { t } = useHomeText()
</script>
