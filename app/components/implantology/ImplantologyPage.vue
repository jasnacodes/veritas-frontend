<!-- Advanced Implantology page, used by /advanced-implantology and /ar/advanced-implantology.
     Each section is its own component in components/implantology/. -->
<template>
  <main id="top" :class="{ 'di-ar': isAr }" :dir="isAr ? 'rtl' : undefined" :lang="isAr ? 'ar' : undefined">
    <!-- Page header (same style as the Doctors page) -->
    <PageHero
      :crumbs="[{ label: t.hero.home, to: isAr ? '/ar' : '/' }, { label: t.hero.treatments }]"
      :eyebrow="t.hero.eyebrow"
      :title="t.hero.title"
      :subtitle="t.hero.subtitle"
      :label="t.hero.label"
    />

    <ImplantologyOverview />
    <ImplantologyTreatments />
    <ImplantologySuitability />
    <ImplantologyProcess />
    <ImplantologySuites />
    <ImplantologyAftercare />

    <!-- Doctor: full-bleed 50/50 push, portrait on the right -->
    <CategoryDoctor category="advanced-implantology" prefer="dr-rawa" :lang="lang" :eyebrow="t.hero.eyebrow" :heading="t.doctor.heading" />

    <ImplantologyFaq />
    <ImplantologyContact />
  </main>
</template>

<script setup>
const path = useRoute().path
const { isAr, lang, t } = useImplantologyText()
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
onMounted(() => register(path, isAr ? '/advanced-implantology' : '/ar/advanced-implantology', isAr ? 'en' : 'ar'))

useSeoMeta({ title: t.seo.title, description: t.seo.description })
</script>
