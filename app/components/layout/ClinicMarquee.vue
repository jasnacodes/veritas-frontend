<!-- Slow moving ticker band (home footer and booking page). -->
<template>
  <!-- Ambient Marquee Ticker -->
  <div class="gateway-marquee" aria-hidden="true">
    <!-- Left to right so the band moves the same way in both languages; the words are repeated for a seamless loop -->
    <div class="gateway-marquee-track" dir="ltr">
      <template v-for="(word, i) in [...tx.marquee, ...tx.marquee.slice(0, 4)]" :key="i"><span dir="auto">{{ word }}</span><span>·</span></template>
    </div>
  </div>
</template>

<script setup>
const { tx } = useBookingText()
</script>
