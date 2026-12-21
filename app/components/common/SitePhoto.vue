<!-- A photo with a lighter WebP copy for phones and tablets; desktop keeps the original file.
     The copy has the same name and pixel size next to the original: photo.jpg -> photo.webp.
     Only use it when that copy exists, and make a new copy whenever the original changes. -->
<template>
  <picture class="site-photo">
    <source media="(max-width: 1032px)" type="image/webp" :srcset="src.replace(/\.(jpe?g|png)$/i, '.webp')" />
    <img v-bind="$attrs" :src="src" :alt="alt" />
  </picture>
</template>

<script setup>
defineOptions({ inheritAttrs: false })
defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: '' }
})
</script>
