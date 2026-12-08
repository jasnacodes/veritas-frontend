<template>
  <OurTreatmentsView :key="locale" :locale="locale" />
</template>

<script setup>
import OurTreatmentsView from '~/views/OurTreatmentsView.vue'

// /about → 'en', /ar/about → 'ar' (set by @nuxtjs/i18n from the URL)
const { locale } = useI18n()
</script>
