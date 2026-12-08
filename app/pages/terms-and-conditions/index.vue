<template>
  <TermsView :key="locale" :locale="locale" />
</template>

<script setup>
import TermsView from '~/views/TermsView.vue'

// /about → 'en', /ar/about → 'ar' (set by @nuxtjs/i18n from the URL)
const { locale } = useI18n()
</script>
