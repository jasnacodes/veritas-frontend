<!-- Our Doctors (SSR): doctors come from the API on every visit, so Filament edits show at once. -->
<template>
  <main>
    <PageHero
      eyebrow="MEDICAL BOARD · VERITAS POLYCLINIC DUBAI"
      title="Dutch & International Specialists"
      subtitle="Select any specialist below to view their clinical profile, credentials, and direct suite availability."
    >
      <div class="filter-pill-bar" role="tablist" aria-label="Filter specialists by department">
        <button
          v-for="f in filters"
          :key="f.key"
          class="filter-pill"
          :class="{ active: filter === f.key }"
          @click="setFilter(f.key)"
        >
          {{ f.label }}
        </button>
      </div>
    </PageHero>

    <section class="doctors-section" aria-label="Specialists Directory">
      <div class="doctors-grid">
        <DoctorCard
          v-for="doc in doctors"
          v-show="filter === 'all' || doc.dept === filter"
          :key="doc.id"
          :doctor="doc"
          :expanded="expanded === doc.id"
          @open="expanded = doc.id"
          @close="expanded = null"
        />
      </div>
      <p v-if="error" class="bk-no-slots" style="text-align:center;">Our specialists could not be loaded. Please refresh the page.</p>
    </section>
  </main>
</template>

<script setup>
useSeoMeta({
  title: 'Medical Board & Specialists — VERITAS POLYCLINIC DUBAI',
  description: 'Meet the dentists and dermatologists of Veritas Polyclinic Dubai and book directly with the specialist you choose.'
})

const api = useApi()
const { data: doctors, error } = await useAsyncData('doctors', () => api.getDoctors(), { default: () => [] })

const filter = ref('all')
const expanded = ref(null)

const filters = computed(() => [
  { key: 'all', label: `All Specialists (${doctors.value.length})` },
  { key: 'dental', label: 'Dentistry & Implants' },
  { key: 'derma', label: 'Clinical Dermatology' }
])

function setFilter(key) {
  filter.value = key
  expanded.value = null
}
</script>
