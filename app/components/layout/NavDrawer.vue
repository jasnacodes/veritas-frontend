<!-- Left side menu: department switch, treatment categories, site links and the reduced-motion switch.
     Categories with a submenu open the second-level panel (NavSubpanel). -->
<template>
  <aside
    id="nav-drawer"
    class="nav-drawer"
    :class="{ open: ui.navOpen.value }"
    role="dialog"
    aria-modal="true"
    aria-label="Clinic Navigation"
    :aria-hidden="String(!ui.navOpen.value)"
  >
    <div class="drawer-top">
      <button class="drawer-close-btn" aria-label="Close menu" @click="close">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3">
          <path d="M1 1l12 12M13 1L1 13" />
        </svg>
        <span>Close</span>
      </button>
    </div>

    <div class="drawer-scroll">
      <nav class="drawer-categories" aria-label="Primary Categories">
        <ul>
          <li v-for="item in drawerCategories[pillar]" :key="item.label">
            <button
              class="drawer-cat-btn"
              :class="{ 'is-active': item.submenu && openMenu === item.submenu }"
              :aria-haspopup="item.submenu ? 'true' : null"
              :aria-expanded="item.submenu ? String(openMenu === item.submenu) : null"
              @click="choose(item)"
            >
              <span>{{ item.label }}</span>
              <span aria-hidden="true">&rsaquo;</span>
            </button>
          </li>
        </ul>
      </nav>

      <div class="drawer-divider" />

      <ul class="drawer-utilities">
        <li><NuxtLink to="/" class="drawer-util-link drawer-anchor">Home</NuxtLink></li>
        <li><NuxtLink to="/interiors" class="drawer-util-link drawer-anchor">Clinical Interiors &amp; Suites</NuxtLink></li>
        <li><NuxtLink to="/journey" class="drawer-util-link drawer-anchor">The Patient Journey</NuxtLink></li>
        <li><NuxtLink to="/doctors" class="drawer-util-link drawer-anchor">Medical Board &amp; Specialists</NuxtLink></li>
        <li><NuxtLink to="/doctors" class="drawer-util-link drawer-anchor">Book Appointment</NuxtLink></li>
        <li class="drawer-switch-row">
          <span>Reduced Motion</span>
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

    <div class="drawer-pillar-footer">
      <div class="pillar-pill-group" role="tablist" aria-label="Polyclinic Department">
        <button
          v-for="p in pillars"
          :key="p.key"
          class="pillar-pill"
          :class="{ active: pillar === p.key }"
          role="tab"
          :aria-selected="String(pillar === p.key)"
          @click="switchPillar(p.key)"
        >
          {{ p.label }}
        </button>
      </div>
    </div>
  </aside>

  <NavSubpanel :menu-key="openMenu" @close="openMenu = null" @navigate="close" />
</template>

<script setup>
import { drawerCategories } from '#shared/data/navigation'

const ui = useUi()
const pillar = ref('dental')
const openMenu = ref(null)

const pillars = [
  { key: 'dental', label: 'Dentistry & Implants' },
  { key: 'derma', label: 'Clinical Dermatology' }
]

function choose(item) {
  if (item.submenu) {
    openMenu.value = openMenu.value === item.submenu ? null : item.submenu
    return
  }
  close()
  ui.openTreatment(item.targetId)
}

function switchPillar(key) {
  pillar.value = key
  openMenu.value = null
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
