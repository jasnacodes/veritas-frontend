<template>
  <SignupView :key="locale" :locale="locale" />
</template>

<script setup>
import SignupView from '~/views/SignupView.vue'

// /about → 'en', /ar/about → 'ar' (set by @nuxtjs/i18n from the URL)
const { locale } = useI18n()
</script>
