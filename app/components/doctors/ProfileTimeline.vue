<!-- Year · title · place rows, used for experience and education. rows: [[year, title, place], ...] -->
<template>
  <ul class="bk-acc-list">
    <li v-for="(r, i) in rows" :key="i">
      <span class="bk-acc-year">{{ r[0] }}</span>
      <b>{{ r[1] }}</b>
      <span v-if="r[2]">{{ r[2] }}</span>
    </li>
  </ul>
</template>

<script setup>
defineProps({ rows: { type: Array, default: () => [] } })
</script>
