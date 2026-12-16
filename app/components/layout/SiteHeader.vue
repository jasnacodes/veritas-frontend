<!-- Top header.
     variant="home": transparent over the hero, hides on scroll down and returns on scroll up.
     variant="page": always solid, with Doctors and Book links. -->
<template>
  <header id="site-header" class="site-header" :class="stateClass" role="banner">
    <div class="header-inner">
      <button
        class="header-icon-btn menu-btn"
        aria-label="Open navigation menu"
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
        <img src="/assets/veritas-logo.png" alt="Veritas Polyclinic Dubai" class="brand-logo-img" />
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
        <button class="header-icon-btn" aria-label="Treatment Plan" @click="ui.openPanel('plan')">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35">
            <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
            <rect x="9" y="3" width="6" height="4" rx="1" />
            <path d="M9 12h6M9 16h4" stroke-linecap="round" />
          </svg>
          <span class="icon-badge" :class="{ hidden: !ui.plan.value.length }">{{ ui.plan.value.length }}</span>
        </button>
      </div>

      <div v-else class="header-utilities">
        <NuxtLink to="/doctors" class="sweeping-link dark ai-head-link" style="font-size:0.75rem; margin-right:10px;">Doctors</NuxtLink>
        <NuxtLink to="/doctors" class="sweeping-link dark ai-head-link" style="font-size:0.75rem;">Book</NuxtLink>
      </div>
    </div>
  </header>
</template>

<script setup>
const props = defineProps({
  variant: { type: String, default: 'page' }
})

const ui = useUi()
const atTop = ref(true)
const hidden = ref(false)
const visible = ref(false)
let lastY = 0

const stateClass = computed(() => {
  if (props.variant !== 'home') return 'sticky-visible'
  return { 'at-top': atTop.value, 'header-hidden': hidden.value, 'sticky-visible': visible.value }
})

function onScroll() {
  const y = window.scrollY
  if (y <= 20) {
    atTop.value = true
    hidden.value = false
    visible.value = false
  } else {
    atTop.value = false
    if (y > lastY && y > 120) {
      hidden.value = true
      visible.value = false
    } else if (y < lastY) {
      hidden.value = false
      visible.value = true
    }
  }
  lastY = y
}

onMounted(() => {
  lastY = window.scrollY
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>
