<template>
  <!-- Swipeable treatment gallery: the middle photo is large, its neighbours peek in from the sides. -->
  <div class="tswipe" role="region" aria-roledescription="carousel" aria-label="Treatment options" tabindex="0"
       @keydown.left.prevent="go(-1)" @keydown.right.prevent="go(1)">
    <!-- Large faint copy of the current photo behind the gallery; it cross-fades when the slide changes. -->
    <div class="tswipe-backdrop" aria-hidden="true">
      <SitePhoto v-for="(s, i) in slides" :key="s.title" :src="s.src" alt="" draggable="false" loading="lazy"
           :class="{ 'is-on': i === active }" :style="{ objectPosition: s.focus }" />
    </div>
    <div class="tswipe-stage" @pointerdown="down" @pointerup="up" @pointercancel="startX = null">
      <button v-for="(s, i) in slides" :key="s.title" type="button" class="tswipe-slide"
              :class="{ 'is-active': offset(i) === 0, 'is-jump': jumping.includes(i) }" :data-offset="offset(i)"
              :aria-label="s.title" :tabindex="-1" @click="select(i)">
        <SitePhoto :src="s.src" :alt="s.alt" :style="{ objectPosition: s.focus }" draggable="false" loading="lazy" />
      </button>
    </div>

    <div class="tswipe-caption" aria-live="polite">
      <p class="tswipe-count">{{ pad(active + 1) }} / {{ pad(slides.length) }}</p>
      <p class="ai-product-eyebrow">{{ slides[active].eyebrow }}</p>
      <h3 class="ai-product-title">{{ slides[active].title }}</h3>
      <NuxtLink :to="slides[active].to" class="sweeping-link dark">{{ slides[active].link }}</NuxtLink>
    </div>

    <div class="tswipe-nav">
      <button type="button" aria-label="Previous treatment" @click="go(-1)">&larr;</button>
      <button type="button" aria-label="Next treatment" @click="go(1)">&rarr;</button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ slides: { type: Array, required: true } })
const active = ref(0)
const jumping = ref([])
const startX = ref(null)
let swiped = false

const pad = (n) => String(n).padStart(2, '0')

// Position of a slide relative to the middle one (-2 to 2), wrapping around the ends.
function offset(i, from = active.value) {
  const n = props.slides.length
  const half = Math.floor(n / 2)
  return ((i - from + half + n) % n) - half
}

function show(next) {
  // A slide that wraps from one end to the other must not fly across the screen.
  jumping.value = props.slides.map((_, i) => i).filter((i) => Math.abs(offset(i, next) - offset(i)) > 2)
  active.value = next
}
const go = (step) => show((active.value + step + props.slides.length) % props.slides.length)
const select = (i) => { if (!swiped && i !== active.value) show(i) }

function down(e) { startX.value = e.clientX; swiped = false }
function up(e) {
  if (startX.value === null) return
  const dx = e.clientX - startX.value
  startX.value = null
  if (Math.abs(dx) > 40) { swiped = true; go(dx < 0 ? 1 : -1) }
}
</script>
