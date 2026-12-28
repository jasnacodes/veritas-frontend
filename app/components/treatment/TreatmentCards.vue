<!-- Heading with photo cards. Used for Before your procedure and Precautions.
     groups: [{ title?, items: [{ title?, text, image, alt }] }] -->
<template>
  <section :id="id" class="ai-section ai-suit">
    <div class="ai-section-head">
      <p class="eyebrow dark">{{ eyebrow }}</p>
      <h2 class="section-heading-serif">{{ heading }}</h2>
      <p v-if="intro" class="ai-intro">{{ intro }}</p>
    </div>
    <div v-for="(group, i) in groups" :key="i" class="ai-wrap">
      <h3 v-if="group.title" class="ai-h3 di-sub" style="text-align:center;">{{ group.title }}</h3>
      <ul :class="group.items.length === 3 ? 'di-care' : 'ai-steps'" style="list-style:none;">
        <li v-for="(item, n) in group.items" :key="n">
          <div v-if="item.image" class="editorial-card step-media"><img :src="item.image" :alt="item.alt || item.title || item.text" loading="lazy" /></div>
          <h3 v-if="item.title" class="ai-h3">{{ item.title }}</h3>
          <p class="ai-body">{{ item.text }}</p>
        </li>
      </ul>
    </div>
    <slot />
  </section>
</template>

<script setup>
defineProps({
  id: { type: String, required: true },
  eyebrow: { type: String, required: true },
  heading: { type: String, required: true },
  intro: { type: String, default: '' },
  groups: { type: Array, required: true }
})
</script>
