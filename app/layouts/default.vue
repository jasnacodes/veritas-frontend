<!-- Frame shared by every page: header, side menu, right panel, treatment pop-up and footer.
     Pages choose their header and footer with definePageMeta({ headerVariant, footer, bodyClass }). -->
<template>
  <div>
    <SiteHeader :variant="route.meta.headerVariant || 'page'" />

    <div class="drawer-backdrop" :class="{ open: ui.navOpen.value || !!ui.panel.value }" aria-hidden="true" @click="ui.closeAll()" />
    <!-- The Arabic menu sits on the right, the English one on the left. A new one is built when the
         language changes, so the closed menu does not slide across the screen to its new side. -->
    <NavDrawer :key="isAr ? 'ar' : 'en'" />
    <UtilityDrawer />
    <TreatmentModal />

    <slot />

    <GatewayFooter v-if="route.meta.footer === 'gateway'" />
    <SiteFooter v-else />
  </div>
</template>

<script setup>
const route = useRoute()
const ui = useUi()
const { isAr } = useArabicChrome()

useHead({
  bodyAttrs: {
    class: computed(() => [route.meta.bodyClass, ui.animations.value ? 'animate-enabled' : null].filter(Boolean).join(' '))
  }
})

// Close menus whenever the page changes
watch(() => route.fullPath, () => {
  ui.closeAll()
  ui.closeTreatment()
})
</script>
