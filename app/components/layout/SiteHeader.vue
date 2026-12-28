<!-- Top header.
     variant="home": transparent over the hero, solid once scrolled. It never hides.
     variant="page": always solid, with Doctors and Book links. -->
<template>
  <header id="site-header" class="site-header" :class="[stateClass, { 'chrome-ar': isAr }]" :dir="isAr ? 'rtl' : undefined" :lang="isAr ? 'ar' : 'en'" role="banner">
    <div class="header-inner">
      <button
        class="header-icon-btn menu-btn"
        :aria-label="tr('Open navigation menu')"
        :aria-expanded="String(ui.navOpen.value)"
        aria-controls="nav-drawer"
        @click="ui.navOpen.value = true"
      >
        <svg width="20" height="12" viewBox="0 0 20 12" fill="none" aria-hidden="true">
          <line x1="0" y1="2" x2="20" y2="2" stroke="currentColor" stroke-width="1.25" />
          <line x1="0" y1="10" x2="20" y2="10" stroke="currentColor" stroke-width="1.25" />
        </svg>
      </button>

      <NuxtLink to="/" class="brand-wordmark" aria-label="Veritas Polyclinic Dubai Home">
        <img :src="variant === 'home' ? '/assets/veritas-logo.svg' : '/assets/veritas-logo.png'" alt="Veritas Polyclinic Dubai" class="brand-logo-img" />
      </NuxtLink>

      <div v-if="variant === 'home'" class="header-utilities">
        <button class="header-icon-btn" aria-label="Search treatments and specialists" @click="ui.openPanel('search')">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35">
            <circle cx="11" cy="11" r="7.5" />
            <path d="M16.5 16.5L21 21" stroke-linecap="round" />
          </svg>
        </button>
        <NuxtLink to="/doctors" class="header-icon-btn" aria-label="Book Appointment" title="Book Appointment">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35">
            <rect x="3.5" y="4.5" width="17" height="16" rx="2" />
            <path d="M8 2.5v4M16 2.5v4M3.5 9.5h17" stroke-linecap="round" />
          </svg>
        </NuxtLink>
      </div>

      <div v-else class="header-utilities">
        <NuxtLink v-if="other" :to="other.to" :lang="other.lang" :aria-label="other.lang === 'ar' ? 'العربية' : 'English'" class="sweeping-link dark ai-head-link lang-head-link" style="font-size:0.75rem; margin-inline-end:10px;">
          <span class="lang-long">{{ other.lang === 'ar' ? 'العربية' : 'English' }}</span>
          <span class="lang-short" aria-hidden="true">{{ other.lang === 'ar' ? 'عربي' : 'EN' }}</span>
        </NuxtLink>
        <NuxtLink :to="isAr ? '/ar/doctors' : '/doctors'" class="sweeping-link dark ai-head-link" style="font-size:0.75rem; margin-inline-end:10px;">{{ tr('Doctors') }}</NuxtLink>
        <NuxtLink :to="isAr ? '/ar/doctors' : '/doctors'" class="sweeping-link dark ai-head-link" style="font-size:0.75rem;">{{ tr('Book') }}</NuxtLink>
        <NuxtLink to="/contact" class="sweeping-link dark ai-head-link contact-head-link" style="font-size:0.75rem; margin-inline-start:10px;">{{ tr('Contact') }}</NuxtLink>
      </div>
    </div>
  </header>
</template>

<script setup>
const props = defineProps({
  variant: { type: String, default: 'page' }
})

const ui = useUi()
const { isAr, tr } = useArabicChrome()
const { other } = useLanguageSwitch()
const atTop = ref(true)

// The header (with the menu button) never hides. On the home page it is transparent
// over the hero and turns solid white once the page is scrolled.
const stateClass = computed(() => {
  if (props.variant !== 'home') return 'sticky-visible'
  return ['is-home', atTop.value ? 'at-top' : 'sticky-visible']
})

function onScroll() {
  atTop.value = window.scrollY <= 20
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>
