<!-- Contact details and the call back form -->
<template>
  <section id="book" class="ai-greige ai-section">
    <div class="ai-wrap ai-cta">
      <div class="ai-cta-copy">
        <p class="eyebrow dark">{{ t.cta.eyebrow }}</p>
        <h2 class="ai-h2">{{ t.cta.heading }}</h2>
        <p class="ai-lead" :style="{ textAlign: isAr ? 'right' : 'left' }">{{ t.cta.lead }}</p>
        <p class="ai-cta-talk">{{ t.cta.talk }}</p>
        <p class="ai-cta-contact">
          <!-- In Arabic these stay left to right -->
          <template v-if="isAr"><bdi dir="ltr">[+971 5X XXX XXXX]</bdi><br /><bdi dir="ltr">[hello@domain]</bdi></template>
          <template v-else>[+971 5X XXX XXXX]<br />[hello@domain]</template>
        </p>
      </div>
      <form class="booking-form ai-form" id="ai-callback-form" method="post" @submit.prevent="send">
        <h3 class="ai-h3">{{ t.form.heading }}</h3>
        <label>{{ t.form.name }}<input class="dior-input" type="text" name="name" required /></label>
        <label>{{ t.form.email }}<input class="dior-input" type="email" name="email" required /></label>
        <CallbackPhone :label="t.form.phone" />
        <label>{{ t.form.treatment }}
          <select class="dior-input" name="treatment">
            <option v-for="option in t.form.options" :key="option">{{ option }}</option>
          </select>
        </label>
        <label class="ai-check"><input type="checkbox" required /> {{ t.form.agree }}</label>
        <button type="submit" class="dior-btn-primary" :disabled="sending">{{ t.form.submit }}</button>
        <p class="form-feedback" id="ai-callback-msg" role="status" :class="{ 'is-success': ok }" :style="message ? 'display:block' : null">{{ message }}</p>
      </form>
    </div>
  </section>
</template>

<script setup>
const { message, ok, sending, send } = useCallbackForm()
const { isAr, t } = useDentistryText()
</script>
