<!-- Left side of the booking page: the selected doctor's card and a short profile.
     Items in [brackets] are placeholders until the clinic sends the real details. -->
<template>
  <aside class="dior-booking-aside" aria-label="Selected specialist">
    <div class="dior-booking-doc-card" :class="{ 'is-switching': switching }">
      <div class="dior-booking-doc-header">SELECTED SPECIALIST</div>
      <div class="dior-booking-doc-media">
        <img :src="doctor.image" :alt="doctor.name" />
      </div>
      <div class="dior-booking-doc-details">
        <h3 style="font-family:var(--font-serif); font-size:1.35rem; font-weight:400; color:var(--ink-primary); margin-bottom:4px;">{{ doctor.name }}</h3>
        <p style="font-size:0.8125rem; color:var(--ink-hover); margin:0 0 10px;">{{ doctor.role }}</p>
        <p v-if="summary" style="font-size:0.75rem; color:#4E6864; margin:0; font-weight:500;">{{ summary }}</p>
      </div>
    </div>

    <div class="dior-booking-bio">
      <p v-for="(p, i) in bio" :key="i">{{ p }}</p>
    </div>
    <dl class="bk-doctor-meta" style="margin-bottom:18px;">
      <div><dt>Languages</dt><dd>{{ doctor.languages }}</dd></div>
      <div><dt>DHA License</dt><dd>{{ doctor.dha || '[DHA license no.]' }}</dd></div>
    </dl>

    <template v-if="doctor.profile">
      <details v-if="doctor.profile.exp?.length" class="bk-acc">
        <summary>Experience</summary>
        <ProfileTimeline :rows="doctor.profile.exp" />
      </details>
      <details v-if="doctor.profile.edu?.length" class="bk-acc">
        <summary>Education &amp; qualifications</summary>
        <ProfileTimeline :rows="doctor.profile.edu" />
      </details>
      <details v-if="doctor.profile.focus?.length" class="bk-acc">
        <summary>Treatments</summary>
        <ul class="bk-acc-list bk-acc-dots">
          <li v-for="f in doctor.profile.focus" :key="f">{{ f }}</li>
        </ul>
      </details>
    </template>

    <details v-if="doctor.treatments?.length" class="bk-acc dior-booking-treatments">
      <summary>Areas of focus</summary>
      <ul class="bk-acc-list">
        <li v-for="t in doctor.treatments" :key="t">
          <button type="button" :class="{ selected: t === selected }" @click="emit('pick', t)">{{ t }}</button>
        </li>
      </ul>
    </details>
  </aside>
</template>

<script setup>
const props = defineProps({
  doctor: { type: Object, required: true },
  switching: { type: Boolean, default: false },
  // e.g. "2026-12-17 · 11:00 GST · Female VIP Lounge"
  summary: { type: String, default: '' },
  // The treatment chosen in the form (highlighted in the list)
  selected: { type: String, default: '' }
})
const emit = defineEmits(['pick'])

// The biography from the admin, one paragraph per line. The sample list (used when the admin
// cannot be reached) has longer paragraphs in its profile; the founder's replace the short intro.
const bio = computed(() => {
  const intro = String(props.doctor.bio || '').split(/\n+/).filter(Boolean)
  const full = props.doctor.profile?.bio || []
  if (!full.length) return intro
  return props.doctor.id === 'dr-rawa' ? full : [...intro, ...full]
})
</script>
