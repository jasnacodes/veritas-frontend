<template>
  <!-- Medical Board & 10 Specialists Horizontal Carousel (Dior Beauty Style, Directly Below Video) -->
  <section id="specialists" class="dior-carousel-section" :aria-label="t.board.label(doctors.length)">
    <div class="dior-carousel-layout">
      <div class="dior-carousel-intro">
        <p class="eyebrow dark" style="margin-bottom:10px;">{{ t.board.eyebrow }}</p>
        <h2 class="dior-carousel-heading">{{ t.board.heading }}</h2>
        <p class="dior-carousel-copy">
          {{ t.board.copy(doctors.length) }}
        </p>
        <NuxtLink :to="to('/doctors')" class="sweeping-link dark">{{ t.board.viewAll(doctors.length) }}</NuxtLink>
      </div>

      <div class="dior-carousel-track-wrap">
        <div class="dior-carousel-track" id="doctors-carousel-track">
          <article v-for="(doctor, i) in doctors" :key="doctor.id" class="doctor-carousel-card" :data-treatment-id="doctor.id" @click="openDoctor(doctor)">
            <div class="doctor-uniform-badge"><img src="/assets/veritas-logo.png" alt="" /><span :dir="isAr ? 'ltr' : undefined">ID · VP-{{ String(i + 1).padStart(2, '0') }}</span></div>
            <SitePhoto :src="broken[doctor.id] ? doctor.fallback : doctor.image" :alt="doctor.alt" loading="lazy" @error="broken[doctor.id] = true" />
            <div class="card-scrim"></div>
            <div class="card-overlay-bottom">
              <h3 class="card-label-title" style="font-size:1.25rem;">{{ doctor.name }}</h3>
              <p style="color:#E5DFD7; font-size:0.72rem; margin-bottom:8px;">{{ doctor.role }}</p>
              <span class="sweeping-link light">{{ t.board.discover }}</span>
            </div>
          </article>
        </div>

        <div class="dior-carousel-nav">
          <button id="doc-prev-btn" class="carousel-arrow-btn" :aria-label="t.board.previous">&lsaquo;</button>
          <span id="doc-page-indicator" :dir="isAr ? 'ltr' : undefined">1 / 4</span>
          <button id="doc-next-btn" class="carousel-arrow-btn" :aria-label="t.board.next">&rsaquo;</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// The doctor cards, edited in the admin under Doctors
defineProps({ doctors: { type: Array, required: true } })
const ui = useUi()
const { isAr, t, to } = useHomeText()

// The pop-up is English only and only known doctors have one; the others go to the booking page
const openDoctor = (doctor) => (!isAr && doctor.profile ? ui.openTreatment(doctor.id) : navigateTo({ path: to('/book'), query: { doctor: doctor.id } }))

// A card whose photo cannot be loaded shows the built-in one instead
const broken = reactive({})
onMounted(() => {
  // A photo may already have failed before the page was ready to notice
  for (const img of document.querySelectorAll('.doctor-carousel-card .site-photo img')) {
    if (img.complete && !img.naturalWidth) broken[img.closest('[data-treatment-id]').dataset.treatmentId] = true
  }
})
</script>
