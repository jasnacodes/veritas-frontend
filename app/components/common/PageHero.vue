<!-- Page header used on treatment, doctors and booking pages.
     crumbs: [{ label, to? }] shown before the eyebrow, e.g. HOME / TREATMENTS · BOTOX
     facts: short points shown under the subtitle. Extra content goes in the default slot. -->
<template>
  <section class="subpage-hero" :aria-label="label || title">
    <p class="eyebrow dark">
      <template v-for="(c, i) in crumbs" :key="i">
        <NuxtLink v-if="c.to" :to="c.to" class="ai-crumb">{{ c.label }}</NuxtLink>
        <template v-else>{{ c.label }}</template>
        <template v-if="i < crumbs.length - 1"> / </template>
      </template>
      <template v-if="crumbs.length"> · </template>{{ eyebrow }}
    </p>
    <h1 class="subpage-title">{{ title }}</h1>
    <p v-if="subtitle" class="subpage-subtitle">{{ subtitle }}</p>
    <ul v-if="facts.length" class="di-facts">
      <li v-for="f in facts" :key="f">{{ f }}</li>
    </ul>
    <slot />
  </section>
</template>

<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  label: { type: String, default: '' },
  crumbs: { type: Array, default: () => [] },
  facts: { type: Array, default: () => [] }
})
</script>
