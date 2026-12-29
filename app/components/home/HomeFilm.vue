<template>
  <!-- 5. Mid-Page Full-Bleed Storytelling Hero Video (Doctor & Patient Suite Experience) -->
  <section id="interiors" class="hero-section mid-hero" aria-label="Polyclinic Clinical Suites">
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
        aria-label="Dentist consulting with patient in Veritas Polyclinic suite"
      >
        <source src="/assets/dentist-consultation.mp4" type="video/mp4" />
      </video>
      <div class="hero-scrim"></div>
    </div>

    <div class="hero-overlay-content">
      <p class="eyebrow">ARCHITECTURAL SANCTUARY · DENTAL ROOMS 1 &amp; 2 · ORAL SURGERY</p>
      <h2 class="hero-title">Designed Around Calm &amp; Precision</h2>
      <NuxtLink to="/interiors" class="sweeping-link light">Explore Our Interiors</NuxtLink>
    </div>

    <button
      id="mid-motion-btn"
      class="video-control-pill"
      aria-label="Pause ambient interior motion"
      aria-pressed="false"
    >
      <span class="pause-bars" aria-hidden="true">
        <span></span><span></span>
      </span>
    </button>
  </section>
</template>
