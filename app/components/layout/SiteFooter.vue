<!-- Footer used on every page except home -->
<template>
  <footer class="site-footer" :class="{ 'chrome-ar': isAr }" :dir="isAr ? 'rtl' : undefined" :lang="isAr ? 'ar' : 'en'" role="contentinfo">
    <div class="footer-tier-bottom">
      <div class="footer-container">
        <div class="follow-row">
          <div class="follow-links">
            <NuxtLink :to="isAr ? '/ar' : '/'" class="sweeping-link dark">{{ tr('Gateway') }}</NuxtLink>
            <NuxtLink :to="isAr ? '/ar' : '/'" class="sweeping-link dark">{{ tr('Polyclinic') }}</NuxtLink>
            <NuxtLink to="/journey" class="sweeping-link dark">{{ tr('Patient Journey') }}</NuxtLink>
            <NuxtLink :to="isAr ? '/ar/doctors' : '/doctors'" class="sweeping-link dark">{{ tr('Book Appointment') }}</NuxtLink>
          </div>
        </div>
        <img src="/assets/veritas-logo.png" alt="Veritas Polyclinic Dubai" class="footer-logo-img" />
      </div>
    </div>
  </footer>
</template>

<script setup>
const { isAr, tr } = useArabicChrome()
</script>
