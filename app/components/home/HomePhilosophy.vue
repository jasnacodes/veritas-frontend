<template>
  <!-- 2. Quiet Editorial Pause & Split-Character Animated Copy -->
  <section class="editorial-pause" aria-label="Veritas Philosophy">
    <div class="editorial-pause-inner">
      <div class="atelier-emblem" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1">
          <ellipse cx="16" cy="16" rx="10" ry="13" opacity="0.6" />
          <circle cx="16" cy="16" r="4" fill="#F8F8F8" />
        </svg>
      </div>
      <p class="editorial-sentence split-animate" data-split-text>
        Dutch excellence in implant, aesthetic dentistry, and regenerative dermatology — where every visit makes your smile stronger.
      </p>
      <button class="sweeping-link dark" @click="navigateTo('/doctors')">Book Private Consultation</button>
    </div>
  </section>
</template>
