<!-- One template for every treatment, at /<treatment-name>, e.g. /full-mouth-implants. The "(treatments)"
     folder only groups the files and is not part of the address. Fixed pages such as /dental-implants
     take priority over this one. Still hidden from search engines while being tested. -->
<template>
  <TreatmentPageView />
</template>

<script setup>
definePageMeta({ bodyClass: 'ai-page' })
</script>
