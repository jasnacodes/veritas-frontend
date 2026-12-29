<!-- Doctor card on the Our Doctors page. Clicking the photo or "More Info" opens the profile inside the card;
     "Book" goes straight to that doctor's booking page. -->
<template>
  <article class="doctor-card" :class="{ 'is-expanded': expanded }" :data-dept="doctor.dept" @click="open">
    <div class="doctor-card-media" style="position:relative;">
      <img :src="doctor.image" :alt="doctor.name" :style="doctor.imagePosition ? { objectPosition: doctor.imagePosition } : null" />
    </div>
    <div class="doctor-card-body">
      <span class="doctor-eyebrow">{{ doctor.eyebrow }}</span>
      <h2 class="doctor-name">{{ doctor.name }}</h2>
      <p class="doctor-role" style="margin-bottom:10px;">{{ doctor.cardRole }}</p>
      <div class="doctor-card-actions">
        <NuxtLink :to="{ path: isAr ? '/ar/book' : '/book', query: { doctor: doctor.id } }" class="dior-btn-primary doctor-book-btn" @click.stop>{{ tx.book }}</NuxtLink>
        <button type="button" class="more-info-arrow-btn">{{ tx.moreInfo }} <span class="arrow-icon">{{ isAr ? '←' : '→' }}</span></button>
      </div>
    </div>

    <div v-if="expanded" class="doctor-expanded-panel" @click.stop>
      <button type="button" class="doctor-collapse-btn" :aria-label="`${tx.close}: ${doctor.name}`" @click="emit('close')">&times;</button>
      <p class="eyebrow dark" style="color:#4E6864; margin-bottom:10px;">{{ doctor.badge }}</p>
      <h2 class="modal-title" style="margin-bottom:6px;">{{ doctor.name }}</h2>
      <p style="font-size:0.875rem; font-weight:500; color:#4E6864; margin-bottom:16px;">{{ doctor.role }}</p>
      <p class="modal-desc" style="margin-bottom:22px;">{{ doctor.bio }}</p>
      <dl class="modal-specs" style="margin-bottom:24px;">
        <div><dt>{{ tx.licence }}</dt><dd>{{ doctor.dha || tx.noLicence }}</dd></div>
        <div><dt>{{ tx.languages }}</dt><dd>{{ doctor.languages }}</dd></div>
      </dl>
      <div class="modal-actions">
        <NuxtLink :to="{ path: isAr ? '/ar/book' : '/book', query: { doctor: doctor.id } }" class="dior-btn-primary" style="display:inline-flex; align-items:center;">{{ tx.bookWith }} {{ doctor.shortName }}</NuxtLink>
        <button type="button" class="dior-btn-secondary" @click="emit('close')">{{ tx.close }}</button>
      </div>
    </div>
  </article>
</template>

<script setup>
import text from '~~/shared/data/doctors-text.js'

const { isAr } = useArabicChrome()
const tx = computed(() => text[isAr.value ? 'ar' : 'en'])

const props = defineProps({
  doctor: { type: Object, required: true },
  expanded: { type: Boolean, default: false }
})
const emit = defineEmits(['open', 'close'])

function open(e) {
  if (props.expanded) return
  emit('open')
  e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
}
</script>
