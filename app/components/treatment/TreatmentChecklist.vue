<!-- Heading with lists and a photo. Used for Suitability, Prepare and Precautions.
     lists: [{ title?, items: [] }]  points: [{ title, text }] -->
<template>
  <section :id="id" class="ai-section ai-suit">
    <div class="ai-section-head">
      <p class="eyebrow dark">{{ eyebrow }}</p>
      <h2 class="section-heading-serif">{{ heading }}</h2>
      <p v-if="intro" class="ai-intro">{{ intro }}</p>
    </div>
    <div class="ai-suit-grid">
      <div v-if="image && imageFirst" class="ai-suit-media"><img :src="image" :alt="alt" /></div>
      <div class="ai-suit-lists">
        <ul v-if="points.length" class="ai-list">
          <li v-for="p in points" :key="p.title"><strong class="di-li-t">{{ p.title }}</strong> {{ p.text }}</li>
        </ul>
        <template v-for="(list, i) in lists" :key="i">
          <h3 v-if="list.title" class="ai-h3 di-sub">{{ list.title }}</h3>
          <ul class="ai-list">
            <li v-for="item in list.items" :key="item">{{ item }}</li>
          </ul>
        </template>
        <p v-if="phone" class="ai-body" style="margin-top:18px;"><a :href="`tel:${phone.replace(/[^+\d]/g, '')}`" style="color:inherit;" dir="ltr">{{ phone }}</a></p>
        <slot />
      </div>
      <div v-if="image && !imageFirst" class="ai-suit-media"><img :src="image" :alt="alt" /></div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  id: { type: String, required: true },
  eyebrow: { type: String, required: true },
  heading: { type: String, required: true },
  intro: { type: String, default: '' },
  lists: { type: Array, default: () => [] },
  points: { type: Array, default: () => [] },
  image: { type: String, default: '' },
  alt: { type: String, default: '' },
  phone: { type: String, default: '' },
  imageFirst: { type: Boolean, default: false }
})
</script>
