<template>
  <!-- Medical Board & 10 Specialists Horizontal Carousel (Dior Beauty Style, Directly Below Video) -->
  <section id="specialists" class="dior-carousel-section" :aria-label="`Our Medical Board — ${doctors.length} Specialists`">
    <div class="dior-carousel-layout">
      <div class="dior-carousel-intro">
        <p class="eyebrow dark" style="margin-bottom:10px;">MEDICAL BOARD</p>
        <h2 class="dior-carousel-heading">Trusted care in every detail</h2>
        <p class="dior-carousel-copy">
          {{ countWord }} Dutch and international specialists across Implantology, Aesthetic Dentistry, Oral Surgery, and Clinical Dermatology—each wearing the Veritas standard of precision and personalised care.
        </p>
        <NuxtLink to="/doctors" class="sweeping-link dark">View All {{ doctors.length }} Specialists</NuxtLink>
      </div>

      <div class="dior-carousel-track-wrap">
        <div class="dior-carousel-track" id="doctors-carousel-track">
          <article v-for="(doctor, i) in doctors" :key="doctor.id" class="doctor-carousel-card" :data-treatment-id="doctor.id" @click="openDoctor(doctor)">
            <div class="doctor-uniform-badge"><img src="/assets/veritas-logo.png" alt="" /><span>ID · VP-{{ String(i + 1).padStart(2, '0') }}</span></div>
            <SitePhoto :src="broken[doctor.id] ? doctor.fallback : doctor.image" :alt="doctor.alt" loading="lazy" @error="broken[doctor.id] = true" />
            <div class="card-scrim"></div>
            <div class="card-overlay-bottom">
              <h3 class="card-label-title" style="font-size:1.25rem;">{{ doctor.name }}</h3>
              <p style="color:#E5DFD7; font-size:0.72rem; margin-bottom:8px;">{{ doctor.role }}</p>
              <span class="sweeping-link light">Discover</span>
            </div>
          </article>
        </div>

        <div class="dior-carousel-nav">
          <button id="doc-prev-btn" class="carousel-arrow-btn" aria-label="Previous specialists">&lsaquo;</button>
          <span id="doc-page-indicator">1 / 4</span>
          <button id="doc-next-btn" class="carousel-arrow-btn" aria-label="Next specialists">&rsaquo;</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// The doctor cards, edited in the admin under Doctors
const props = defineProps({ doctors: { type: Array, required: true } })
const ui = useUi()

// The count in the section text follows the doctors shown, written as a word up to twenty
const WORDS = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty']
const countWord = computed(() => WORDS[props.doctors.length - 1] || props.doctors.length)

const openDoctor = (doctor) => (doctor.profile ? ui.openTreatment(doctor.id) : navigateTo(`/book?doctor=${doctor.id}`))

// A card whose photo cannot be loaded shows the built-in one instead
const broken = reactive({})
onMounted(() => {
  // A photo may already have failed before the page was ready to notice
  for (const img of document.querySelectorAll('.doctor-carousel-card .site-photo img')) {
    if (img.complete && !img.naturalWidth) broken[img.closest('[data-treatment-id]').dataset.treatmentId] = true
  }
})
</script>
