<template>
  <!-- 3B. Founder's Note (Directly After Department Cards) -->
  <section id="founders-note" class="founders-note-section" aria-label="Founder's Note">
    <div class="founders-note-inner">
      <div class="founders-portrait-wrap">
        <SitePhoto
          src="/assets/dr-rawa-taher.jpg"
          alt="Portrait of Dr. Rawa Taher — Founder of Veritas Polyclinic Dubai"
          loading="lazy"
        />
      </div>
      <div class="founders-note-content">
        <p class="eyebrow dark">FOUNDER'S NOTE · VERITAS POLYCLINIC DUBAI</p>
        <h2 class="founders-note-heading">Trusted &amp; professional in aesthetic care</h2>
        <p class="founders-note-body">
          At Veritas Clinic, we believe that exceptional healthcare begins with trust, compassion, and innovation. We are dedicated to providing comprehensive dental and aesthetic care through advanced technology, clinical expertise, and a personalised approach.
        </p>
        <div class="founders-signature-block">
          <p class="founders-name">Dr. Rawa Taher</p>
          <p class="founders-credentials">Founder &amp; Medical Director · Implantology &amp; Aesthetic Care</p>
        </div>
        <div style="display:flex; gap:20px; align-items:center; flex-wrap:wrap;">
          <NuxtLink to="/doctors" class="dior-btn-primary" style="display:inline-flex; align-items:center;">Book with Dr. Rawa Taher</NuxtLink>
          <NuxtLink to="/doctors" class="sweeping-link dark">Meet the Medical Board</NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
