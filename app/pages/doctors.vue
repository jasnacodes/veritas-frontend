<!-- Our Doctors (SSR), in English at /doctors and Arabic at /ar/doctors. Doctors come from the API on
     every visit, so Filament edits show at once. -->
<template>
  <main :class="{ 'di-ar': lang === 'ar' }" :dir="lang === 'ar' ? 'rtl' : undefined" :lang="lang">
    <PageHero
      :eyebrow="tx.eyebrow"
      :title="tx.title"
      :subtitle="tx.subtitle"
    >
      <div class="filter-pill-bar" role="tablist" :aria-label="tx.filterLabel">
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

    <section class="doctors-section" :aria-label="tx.directory">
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
      <p v-if="error" class="bk-no-slots" style="text-align:center;">{{ tx.error }}</p>
    </section>
  </main>
</template>

<script setup>
import text from '~~/shared/data/doctors-text.js'

// pages/ar/doctors.vue shows this same page at /ar/doctors.
const path = useRoute().path
const lang = path.startsWith('/ar/') ? 'ar' : 'en'
const tx = text[lang]

useSeoMeta({
  title: tx.metaTitle,
  description: tx.metaDescription,
  robots: lang === 'ar' ? 'noindex, nofollow' : undefined
})

if (lang === 'ar') {
  useHead({
    htmlAttrs: { lang: 'ar' },
    link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&display=swap' }]
  })
}

// Header link to the other language
const { register } = useLanguageSwitch()
onMounted(() => {
  if (lang === 'ar') register(path, '/doctors', 'en')
  else register(path, '/ar/doctors', 'ar')
})

const api = useApi()
const { data: doctors, error } = await useAsyncData(`doctors-${lang}`, () => api.getDoctors(lang), { default: () => [] })

const filter = ref('all')
const expanded = ref(null)

const filters = computed(() => [
  { key: 'all', label: `${tx.all} (${doctors.value.length})` },
  { key: 'dental', label: tx.dental },
  { key: 'derma', label: tx.derma }
])

function setFilter(key) {
  filter.value = key
  expanded.value = null
}
</script>
