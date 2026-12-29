<!-- Aesthetic Dentistry page. Each section is its own component in components/dentistry/. -->
<template>
  <main id="top" class="ad-page">
    <!-- Page header (same style as the Doctors page) -->
    <PageHero
      :crumbs="[{ label: 'HOME', to: '/' }, { label: 'TREATMENTS' }]"
      eyebrow="AESTHETIC DENTISTRY"
      title="The Art of a Natural Smile"
      subtitle="Veneers, bonding, whitening and smile design, planned digitally so your new smile suits your face and feels like your own."
      label="Aesthetic Dentistry"
    />

    <DentistryOverview />
    <DentistryTreatments />
    <DentistrySuitability />
    <DentistryProcess />
    <DentistrySuites />
    <DentistryAftercare />

    <DoctorHighlight doctor="dr-camille"
      image="/assets/doctors/dr-camille.jpg"
      alt="Dr. Camille Laurent, DDS"
      heading="Your aesthetic dentist"
      body="Designs every smile around your face, and guides you from the first photos to the final result."
      name="Dr. Camille Laurent"
      credentials="Aesthetic Veneers & Smile Design · DDS"
    />

    <DentistryFaq />
    <DentistryContact />
  </main>
</template>

<script setup>
definePageMeta({'bodyClass': 'ai-page'})

useSeoMeta({
  title: "Aesthetic Dentistry — VERITAS POLYCLINIC DUBAI",
  description: "Veneers, bonding, whitening and smile design, planned digitally so your new smile suits your face and feels like your own."
})
</script>
