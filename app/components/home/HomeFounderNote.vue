<template>
  <!-- 3B. Founder's Note (Directly After Department Cards) -->
  <section id="founders-note" class="founders-note-section" :aria-label="t.founder.label">
    <div class="founders-note-inner">
      <div class="founders-portrait-wrap">
        <SitePhoto
          src="/assets/dr-rawa-taher.jpg"
          :alt="t.founder.portrait"
          loading="lazy"
        />
      </div>
      <div class="founders-note-content">
        <p class="eyebrow dark">{{ t.founder.eyebrow }}</p>
        <h2 class="founders-note-heading">{{ t.founder.heading }}</h2>
        <p class="founders-note-body">
          {{ t.founder.body }}
        </p>
        <div class="founders-signature-block">
          <p class="founders-name">{{ t.founder.name }}</p>
          <p class="founders-credentials">{{ t.founder.credentials }}</p>
        </div>
        <div style="display:flex; gap:20px; align-items:center; flex-wrap:wrap;">
          <NuxtLink :to="to('/doctors')" class="dior-btn-primary" style="display:inline-flex; align-items:center;">{{ t.founder.book }}</NuxtLink>
          <NuxtLink :to="to('/doctors')" class="sweeping-link dark">{{ t.founder.board }}</NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const { t, to } = useHomeText()
</script>
