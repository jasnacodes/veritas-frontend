<template>
  <main>
    <section class="subpage-hero greige">
      <p class="eyebrow dark">BODY · MIND · SMILE</p>
      <h1 class="subpage-title">The Veritas Patient Journey</h1>
      <p class="subpage-subtitle">
        Designed so every visit feels unhurried, discreet, and restorative. Follow how our guests move effortlessly from private arrival to Dutch clinical precision and lasting radiance.
      </p>
      <div style="margin-top:28px; display:flex; gap:16px; justify-content:center; flex-wrap:wrap;">
        <NuxtLink to="/doctors" class="dior-btn-primary" style="display:inline-flex; align-items:center;">Book Your Consultation</NuxtLink>
        <NuxtLink to="/doctors" class="dior-btn-secondary" style="display:inline-flex; align-items:center;">Meet Our Doctors</NuxtLink>
      </div>
    </section>

    <section class="journey-timeline-wrap" aria-label="Five-Stage Patient Experience">
      <!-- Stage 01 -->
      <article class="journey-chapter">
        <div class="journey-chapter-media">
          <img src="/assets/veritas-lounge-clients.jpg" alt="Veritas Reception and Separate Male/Female Lounges" />
        </div>
        <div>
          <p class="journey-chapter-num">01</p>
          <h2 class="journey-chapter-title">Discreet Arrival &amp; Separate VIP Lounges</h2>
          <p class="journey-chapter-copy">
            Your experience begins at our step-free entrance and curved limestone reception. Guests are immediately escorted to acoustically isolated Male or Female Waiting Lounges furnished in cream boucle and emerald velvet.
          </p>
          <ul class="journey-highlights">
            <li>Dedicated Male &amp; Female Waiting Lounges for total privacy</li>
            <li>Zero clinical odor — subtle botanical diffusion &amp; artisanal tea</li>
            <li>Digital check-in completed prior to arrival</li>
          </ul>
          <NuxtLink to="/doctors" class="sweeping-link dark">Reserve Lounge &amp; Appointment</NuxtLink>
        </div>
      </article>

      <!-- Stage 02 -->
      <article class="journey-chapter reverse">
        <div class="journey-chapter-media">
          <img src="/assets/smile-design.jpg" alt="3D Smile Photogrammetry and Panoramic X-Ray" />
        </div>
        <div>
          <p class="journey-chapter-num">02</p>
          <h2 class="journey-chapter-title">3D Smile, Panoramic X-Ray &amp; VISIA Diagnostics</h2>
          <p class="journey-chapter-copy">
            Before any treatment is proposed, we capture a complete anatomical baseline using ultra-low-dose Panoramic X-Ray, 3D intraoral scanning, and multi-spectral VISIA dermal imaging.
          </p>
          <ul class="journey-highlights">
            <li>Lead-shielded Panoramic X-Ray suite &amp; Vital Sign assessment</li>
            <li>4D facial motion capture for natural lip-line harmony</li>
            <li>Sub-surface skin mapping for pigment, vascularity &amp; collagen</li>
          </ul>
          <NuxtLink to="/doctors" class="sweeping-link dark">Explore Diagnostic Specialists</NuxtLink>
        </div>
      </article>

      <!-- Stage 03 -->
      <article class="journey-chapter">
        <div class="journey-chapter-media">
          <img src="/assets/veritas-consultation.jpg" alt="One-on-One Dutch Specialist Consultation" />
        </div>
        <div>
          <p class="journey-chapter-num">03</p>
          <h2 class="journey-chapter-title">Dutch Specialist Curation &amp; Trial Smile</h2>
          <p class="journey-chapter-copy">
            Sit one-on-one with our Dutch and European specialists to review your 3D scans in plain language. For veneer and implant cases, test-drive a physical Trial Smile mockup before committing.
          </p>
          <ul class="journey-highlights">
            <li>Transparent timeline, clinical options &amp; itemized dossier</li>
            <li>Physical &amp; digital Trial Smile preview</li>
            <li>Coordinated Dental + Dermatology calendar if desired</li>
          </ul>
          <NuxtLink to="/doctors" class="sweeping-link dark">Schedule Your Consultation</NuxtLink>
        </div>
      </article>

      <!-- Stage 04 -->
      <article class="journey-chapter reverse">
        <div class="journey-chapter-media">
          <img src="/assets/interiors-suite.jpg" alt="Comfort-First Suites and Color-Coded Sterilization" />
        </div>
        <div>
          <p class="journey-chapter-num">04</p>
          <h2 class="journey-chapter-title">Comfort-First Suites &amp; Sterilization Excellence</h2>
          <p class="journey-chapter-copy">
            Procedures are performed in curved-glass Dental Rooms 1 &amp; 2, our dedicated Oral Surgery suite, or Dermatology Atelier—backed by our hospital-grade color-coded sterilization laboratory.
          </p>
          <ul class="journey-highlights">
            <li>Warm cove lighting, ergonomic chairs &amp; optional twilight sedation</li>
            <li>Color-coded dirty-to-clean autoclave sterilization workflow</li>
            <li>Cryo-cooled laser comfort &amp; ultrasound-guided precision</li>
          </ul>
          <NuxtLink to="/doctors" class="sweeping-link dark">Choose Your Specialist</NuxtLink>
        </div>
      </article>

      <!-- Stage 05 -->
      <article class="journey-chapter">
        <div class="journey-chapter-media">
          <img src="/assets/veritas-smile-closeup.jpg" alt="Timeless Radiance and 24/7 Post-Care Concierge" />
        </div>
        <div>
          <p class="journey-chapter-num">05</p>
          <h2 class="journey-chapter-title">24/7 Post-Care Concierge &amp; Radiance Maintenance</h2>
          <p class="journey-chapter-copy">
            Every visit makes your smile stronger. You depart with bespoke recovery formulations, direct concierge WhatsApp access to your specialist, and scheduled follow-up reviews.
          </p>
          <ul class="journey-highlights">
            <li>Direct specialist follow-up within 24 hours</li>
            <li>10-Year Veritas Porcelain &amp; Implant Care Program</li>
            <li>Quarterly VISIA &amp; hygiene maintenance reminders</li>
          </ul>
          <NuxtLink to="/doctors" class="dior-btn-primary" style="display:inline-flex; align-items:center;">Book Your Visit</NuxtLink>
        </div>
      </article>
    </section>
  </main>
</template>

<script setup>
useSeoMeta({
  title: "The Patient Journey — VERITAS POLYCLINIC DUBAI",
  description: "Your visit to Veritas Polyclinic Dubai, step by step: private arrival, 3D and VISIA diagnostics, a personal plan, treatment and aftercare."
})
</script>
