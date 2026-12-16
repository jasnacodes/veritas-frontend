<!-- Old address /book/dr-rawa: send visitors to /book?doctor=dr-rawa so saved links keep working. -->
<template><div /></template>

<script setup>
const route = useRoute()
await navigateTo({ path: '/book', query: { doctor: route.params.doctor } }, { replace: true, redirectCode: 301 })
</script>
