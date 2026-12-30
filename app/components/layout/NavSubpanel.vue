<!-- Second-level menu panel (e.g. Advanced Implantology → Dental Implants) with two photos.
     Photo sizes are worked out from the space left beside the menu, as in the prototype. -->
<template>
  <aside
    ref="panelEl"
    class="nav-subpanel"
    :class="{ open: !!menu, 'photos-fill': fill, 'photos-compact': compact, 'chrome-ar': isAr }"
    :dir="isAr ? 'rtl' : undefined" :lang="isAr ? 'ar' : 'en'"
    :style="panelStyle"
    role="dialog"
    aria-modal="false"
    :aria-label="menu ? tr(menu.title) : 'Treatments'"
    :aria-hidden="String(!menu)"
  >
    <div class="subpanel-top">
      <button class="drawer-close-btn subpanel-back" :aria-label="tr('Back to menu')" @click="emit('close')">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M9 1L3 7l6 6" /></svg>
        <span>{{ tr('Back') }}</span>
      </button>
    </div>

    <div v-if="menu" ref="gridEl" class="subpanel-grid" :style="gridStyle">
      <div ref="listColEl" class="subpanel-list-col">
        <p class="eyebrow dark subpanel-eyebrow">{{ tr(menu.eyebrow || 'DENTISTRY & IMPLANTS') }}</p>
        <h2 class="subpanel-title">{{ tr(menu.title) }}</h2>
        <ul class="subpanel-list">
          <li v-for="(label, i) in menu.items" :key="label" :style="{ '--i': i }">
            <NuxtLink :to="menu.anchors[label] || menu.page" class="subpanel-link" @click="emit('navigate')">
              <span>{{ itemText(label) }}</span>
              <span aria-hidden="true">&rsaquo;</span>
            </NuxtLink>
          </li>
        </ul>
        <NuxtLink :to="categoryPage" class="sweeping-link dark subpanel-all" @click="emit('navigate')">{{ tr('Discover') }} {{ tr(menu.title) }}</NuxtLink>
      </div>

      <div ref="mediaEl" class="subpanel-media-col" :style="{ marginTop: mediaTop + 'px' }">
        <NuxtLink
          v-for="f in menu.features"
          :key="f.title"
          :to="categoryPage"
          class="subpanel-feature"
          @click="emit('navigate')"
        >
          <div class="subpanel-feature-img"><img :src="f.image" :alt="tr(f.title)" /></div>
          <p class="subpanel-feature-title">{{ tr(f.title) }}</p>
          <p class="subpanel-feature-caption">{{ tr(f.caption) }}</p>
        </NuxtLink>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { submenus } from '#shared/data/navigation'

const props = defineProps({ menuKey: { type: String, default: null } })
const emit = defineEmits(['close', 'navigate'])

// These categories also list treatments published in the admin panel.
// The hardcoded items stay, and are all that shows if the server cannot be reached.
const ADMIN_MENUS = ['advanced-implantology', 'aesthetic-dentistry', 'medical-aesthetics', 'plastic-surgery', 'skin-treatments', 'weight-loss']
const published = ref({})
const { isAr, tr } = useArabicChrome()

// Admin treatments carry their own Arabic name.
function itemText(label) {
  const t = isAr.value && Object.values(published.value).flat().find((p) => p.name === label)
  return (t && t.name_ar) || tr(label)
}

// Loaded as soon as the website opens, so the list is ready before the menu is.
// Opening the menu checks again, keeping what is shown until the answer arrives.
async function loadPublished(key) {
  if (!ADMIN_MENUS.includes(key)) return
  try {
    published.value[key] = await $fetch(`/api/v1/treatment-menu/${key}`)
  } catch {
    // Keep the last list; the hardcoded items always show.
  }
}

onMounted(() => ADMIN_MENUS.forEach(loadPublished))
watch(() => props.menuKey, loadPublished)

const menu = computed(() => {
  const base = props.menuKey ? submenus[props.menuKey] : null
  if (!ADMIN_MENUS.includes(props.menuKey)) return base

  const items = [...base.items]
  const anchors = { ...base.anchors }
  for (const t of published.value[props.menuKey] || []) {
    // Skip treatments that already have their own link, e.g. /dental-implants
    if (items.includes(t.name) || Object.values(anchors).includes(`/${t.slug}`)) continue
    items.push(t.name)
    anchors[t.name] = `/${t.slug}`
  }
  // On Arabic pages, link to the Arabic version of each treatment that has one
  if (isAr.value) {
    const ready = new Set(Object.values(published.value).flat().filter((t) => t.has_arabic).map((t) => `/${t.slug}`))
    for (const [label, address] of Object.entries(anchors)) {
      if (ready.has(address)) anchors[label] = `/ar${address}`
    }
  }
  return { ...base, items, anchors }
})

// The category page in the menu's language, for the categories that have an Arabic one
const ARABIC_PAGES = ['/advanced-implantology', '/aesthetic-dentistry', '/medical-aesthetics']
const categoryPage = computed(() => (isAr.value && ARABIC_PAGES.includes(menu.value?.page) ? `/ar${menu.value.page}` : menu.value?.page))

const panelEl = ref(null)
const gridEl = ref(null)
const listColEl = ref(null)
const mediaEl = ref(null)

const size = reactive({ w: 190, h: 190, n: 2, gap: null })
const mediaTop = ref(0)
const fill = computed(() => (menu.value?.features.length || 2) >= 2)
const compact = computed(() => Math.min(size.w, size.h) < 150)
const panelStyle = computed(() => ({ '--sub-photo': size.w + 'px', '--sub-photo-h': size.h + 'px', '--sub-count': size.n }))
const gridStyle = computed(() => (size.gap ? { '--sub-gap': size.gap + 'px' } : {}))

// Same maths as the prototype's sizeSubpanelPhotos()
function sizePhotos() {
  const panel = panelEl.value, grid = gridEl.value, listCol = listColEl.value, media = mediaEl.value
  if (!panel || !grid || !listCol || !media || !menu.value) return
  const n = menu.value.features.length || 2
  const gap = 12
  const cs = getComputedStyle(grid)
  const padV = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom)
  const padH = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight)
  const usableH = grid.clientHeight - padV
  let w, h
  mediaTop.value = 0

  if (window.innerWidth > 860) {
    // photos stacked beside the list
    const drawerRight = 12 + Math.min(370, window.innerWidth - 24) + 10
    const room = window.innerWidth - drawerRight - 12 - padH - listCol.offsetWidth - 14
    const GAP_WANTED = 240
    const GAP_MIN = 60
    const wantH = (usableH - gap * (n - 1)) / n
    const photoW = Math.min(wantH, Math.max(140, room - GAP_MIN))
    const colGap = Math.max(GAP_MIN, Math.min(GAP_WANTED, room - photoW))
    size.gap = colGap
    const roomW = room - colGap
    const panelR = panel.getBoundingClientRect()
    h = (panelR.height - gap * (n + 1)) / n
    // Work out where the photos start WITHOUT the margin already applied, so switching from one
    // submenu to another gives the same 12px above the first photo as the first time the panel opens.
    const appliedTop = parseFloat(getComputedStyle(media).marginTop) || 0
    mediaTop.value = panelR.top + gap - (media.getBoundingClientRect().top - appliedTop)
    w = Math.min(h, roomW)
    h = Math.min(h, Math.round(w * 1.3))
  } else {
    // photos side by side under the list
    size.gap = null
    const rowGap = parseFloat(cs.rowGap) || 22
    const leftH = usableH - listCol.offsetHeight - rowGap
    w = (grid.clientWidth - padH - gap * (n - 1)) / n
    w = Math.min(w, Math.max(120, leftH))
    h = w
  }
  size.w = Math.max(80, Math.floor(w))
  size.h = Math.max(80, Math.floor(h))
  size.n = n
}

watch(menu, async (m) => {
  if (!m) return
  await nextTick()
  requestAnimationFrame(sizePhotos)
})

function onResize() { if (menu.value) sizePhotos() }
function onKey(e) { if (e.key === 'Escape' && menu.value) emit('close') }

onMounted(() => {
  window.addEventListener('resize', onResize)
  document.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize)
  document.removeEventListener('keydown', onKey)
})
</script>
