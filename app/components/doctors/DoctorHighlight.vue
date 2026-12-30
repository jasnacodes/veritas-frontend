<!-- "Your doctor" section on the treatment pages: large portrait, short note and booking links.
     doctor = the doctor's id (e.g. "dr-rawa"); Book a Visit opens the booking page for that doctor. -->
<template>
  <section id="doctors" class="founders-note-section ai-doctor" aria-label="Doctors">
    <div class="founders-note-inner">
      <div class="founders-portrait-wrap">
        <SitePhoto v-if="webp" :src="image" :alt="alt || name" loading="lazy" />
        <img v-else-if="image" :src="image" :alt="alt || name" />
      </div>
      <div class="founders-note-content">
        <p class="eyebrow dark">{{ eyebrow || tx.doctors }}</p>
        <h2 class="founders-note-heading">{{ heading }}</h2>
        <p class="founders-note-body">{{ body }}</p>
        <div class="founders-signature-block">
          <p class="founders-name">{{ name }}</p>
          <p class="founders-credentials">{{ credentials }}</p>
        </div>
        <div style="display:flex; gap:20px; align-items:center; flex-wrap:wrap;">
          <NuxtLink :to="bookLink" class="dior-btn-primary" style="display:inline-flex; align-items:center;">{{ tx.bookVisit }}</NuxtLink>
          <NuxtLink :to="isAr ? '/ar/doctors' : '/doctors'" class="sweeping-link dark">{{ tx.meetBoard }}</NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const tx = useTreatmentText()
const props = defineProps({
  doctor: { type: String, default: '' },
  image: { type: String, required: true },
  webp: { type: Boolean, default: false }, // true when a .webp copy sits next to the image
  alt: { type: String, default: '' },
  eyebrow: { type: String, default: '' },
  heading: { type: String, required: true },
  body: { type: String, default: '' },
  name: { type: String, required: true },
  credentials: { type: String, default: '' }
})

const { isAr } = useArabicChrome()
const bookLink = computed(() => (props.doctor ? { path: isAr.value ? '/ar/book' : '/book', query: { doctor: props.doctor } } : (isAr.value ? '/ar/doctors' : '/doctors')))
</script>
