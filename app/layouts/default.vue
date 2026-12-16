<!-- Frame shared by every page: header, side menu, right panel, treatment pop-up and footer.
     Pages choose their header and footer with definePageMeta({ headerVariant, footer, bodyClass }). -->
<template>
  <div>
    <SiteHeader :variant="route.meta.headerVariant || 'page'" />

    <div class="drawer-backdrop" :class="{ open: ui.navOpen.value || !!ui.panel.value }" aria-hidden="true" @click="ui.closeAll()" />
    <NavDrawer />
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
