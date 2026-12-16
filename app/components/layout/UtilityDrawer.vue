<!-- Right-hand panel: live search, or the visitor's treatment plan. Opened from the home header icons. -->
<template>
  <div
    class="utility-drawer"
    :class="{ open: !!ui.panel.value }"
    role="dialog"
    aria-modal="true"
    :aria-hidden="String(!ui.panel.value)"
  >
    <div class="utility-drawer-header">
      <h2 class="utility-drawer-title">{{ title }}</h2>
      <button class="drawer-close-btn" aria-label="Close panel" @click="ui.panel.value = null">&times; Close</button>
    </div>

    <div class="utility-drawer-body">
      <!-- Search -->
      <template v-if="ui.panel.value === 'search'">
        <input
          ref="searchEl"
          v-model="query"
          type="search"
          class="dior-input"
          placeholder="Search implants, veneers, Dr. Hendrik, laser..."
        />
        <div style="margin-top:18px;">
          <TreatmentListItem
            v-for="t in results"
            :key="t.id"
            :treatment="t"
            style="cursor:pointer;"
            @click="pick(t.id)"
          />
        </div>
      </template>

      <!-- Treatment plan -->
      <template v-else-if="ui.panel.value === 'plan'">
        <template v-if="planItems.length">
          <TreatmentListItem v-for="t in planItems" :key="t.id" :treatment="t">
            <button class="sweeping-link dark" @click="ui.removeFromPlan(t.id)">Remove</button>
          </TreatmentListItem>
          <div style="margin-top:24px;">
            <NuxtLink to="/doctors" class="dior-btn-primary" style="width:100%; display:inline-flex; align-items:center; justify-content:center;">
              Schedule Selected Treatments
            </NuxtLink>
          </div>
        </template>
        <template v-else>
          <p style="color:#5D676C; margin-bottom:20px;">
            Your clinical treatment plan is currently empty. Explore our Dentistry &amp; Implantology or Clinical Dermatology treatments to compose your consultation.
          </p>
          <NuxtLink to="/doctors" class="dior-btn-primary" style="display:inline-flex; align-items:center;">Book Consultation</NuxtLink>
        </template>
      </template>
    </div>
  </div>
</template>

<script setup>
import { treatments } from '#shared/data/treatments'

const ui = useUi()
const query = ref('')
const searchEl = ref(null)

const title = computed(() => (ui.panel.value === 'search' ? 'Search Veritas Polyclinic' : 'Treatment Plan'))

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  return Object.values(treatments)
    .filter((t) => [t.title, t.description, t.eyebrow].some((x) => x.toLowerCase().includes(q)))
    .slice(0, 6)
})

const planItems = computed(() => ui.plan.value.map((id) => treatments[id]).filter(Boolean))

function pick(id) {
  ui.panel.value = null
  ui.openTreatment(id)
}

watch(ui.panel, async (p) => {
  if (p !== 'search') return
  query.value = ''
  await nextTick()
  searchEl.value?.focus()
})
</script>
