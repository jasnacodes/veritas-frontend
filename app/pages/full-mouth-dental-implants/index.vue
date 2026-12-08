<template>
  <FullMouthImplantsView :key="locale" :locale="locale" />
</template>

<script setup>
import FullMouthImplantsView from '~/views/FullMouthImplantsView.vue'

// /about → 'en', /ar/about → 'ar' (set by @nuxtjs/i18n from the URL)
const { locale } = useI18n()
</script>
