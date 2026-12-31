<!-- Left side menu: treatment categories, site links and the reduced-motion switch.
     Categories with a submenu open the second-level panel (NavSubpanel). -->
<template>
  <aside
    id="nav-drawer"
    class="nav-drawer"
    :class="{ open: ui.navOpen.value, 'chrome-ar': isAr }"
    :dir="isAr ? 'rtl' : undefined" :lang="isAr ? 'ar' : 'en'"
    role="dialog"
    aria-modal="true"
    aria-label="Clinic Navigation"
    :aria-hidden="String(!ui.navOpen.value)"
  >
    <div class="drawer-top">
      <button class="drawer-close-btn" :aria-label="tr('Close menu')" @click="close">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3">
          <path d="M1 1l12 12M13 1L1 13" />
        </svg>
        <span>{{ tr('Close') }}</span>
      </button>
    </div>

    <div class="drawer-scroll">
      <nav class="drawer-categories" aria-label="Primary Categories">
        <ul>
          <li v-for="item in categories" :key="item.label">
            <button
              class="drawer-cat-btn"
              :class="{ 'is-active': item.submenu && openMenu === item.submenu }"
              :aria-haspopup="item.submenu ? 'true' : null"
              :aria-expanded="item.submenu ? String(openMenu === item.submenu) : null"
              @click="choose(item)"
            >
              <span>{{ tr(item.label) }}</span>
              <span aria-hidden="true">&rsaquo;</span>
            </button>
          </li>
        </ul>
      </nav>

      <div class="drawer-divider" />

      <ul class="drawer-utilities">
        <li><NuxtLink :to="isAr ? '/ar' : '/'" class="drawer-util-link drawer-anchor">{{ tr('Home') }}</NuxtLink></li>
        <li><NuxtLink to="/interiors" class="drawer-util-link drawer-anchor">{{ tr('Clinical Interiors & Suites') }}</NuxtLink></li>
        <li><NuxtLink to="/journey" class="drawer-util-link drawer-anchor">{{ tr('The Patient Journey') }}</NuxtLink></li>
        <li><NuxtLink :to="isAr ? '/ar/doctors' : '/doctors'" class="drawer-util-link drawer-anchor">{{ tr('Medical Board & Specialists') }}</NuxtLink></li>
        <li><NuxtLink :to="isAr ? '/ar/doctors' : '/doctors'" class="drawer-util-link drawer-anchor">{{ tr('Book Appointment') }}</NuxtLink></li>
        <li><NuxtLink :to="isAr ? '/ar/contact' : '/contact'" class="drawer-util-link drawer-anchor">{{ tr('Contact') }}</NuxtLink></li>
        <li class="drawer-switch-row">
          <span>{{ tr('Reduced Motion') }}</span>
          <button
            class="accessibility-switch"
            :class="{ active: ui.animations.value }"
            role="switch"
            :aria-checked="String(ui.animations.value)"
            aria-label="Toggle motion"
            @click="ui.animations.value = !ui.animations.value"
          >
            <span class="switch-thumb" />
          </button>
        </li>
      </ul>
    </div>
  </aside>

  <NavSubpanel :menu-key="openMenu" @close="openMenu = null" @navigate="close" />
</template>

<script setup>
import { drawerCategories } from '#shared/data/navigation'

const ui = useUi()
const { isAr, tr } = useArabicChrome()
const openMenu = ref(null)

// One list for every treatment area with its own panel (no Dentistry / Dermatology switch, no Vital & Sterilization Care link)
const categories = [...drawerCategories.dental, ...drawerCategories.derma].filter((item) => item.submenu)

function choose(item) {
  if (item.submenu) {
    openMenu.value = openMenu.value === item.submenu ? null : item.submenu
    return
  }
  close()
  ui.openTreatment(item.targetId)
}

function close() {
  openMenu.value = null
  ui.navOpen.value = false
}

// Closing the whole menu also closes the second-level panel
watch(ui.navOpen, (open) => {
  if (!open) openMenu.value = null
})
</script>
