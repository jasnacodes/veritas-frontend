<!-- One template for every treatment, at /<treatment-name>, e.g. /full-mouth-implants. The "(treatments)"
     folder only groups the files and is not part of the address. Fixed pages such as /dental-implants
     take priority over this one. Still hidden from search engines while being tested.
     All content comes from one data source; empty sections are not shown. -->
<template>
  <main id="top" class="di-page">

    <PageHero
      :crumbs="[{ label: 'HOME', to: '/' }, { label: 'TREATMENTS' }, { label: t.category.name.toUpperCase(), to: t.category.to }]"
      :eyebrow="t.name.toUpperCase()"
      :title="t.name"
      :subtitle="t.subtitle"
      :label="t.name"
      :facts="t.facts"
    />
    <!-- <pre>{{ t }}</pre> -->
    <TreatmentOverview v-if="t.overview" v-bind="t.overview" :show-procedure-link="!!t.procedure?.steps?.length" />

    <TreatmentChecklist
      v-if="t.suitability"
      v-bind="t.suitability"
      id="suitability"
      eyebrow="Suitability"
      heading="Is this treatment right for you?"
      :intro="`Your ${t.practitioner} will confirm suitability at consultation. This is general information, not a diagnosis.`"
    />

    <TreatmentSteps v-if="t.procedure?.steps?.length" v-bind="t.procedure" />

    <TreatmentChecklist v-if="t.preparation" v-bind="t.preparation" id="prepare" eyebrow="Before your procedure" heading="How to prepare" />

    <TreatmentChecklist v-if="t.precautions" v-bind="t.precautions" id="precautions" eyebrow="Precautions" heading="Things to know" image-first />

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
definePageMeta({ bodyClass: 'ai-page' })

// Content is entered in the admin panel (Treatment Pages) and served by Laravel.
const route = useRoute()
const { data: t, error } = await useFetch(`/api/v1/treatment-pages/${route.params.slug}`)
if (!t.value) throw createError({ statusCode: error.value?.statusCode || 404, statusMessage: error.value?.statusMessage || 'Treatment not found', fatal: true })

useSeoMeta({
  title: () => t.value.seo.title,
  description: () => t.value.seo.description,
  robots: 'noindex, nofollow'
})
</script>
