<!-- Home page. Each section is its own component in components/home/; this file sets their order
     and loads the two lists that come from the admin. -->
<template>
  <main id="top">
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
definePageMeta({'bodyClass': 'animate-enabled', 'headerVariant': 'home', 'footer': 'gateway'})

useSeoMeta({
  title: "VERITAS POLYCLINIC DUBAI — Dutch Expertise in Implant, Aesthetic Dentistry & Dermatology",
  description: "Veritas Polyclinic Dubai: Dutch expertise in dental implants, aesthetic dentistry and medical aesthetics, in a calm private clinic."
})

// Fetch the first picture (shown until the hero film starts) before the other files.
useHead({ link: [{ rel: 'preload', as: 'image', type: 'image/webp', href: '/assets/veritas-lounge-clients.webp', fetchpriority: 'high' }] })

// Home page motion: split text, mini reels, doctor carousel, video pause buttons
useHomeEffects()

// Loaded here, so every section is in place when the motion starts
const { data: categories } = await useAsyncData('home-categories', () => $fetch('/api/v1/treatment-categories').then((r) => r.data))
const { data: doctors } = await useAsyncData('home-doctors', () => $fetch('/api/v1/home-doctors').then((r) => r.data))
</script>
