<!-- Treatment details pop-up, opened with useUi().openTreatment(id). -->
<template>
  <div
    class="modal-overlay"
    :class="{ open: !!item }"
    role="dialog"
    aria-modal="true"
    :aria-hidden="String(!item)"
    @click.self="ui.closeTreatment()"
  >
    <div v-if="item" class="modal-sheet">
      <button class="modal-close" aria-label="Close details" @click="ui.closeTreatment()">&times;</button>
      <div class="modal-grid">
        <div class="modal-media">
          <img :src="item.image" :alt="item.title" />
        </div>
        <div class="modal-body">
          <p class="eyebrow dark">{{ item.eyebrow }}</p>
          <h2 class="modal-title">{{ ui.treatmentTitle.value || item.title }}</h2>
          <p class="modal-desc">{{ item.description }}</p>
          <dl class="modal-specs">
            <div v-for="s in item.specs" :key="s.label">
              <dt>{{ s.label }}</dt>
              <dd>{{ s.value }}</dd>
            </div>
          </dl>
          <div class="modal-actions">
            <button class="dior-btn-primary" @click="ui.addToPlan(item.id)">
              {{ inPlan ? 'Added to Treatment Plan' : 'Add to Treatment Plan' }}
            </button>
            <NuxtLink to="/doctors" class="dior-btn-secondary" style="display:inline-flex; align-items:center;">Book Consultation</NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { treatments } from '#shared/data/treatments'

const ui = useUi()
const item = computed(() => (ui.treatmentId.value ? treatments[ui.treatmentId.value] : null))
const inPlan = computed(() => item.value && ui.plan.value.includes(item.value.id))
</script>
