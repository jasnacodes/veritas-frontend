<!-- Doctor profile on the booking page: photo card, bio, experience, education and areas of focus.
     Items in [brackets] are placeholders until the clinic sends the real details. -->
<template>
  <div class="bk-doctor" aria-label="About your doctor" tabindex="0">
    <div class="bk-doctor-card">
      <div class="bk-doctor-photo"><img :src="doctor.image" :alt="doctor.name" /></div>
      <div class="bk-doctor-id">
        <p class="eyebrow dark">YOUR DOCTOR</p>
        <h2 class="bk-doctor-name">{{ doctor.name }}</h2>
        <p class="bk-doctor-role">{{ doctor.role }}</p>
        <dl class="bk-doctor-meta">
          <div><dt>Languages</dt><dd>{{ doctor.languages }}</dd></div>
          <div><dt>DHA License</dt><dd>{{ doctor.dha || '[DHA license no.]' }}</dd></div>
        </dl>
      </div>
    </div>

    <div class="bk-doctor-info">
      <h3 class="bk-doctor-h">Doctor's bio</h3>
      <div class="bk-doctor-bio">
        <p v-for="(p, i) in bio" :key="i">{{ p }}</p>
      </div>

      <details class="bk-acc" open>
        <summary>Experience</summary>
        <ProfileTimeline :rows="doctor.profile.exp" />
      </details>
      <details class="bk-acc">
        <summary>Education &amp; qualifications</summary>
        <ProfileTimeline :rows="doctor.profile.edu" />
      </details>
      <details class="bk-acc">
        <summary>Areas of focus</summary>
        <ul class="bk-acc-list bk-acc-dots">
          <li v-for="f in doctor.profile.focus" :key="f">{{ f }}</li>
        </ul>
      </details>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ doctor: { type: Object, required: true } })

// The founder's profile already holds the full bio; others start with their short intro
const bio = computed(() =>
  props.doctor.id === 'dr-rawa' ? props.doctor.profile.bio : [props.doctor.bio, ...props.doctor.profile.bio]
)
</script>
