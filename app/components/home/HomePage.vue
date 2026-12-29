<!-- The home page, used by / (English) and /ar (Arabic). Each section is its own component in this folder;
     this file sets their order and loads the two lists that come from the admin. -->
<template>
  <main id="top" :class="{ 'di-ar': isAr }" :dir="isAr ? 'rtl' : undefined" :lang="isAr ? 'ar' : undefined">
    <HomeHero />
    <HomePhilosophy />
    <HomeCategories :categories="categories" />
    <HomeFounderNote />
    <HomeSpecialties />
    <HomeFilm />
    <HomeDoctors :doctors="doctors" />
    <HomeClips />
    <HomeJourney />
  </main>
</template>

<script setup>
const { isAr, lang, t } = useHomeText()

useSeoMeta({ title: t.seo.title, description: t.seo.description })

if (isAr) {
  useHead({
    htmlAttrs: { lang: 'ar' },
    link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&display=swap' }]
  })
}

// Header link to the other language
const path = useRoute().path
const { register } = useLanguageSwitch()
onMounted(() => register(path, isAr ? '/' : '/ar', isAr ? 'en' : 'ar'))

// Fetch the first picture (shown until the hero film starts) before the other files.
useHead({ link: [{ rel: 'preload', as: 'image', type: 'image/webp', href: '/assets/veritas-lounge-clients.webp', fetchpriority: 'high' }] })

// Home page motion: split text, mini reels, doctor carousel, video pause buttons
useHomeEffects()

// Loaded here, so every section is in place when the motion starts
const { data: categories } = await useAsyncData(`home-categories-${lang}`, () => $fetch('/api/v1/treatment-categories', { query: { lang } }).then((r) => r.data))
const { data: doctors } = await useAsyncData(`home-doctors-${lang}`, () => $fetch('/api/v1/home-doctors', { query: { lang } }).then((r) => r.data))
</script>
