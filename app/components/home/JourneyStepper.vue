<!-- Five-stage patient journey tabs on the home page. -->
<template>
  <div class="journey-stepper" role="region" :aria-label="t.journey.stepper">
    <div class="journey-tabs" role="tablist">
      <button
        v-for="(s, i) in t.journey.tabs"
        :key="s"
        class="journey-tab"
        :class="{ active: active === i }"
        role="tab"
        :aria-selected="String(active === i)"
        @click="active = i"
      >
        <span class="stage-num">{{ String(i + 1).padStart(2, '0') }}</span>
        <span class="stage-name">{{ s }}</span>
      </button>
    </div>

    <div class="journey-detail-panel">
      <p class="journey-detail-eyebrow">{{ stage.eyebrow }}</p>
      <h3 class="journey-detail-title">{{ stage.title }}</h3>
      <p class="journey-detail-copy">{{ stage.copy }}</p>
      <NuxtLink :to="to('/doctors')" class="sweeping-link dark">{{ t.journey.begin }}</NuxtLink>
    </div>
  </div>
</template>

<script setup>
const { t, to } = useHomeText()
const active = ref(0)
const stage = computed(() => t.journey.stages[active.value])
</script>
