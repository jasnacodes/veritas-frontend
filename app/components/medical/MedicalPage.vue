<!-- Medical Aesthetics page, used by /medical-aesthetics and /ar/medical-aesthetics.
     Each section is its own component in components/medical/. -->
<template>
  <main id="top" class="ad-page ma-page" :class="{ 'di-ar': isAr }" :dir="isAr ? 'rtl' : undefined" :lang="isAr ? 'ar' : undefined">
    <!-- Page header (same style as the Doctors page) -->
    <PageHero
      :crumbs="[{ label: t.hero.home, to: isAr ? '/ar' : '/' }, { label: t.hero.treatments }]"
      :eyebrow="t.hero.eyebrow"
      :title="t.hero.title"
      :subtitle="t.hero.subtitle"
      :label="t.hero.label"
    />

    <MedicalOverview />
    <MedicalTreatments />
    <MedicalSuitability />
    <MedicalProcess />
    <MedicalSuites />
    <MedicalAftercare />

    <DoctorHighlight doctor="dr-nadia"
      image="/assets/doctors/dr-nadia.jpg"
      :alt="t.doctor.name"
      :heading="t.doctor.heading"
      :body="t.doctor.body"
      :name="t.doctor.name"
      :credentials="t.doctor.credentials"
    />

    <MedicalFaq />
    <MedicalContact />
  </main>
</template>

<script setup>
const path = useRoute().path
const { isAr, lang, t } = useMedicalText()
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
onMounted(() => register(path, isAr ? '/medical-aesthetics' : '/ar/medical-aesthetics', isAr ? 'en' : 'ar'))

useSeoMeta({ title: t.seo.title, description: t.seo.description })
</script>
