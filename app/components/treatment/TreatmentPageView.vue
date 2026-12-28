<!-- The treatment page, used by the English address (/<treatment>) and the Arabic one (/ar/<treatment>).
     All content comes from the admin; empty sections are not shown. -->
<template>
  <main id="top" class="di-page" :class="{ 'di-ar': lang === 'ar' }" :dir="lang === 'ar' ? 'rtl' : undefined" :lang="lang">

    <PageHero
      :crumbs="[{ label: tx.home, to: '/' }, { label: tx.treatments }, { label: t.category.name.toUpperCase(), to: t.category.to }]"
      :eyebrow="t.name.toUpperCase()"
      :title="t.name"
      :subtitle="t.subtitle"
      :label="t.name"
      :facts="t.facts"
    >
      <p v-if="t.hasArabic" class="di-lang">
        <NuxtLink v-if="lang === 'ar'" :to="`/${slug}`" lang="en" class="sweeping-link dark">English</NuxtLink>
        <NuxtLink v-else :to="`/ar/${slug}`" lang="ar" class="sweeping-link dark">العربية</NuxtLink>
      </p>
    </PageHero>
    <TreatmentOverview v-if="t.overview" v-bind="t.overview" :show-procedure-link="!!t.procedure?.steps?.length" />

    <TreatmentChecklist
      v-if="t.suitability"
      v-bind="t.suitability"
      id="suitability"
      :eyebrow="tx.suitability"
      :heading="tx.suitabilityHeading"
      :intro="tx.suitabilityIntro(t.practitioner)"
    />

    <TreatmentSteps v-if="t.procedure?.steps?.length" v-bind="t.procedure" />

    <TreatmentChecklist v-if="t.preparation" v-bind="t.preparation" id="prepare" :eyebrow="tx.before" :heading="tx.prepare" />

    <TreatmentChecklist v-if="t.precautions" v-bind="t.precautions" id="precautions" :eyebrow="tx.precautions" :heading="tx.thingsToKnow" image-first />

    <TreatmentAftercare v-if="t.aftercare" v-bind="t.aftercare" :practitioner="t.practitioner" />

    <DoctorHighlight
      v-if="t.doctor?.image"
      :doctor="t.doctor.id"
      :image="t.doctor.image"
      :alt="t.doctor.name"
      :heading="t.doctor.heading"
      :body="t.doctor.note"
      :name="t.doctor.name"
      :credentials="t.doctor.credentials"
    />

    <TreatmentFaq v-if="t.faqs?.length" :heading="t.faqHeading" :items="t.faqs" />

    <CallbackForm :category="t.category.to" />
  </main>
</template>

<script setup>
import text from '~~/shared/data/treatment-text.js'

const props = defineProps({
  lang: { type: String, default: 'en' }
})

// Components inside the page read their fixed words in this language.
provide('treatmentLang', props.lang)
const tx = text[props.lang]

const slug = useRoute().params.slug
const { data: t, error } = await useFetch(`/api/v1/treatment-pages/${slug}`, { query: props.lang === 'ar' ? { lang: 'ar' } : {} })
if (!t.value) throw createError({ statusCode: error.value?.statusCode || 404, statusMessage: error.value?.statusMessage || 'Treatment not found', fatal: true })

useSeoMeta({
  title: () => t.value.seo.title,
  description: () => t.value.seo.description,
  robots: 'noindex, nofollow'
})

// Header link to the other language, only when this page has both
const path = useRoute().path
const { register } = useLanguageSwitch()
onMounted(() => {
  if (!t.value.hasArabic) return
  if (props.lang === 'ar') register(path, `/${slug}`, 'en')
  else register(path, `/ar/${slug}`, 'ar')
})

if (props.lang === 'ar') {
  useHead({
    htmlAttrs: { lang: 'ar' },
    link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&display=swap' }]
  })
}
</script>
