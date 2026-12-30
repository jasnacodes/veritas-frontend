<!-- The doctor on a category page. Photo, name, job title and biography all come from the
     admin (Laravel); nothing is shown when there is no backend. -->
<template>
  <DoctorHighlight v-if="data"
    :doctor="data.id"
    :image="data.image || ''"
    :alt="data.name"
    :eyebrow="eyebrow"
    :heading="data.gender === 'female' && headingFemale ? headingFemale : heading"
    :body="(data.bio || '').split(/\n+/)[0]"
    :name="data.name"
    :credentials="data.role || data.specialty"
  />
</template>

<script setup>
const props = defineProps({
  category: { type: String, required: true },
  prefer: { type: String, default: '' }, // a doctor to show instead of the most experienced
  lang: { type: String, default: 'en' },
  eyebrow: { type: String, default: '' }, // the department
  heading: { type: String, required: true },
  headingFemale: { type: String, default: '' } // Arabic words differ for a woman
})

const { data } = await useFetch(`/api/v1/category-doctor/${props.category}`, {
  key: `category-doctor-${props.category}-${props.lang}`,
  query: { lang: props.lang, ...(props.prefer && { doctor: props.prefer }) },
  transform: (answer) => answer?.data ?? null
})
</script>
