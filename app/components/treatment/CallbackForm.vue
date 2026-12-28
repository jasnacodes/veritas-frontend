<!-- "Request a call back" section. Not connected to Laravel yet: nothing is sent. -->
<template>
  <section id="book" class="ai-greige ai-section">
    <div class="ai-wrap ai-cta">
      <div class="ai-cta-copy">
        <p class="eyebrow dark">Not sure where to start?</p>
        <h2 class="ai-h2">Start with a conversation</h2>
        <p class="ai-lead" style="text-align:left;">You do not need to know which treatment you want. Book a relaxed 30 minute consultation and we will guide you.</p>
        <p class="ai-cta-talk">Talk to our team today</p>
        <p class="ai-cta-contact">[+971 5X XXX XXXX]<br />[hello@domain]</p>
      </div>
      <form class="booking-form ai-form" @submit.prevent="sent = true">
        <h3 class="ai-h3">Request a call back</h3>
        <label>Full name<input class="dior-input" type="text" name="name" required /></label>
        <label>Email<input class="dior-input" type="email" name="email" required /></label>
        <label>Phone<input class="dior-input" type="tel" name="phone" required /></label>
        <label>Treatment of interest
          <select class="dior-input" name="treatment">
            <option v-for="o in options" :key="o">{{ o }}</option>
            <option>Not sure yet</option>
          </select>
        </label>
        <label class="ai-check"><input type="checkbox" required /> I agree to be contacted by the clinic.</label>
        <button type="submit" class="dior-btn-primary">Request a Call Back</button>
        <p class="form-feedback" role="status" :style="sent ? 'display:block' : null">{{ sent ? 'Test page: your request was not sent.' : '' }}</p>
      </form>
    </div>
  </section>
</template>

<script setup>
// Hardcoded choices, the same as on the current treatment pages
const choices = {
  '/advanced-implantology': ['Dental Implants', 'Full Mouth Dental Implants', 'Same Day Dental Implants'],
  '/aesthetic-dentistry': ['Porcelain Veneers', 'Teeth Whitening', 'Clear Aligners'],
  '/medical-aesthetics': ['Botox', 'Dermal Fillers', 'Skin Boosters']
}

const props = defineProps({
  category: { type: String, default: '' }
})

const options = computed(() => choices[props.category] || [])

const sent = ref(false)
</script>
