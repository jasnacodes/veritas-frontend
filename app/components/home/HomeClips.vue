<template>
  <!-- Mid-Page Dual Video Clip Showcase -->
  <section class="video-clip-band" :aria-label="t.clips.label">
    <p class="eyebrow dark" style="text-align:center; margin-bottom:8px;">{{ t.clips.eyebrow }}</p>
    <h2 class="section-heading-serif">{{ t.clips.heading }}</h2>
    <div class="grid-2-col">
      <div v-for="(clip, i) in clips" :key="clip.id" class="video-clip-card" :data-mini-reel="clip.id">
        <div class="cinema-reel" :id="`mini-reel-${i + 1}`">
          <!-- The photos take turns (useHomeEffects) -->
          <div v-for="(slide, n) in clip.slides" :key="slide.image" class="reel-slide" :class="{ active: n === 0 }"><SitePhoto :src="slide.image" :alt="t.clips[clip.id].alts[n]" loading="lazy" /></div>
        </div>
        <div class="card-scrim"></div>
        <div class="card-overlay-bottom">
          <h3 class="card-label-title">{{ t.clips[clip.id].title }}</h3>
          <NuxtLink :to="to(clip.to)" class="sweeping-link light">{{ t.clips[clip.id].link }}</NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const { t, to } = useHomeText()

const clips = [
  {
    id: 'dental',
    to: '/journey',
    slides: [
      { image: '/assets/veritas-consultation.jpg' },
      { image: '/assets/smile-design.jpg' },
      { image: '/assets/dr-rawa-taher.jpg' }
    ]
  },
  {
    id: 'derma',
    to: '/doctors',
    slides: [
      { image: '/assets/veritas-lounge-clients.jpg' },
      { image: '/assets/derma-atelier.jpg' },
      { image: '/assets/veritas-smile-portrait.jpg' }
    ]
  }
]
</script>
