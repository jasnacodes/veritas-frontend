<!-- Aesthetic Dentistry page, used by /aesthetic-dentistry and /ar/aesthetic-dentistry.
     Each section is its own component in components/dentistry/. -->
<template>
  <main id="top" class="ad-page" :class="{ 'di-ar': isAr }" :dir="isAr ? 'rtl' : undefined" :lang="isAr ? 'ar' : undefined">
    <!-- Page header (same style as the Doctors page) -->
    <PageHero
      :crumbs="[{ label: t.hero.home, to: isAr ? '/ar' : '/' }, { label: t.hero.treatments }]"
      :eyebrow="t.hero.eyebrow"
      :title="t.hero.title"
      :subtitle="t.hero.subtitle"
      :label="t.hero.label"
    />

    <DentistryOverview />
    <DentistryTreatments />
    <DentistrySuitability />
    <DentistryProcess />
    <DentistrySuites />
    <DentistryAftercare />

    <DoctorHighlight doctor="dr-camille"
      image="/assets/doctors/dr-camille.jpg"
      :alt="t.doctor.alt"
      :heading="t.doctor.heading"
      :body="t.doctor.body"
      :name="t.doctor.name"
      :credentials="t.doctor.credentials"
    />

    <DentistryFaq />
    <DentistryContact />
  </main>
</template>

<script setup>
const path = useRoute().path
const { isAr, lang, t } = useDentistryText()
// The doctor block takes its fixed words from here
provide('treatmentLang', lang)

if (isAr) {
  useHead({
    htmlAttrs: { lang: 'ar' },
    link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&display=swap' }]
  })
}

// Header link to the other language
const { register } = useLanguageSwitch()
onMounted(() => register(path, isAr ? '/aesthetic-dentistry' : '/ar/aesthetic-dentistry', isAr ? 'en' : 'ar'))

useSeoMeta({ title: t.seo.title, description: t.seo.description })
</script>
