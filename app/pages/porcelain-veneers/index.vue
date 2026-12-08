<template>
  <PorcelainVeneersView :key="locale" :locale="locale" />
</template>

<script setup>
import PorcelainVeneersView from '~/views/PorcelainVeneersView.vue'

// /about → 'en', /ar/about → 'ar' (set by @nuxtjs/i18n from the URL)
const { locale } = useI18n()
</script>
