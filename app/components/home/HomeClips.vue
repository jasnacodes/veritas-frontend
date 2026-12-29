<template>
  <!-- Mid-Page Dual Video Clip Showcase -->
  <section class="video-clip-band" aria-label="Veritas Polyclinic Motion Stories">
    <p class="eyebrow dark" style="text-align:center; margin-bottom:8px;">POLYCLINIC IN MOTION</p>
    <h2 class="section-heading-serif">Inside the 3D Suites &amp; Clinical Rituals</h2>
    <div class="grid-2-col">
      <div v-for="(clip, i) in clips" :key="clip.id" class="video-clip-card" :data-mini-reel="clip.id">
        <div class="cinema-reel" :id="`mini-reel-${i + 1}`">
          <!-- The photos take turns (useHomeEffects) -->
          <div v-for="(slide, n) in clip.slides" :key="slide.image" class="reel-slide" :class="{ active: n === 0 }"><SitePhoto :src="slide.image" :alt="slide.alt" loading="lazy" /></div>
        </div>
        <div class="card-scrim"></div>
        <div class="card-overlay-bottom">
          <h3 class="card-label-title">{{ clip.title }}</h3>
          <NuxtLink :to="clip.to" class="sweeping-link light">{{ clip.link }}</NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const clips = [
  {
    id: 'dental',
    title: 'Dutch Implant & Smile Suites',
    to: '/journey',
    link: 'Experience the Journey',
    slides: [
      { image: '/assets/veritas-consultation.jpg', alt: 'Dental consultation suite' },
      { image: '/assets/smile-design.jpg', alt: '3D Smile design and veneers' },
      { image: '/assets/dr-rawa-taher.jpg', alt: 'Dr. Rawa Taher' }
    ]
  },
  {
    id: 'derma',
    title: 'Dermatology & VIP Lounges',
    to: '/doctors',
    link: 'Meet Our Specialists',
    slides: [
      { image: '/assets/veritas-lounge-clients.jpg', alt: 'VIP waiting lounge with clients' },
      { image: '/assets/derma-atelier.jpg', alt: 'Dermatology suite' },
      { image: '/assets/veritas-smile-portrait.jpg', alt: 'Radiant skin portrait' }
    ]
  }
]
</script>
