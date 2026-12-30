<!-- "Request a call back" section, saved in Laravel for reception to call. -->
<template>
  <section id="book" class="ai-greige ai-section">
    <div class="ai-wrap ai-cta">
      <div class="ai-cta-copy">
        <p class="eyebrow dark">{{ tx.notSure }}</p>
        <h2 class="ai-h2">{{ tx.startTalk }}</h2>
        <p class="ai-lead" style="text-align:start;">{{ tx.startLead }}</p>
        <p class="ai-cta-talk">{{ tx.talk }}</p>
        <p class="ai-cta-contact" dir="ltr">[+971 5X XXX XXXX]<br />[hello@domain]</p>
      </div>
      <form class="booking-form ai-form" method="post" @submit.prevent="send">
        <h3 class="ai-h3">{{ tx.callBack }}</h3>
        <label>{{ tx.fullName }}<input class="dior-input" type="text" name="name" required /></label>
        <label>{{ tx.email }}<input class="dior-input" type="email" name="email" required /></label>
        <CallbackPhone :label="tx.phone" />
        <label>{{ tx.interest }}
          <select class="dior-input" name="treatment">
            <option v-for="o in options" :key="o">{{ o }}</option>
            <option>{{ tx.notSureOption }}</option>
          </select>
        </label>
        <label class="ai-check"><input type="checkbox" required /> {{ tx.agree }}</label>
        <button type="submit" class="dior-btn-primary" :disabled="sending">{{ tx.send }}</button>
        <p class="form-feedback" role="status" :class="{ 'is-success': ok }" :style="message ? 'display:block' : null">{{ message }}</p>
      </form>
    </div>
  </section>
</template>

<script setup>
// Fixed words and the treatment choices are in shared/data/treatment-text.js
const tx = useTreatmentText()

const props = defineProps({
  category: { type: String, default: '' }
})

const options = computed(() => tx.options[props.category] || [])

const { message, ok, sending, send } = useCallbackForm()
</script>
