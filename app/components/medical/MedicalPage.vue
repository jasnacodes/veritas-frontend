<!-- Medical Aesthetics page, used by /medical-aesthetics.
     Each section is its own component in components/medical/. -->
<template>
  <main id="top" class="ad-page ma-page">
    <!-- Page header (same style as the Doctors page) -->
    <PageHero
      :crumbs="[{ label: 'HOME', to: '/' }, { label: 'TREATMENTS' }]"
      eyebrow="MEDICAL AESTHETICS"
      title="Skin, Naturally Refined"
      subtitle="Doctor led injectables and skin treatments that refresh your look subtly, so you still look like yourself, only rested."
      label="Medical Aesthetics"
    />

    <MedicalOverview />
    <MedicalTreatments />
    <MedicalSuitability />
    <MedicalProcess />
    <MedicalSuites />
    <MedicalAftercare />

    <DoctorHighlight doctor="dr-nadia"
      image="/assets/doctors/dr-nadia.jpg"
      alt="Dr. Nadia Al-Mansoor"
      heading="Your aesthetic doctor"
      body="Focuses on natural, balanced results and plans every treatment around your skin and your goals."
      name="Dr. Nadia Al-Mansoor"
      credentials="Dermatology & Aesthetics · MD"
    />

    <MedicalFaq />
    <MedicalContact />
  </main>
</template>

<script setup>
useSeoMeta({
  title: "Medical Aesthetics — VERITAS POLYCLINIC DUBAI",
  description: "Doctor led injectables and skin treatments that refresh your look subtly, so you still look like yourself, only rested."
})
</script>
