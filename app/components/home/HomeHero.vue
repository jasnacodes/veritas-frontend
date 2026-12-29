<template>
  <!-- 1. Full-Bleed Dynamic Hero Video -->
  <section class="hero-section" aria-label="Veritas Polyclinic Dubai Flagship">
    <div class="hero-media-wrap">
      <video
        id="hero-media-video"
        class="hero-media"
        data-lazy-video
        preload="none"
        muted
        loop
        playsinline
        poster="/assets/veritas-lounge-clients.webp"
        aria-label="Veritas Polyclinic Dubai clinic tour film"
      >
        <!-- Tall screens (phones) only ever show the middle 480px of the film, so they get that part alone (2 MB instead of 9 MB). -->
        <source src="/assets/clinic-tour-phone.mp4" type="video/mp4" media="(max-aspect-ratio: 2/3)" />
        <source src="/assets/clinic-tour.mp4" type="video/mp4" />
      </video>
      <div class="hero-scrim"></div>
    </div>

    <div class="hero-overlay-content">
      <p class="eyebrow">VERITAS POLYCLINIC DUBAI · DUTCH EXPERTISE</p>
      <h1 class="hero-title">Body · Mind · Smile</h1>
      <div style="display:flex; gap:24px; justify-content:center; align-items:center;">
        <NuxtLink to="/journey" class="sweeping-link light">Explore Patient Journey</NuxtLink>
        <NuxtLink to="/doctors" class="sweeping-link light">Book Appointment</NuxtLink>
      </div>
    </div>

    <button
      id="hero-motion-btn"
      class="video-control-pill"
      aria-label="Pause ambient hero motion"
      aria-pressed="false"
    >
      <span class="pause-bars" aria-hidden="true">
        <span></span><span></span>
      </span>
    </button>
  </section>
</template>
