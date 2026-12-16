<!-- Small treatment row with photo, used in search results and the treatment plan. -->
<template>
  <div class="drawer-item-card">
    <img :src="treatment.image" :alt="treatment.title" />
    <div class="drawer-item-info">
      <h4>{{ treatment.title }}</h4>
      <p>{{ treatment.eyebrow }}</p>
      <slot />
    </div>
  </div>
</template>

<script setup>
defineProps({ treatment: { type: Object, required: true } })
</script>
