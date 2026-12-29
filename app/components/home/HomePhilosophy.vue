<template>
  <!-- 2. Quiet Editorial Pause & Split-Character Animated Copy -->
  <section class="editorial-pause" :aria-label="t.philosophy.label">
    <div class="editorial-pause-inner">
      <div class="atelier-emblem" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1">
          <ellipse cx="16" cy="16" rx="10" ry="13" opacity="0.6" />
          <circle cx="16" cy="16" r="4" fill="#F8F8F8" />
        </svg>
      </div>
      <p class="editorial-sentence split-animate" data-split-text>
        {{ t.philosophy.sentence }}
      </p>
      <button class="sweeping-link dark" @click="navigateTo(to('/doctors'))">{{ t.philosophy.button }}</button>
    </div>
  </section>
</template>

<script setup>
const { t, to } = useHomeText()
</script>
