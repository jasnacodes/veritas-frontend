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

    <section id="overview" class="ai-push ai-section ai-push-16x10">
      <div class="ai-push-media"><img src="/assets/derma-atelier.jpg" alt="Dermatology atelier at Veritas" /></div>
      <div class="ai-push-copy">
        <p class="eyebrow dark">Overview</p>
        <h2 class="ai-h2">What is medical aesthetics?</h2>
        <p class="ai-body">Medical aesthetics covers non surgical treatments that improve the look and health of your skin, carried out by qualified doctors.</p>
        <p class="ai-body">It includes injectables such as anti wrinkle injections and fillers, and skin treatments such as peels, microneedling and skin boosters. Every plan starts with a medical assessment of your skin.</p>
        <NuxtLink to="/doctors" class="sweeping-link dark">Book a Visit</NuxtLink>
      </div>
    </section>

    <!-- Available treatments: Dior product grid with big portrait images -->
    <section id="treatments" class="ai-section ai-grid-wrap">
      <div class="ai-section-head">
        <p class="eyebrow dark">Treatments</p>
        <h2 class="section-heading-serif">Available treatment options</h2>
        <p class="ai-intro ai-note">Only treatments offered at Veritas Clinic are listed. [Confirm list with the clinic.]</p>
      </div>
      <div class="ai-products">
        <article class="ai-product" id="botox">
          <div class="editorial-card ai-portrait"><img src="/assets/veritas-smile-portrait.jpg" alt="Anti-wrinkle treatment" /></div>
          <p class="ai-product-eyebrow">Injectables / Anti wrinkle</p>
          <h3 class="ai-product-title">Botox</h3>
          <p class="ai-product-desc">Softens expression lines on the forehead, between the brows and around the eyes.</p>
          <NuxtLink to="/botox" class="sweeping-link dark">Explore more</NuxtLink>
        </article>
        <article class="ai-product" id="dermal-fillers">
          <div class="editorial-card ai-portrait"><img src="/assets/implantology/treatment-room.jpg" alt="Doctor assessing a patient's face before dermal fillers" style="object-position:62% center" /></div>
          <p class="ai-product-eyebrow">Injectables / Volume</p>
          <h3 class="ai-product-title">Dermal Fillers</h3>
          <p class="ai-product-desc">Hyaluronic acid fillers to restore lost volume, define contours and soften folds.</p>
          <a href="#book" class="sweeping-link dark">Explore more</a>
        </article>
        <article class="ai-product" id="skin-boosters">
          <div class="editorial-card ai-portrait"><img src="/assets/derma-atelier.jpg" alt="Skin treatment room" /></div>
          <p class="ai-product-eyebrow">Skin / Rejuvenation</p>
          <h3 class="ai-product-title">Skin Boosters</h3>
          <p class="ai-product-desc">Injectable hydration that improves skin quality, glow and fine lines, with little or no downtime.</p>
          <a href="#book" class="sweeping-link dark">Explore more</a>
        </article>
      </div>
    </section>

    <section id="suitability" class="ai-push ai-push-reverse ai-section ai-push-16x10">
      <div class="ai-push-media"><img src="/assets/veritas-lounge-clients.jpg" alt="Clients relaxing in the Veritas lounge" /></div>
      <div class="ai-push-copy">
        <p class="eyebrow dark">Suitability</p>
        <h2 class="ai-h2">Who is medical aesthetics for?</h2>
        <ul class="ai-list">
            <li>Adults who want to refresh their appearance or improve skin concerns such as lines, volume loss, acne or pigmentation.</li>
            <li>Some treatments are not suitable during pregnancy or breastfeeding, or with certain medical conditions. Tell us about your health and medicines.</li>
            <li>At your consultation the doctor assesses your skin and explains which treatments, if any, are right for you.</li>
          </ul>
      </div>
    </section>

    <!-- Process: full-bleed image banner, then the steps -->
    <section id="process" class="ai-section">
      <div class="hero-section ai-banner">
        <div class="hero-media-wrap"><img class="hero-media" src="/assets/interiors-suite.jpg" alt="Bright private treatment suite at Veritas" style="object-position:center 60%;" /><div class="hero-scrim"></div></div>
        <div class="hero-overlay-content">
          <p class="eyebrow">Process</p>
          <h2 class="hero-title ai-banner-title">How does your treatment work?</h2>
        </div>
      </div>
      <div class="ai-wrap">
        <ol class="ai-steps">
          <li><div class="editorial-card step-media"><img src="/assets/interiors/private-office-consult.jpg" alt="Patient talking with the doctor at consultation" loading="lazy" style="object-position:60% center" /></div><h3 class="ai-h3">Consultation</h3><p>The doctor discusses your goals, takes your medical history and assesses your skin.</p></li>
          <li><div class="editorial-card step-media"><img src="/assets/interiors/lounge-arch-glass.jpg" alt="Planning your treatment" loading="lazy" /></div><h3 class="ai-h3">Your plan</h3><p>You receive a personal plan with the recommended treatments, number of sessions and expected results.</p></li>
          <li><div class="editorial-card step-media"><img src="/assets/interiors/vital-room.jpg" alt="Patient being treated by the clinical team" loading="lazy" style="object-position:78% center" /></div><h3 class="ai-h3">Treatment</h3><p>Treatments are carried out by the doctor in a private room. Most take 15 to 60 minutes, with numbing cream where needed.</p></li>
          <li><div class="editorial-card step-media"><img src="/assets/interiors/reception-body-mind-smile.jpg" alt="Follow-up visit at Veritas" loading="lazy" /></div><h3 class="ai-h3">Follow up</h3><p>We review your result, usually after two weeks, and adjust the plan if needed.</p></li>
        </ol>
      </div>
    </section>

    <section class="ai-section ai-gallery-wrap" aria-label="Inside our skin suites">
      <div class="ai-section-head">
        <p class="eyebrow dark">The suites</p>
        <h2 class="section-heading-serif">Inside our skin suites</h2>
      </div>
      <div class="ai-gallery ai-gallery-2">
        <figure class="editorial-card"><img src="/assets/hero-clinic.jpg" alt="Calm recovery lounge at Veritas" /><div class="card-scrim"></div>
          <figcaption class="card-overlay-bottom"><span class="card-label-title">Recovery Lounge</span></figcaption></figure>
        <figure class="editorial-card"><img src="/assets/interiors/lounge-dutch-excellence.jpg" alt="Veritas lounge" /><div class="card-scrim"></div>
          <figcaption class="card-overlay-bottom"><span class="card-label-title">Private Lounge</span></figcaption></figure>
      </div>
    </section>

    <section id="aftercare" class="ai-section ai-suit">
      <div class="ai-section-head">
        <p class="eyebrow dark">Aftercare</p>
        <h2 class="section-heading-serif">Caring for your skin after treatment</h2>
      </div>
      <div class="ai-suit-grid">
        <div class="ai-suit-media"><img src="/assets/interiors/dermatology-suite.jpg" alt="Patient talking with the doctor about aftercare" /></div>
        <div class="ai-suit-lists">
          <p class="ai-body">Mild redness, swelling or small bruises can appear after injections or skin treatments. These usually settle within a few days.</p>
          <p class="ai-body">Protect your skin with sunscreen, follow the aftercare advice the doctor gives you, and contact us if anything worries you.</p>
          <div class="ai-timeline">
          <div><p class="ai-time">First 24 hours</p><p>No intense exercise, sauna or massaging the treated area.</p></div>
          <div><p class="ai-time">After 2 weeks</p><p>Anti wrinkle results are fully visible; review visit.</p></div>
          <div><p class="ai-time">Every 3 to 6 months</p><p>Maintenance treatments, depending on the treatment.</p></div>
        </div>
        </div>
      </div>
    </section>

    <DoctorHighlight doctor="dr-nadia"
      image="/assets/doctors/dr-nadia.jpg"
      alt="Dr. Nadia Al-Mansoor"
      heading="Your aesthetic doctor"
      body="Focuses on natural, balanced results and plans every treatment around your skin and your goals."
      name="Dr. Nadia Al-Mansoor"
      credentials="Dermatology & Aesthetics · MD"
    />

    <!-- FAQs -->
    <section id="faqs" class="ai-section ai-faq-wrap">
      <div class="ai-wrap ai-narrow">
        <p class="eyebrow dark ai-center">FAQs</p>
        <h2 class="section-heading-serif">Skin questions</h2>
        <div class="ai-faq">
          <details><summary>Will I still look natural?</summary><p>Yes. We aim for subtle results that refresh your face without changing who you are.</p></details>
          <details><summary>Do injections hurt?</summary><p>Most people feel only a small pinch. Numbing cream can be used, and many fillers contain a local anaesthetic.</p></details>
          <details><summary>Is there any downtime?</summary><p>Most treatments have little or no downtime. Some redness or swelling can last a day or two.</p></details>
          <details><summary>How long do results last?</summary><p>Anti wrinkle injections usually last 3 to 4 months, and fillers from about 6 to 18 months, depending on the product and area.</p></details>
        </div>
      </div>
    </section>

    <!-- Call back -->
    <section id="book" class="ai-greige ai-section">
      <div class="ai-wrap ai-cta">
        <div class="ai-cta-copy">
          <p class="eyebrow dark">Not sure where to start?</p>
          <h2 class="ai-h2">Start with a conversation</h2>
          <p class="ai-lead" style="text-align:left;">You do not need to know which treatment you want. Book a relaxed 30 minute consultation and we will guide you.</p>
          <p class="ai-cta-talk">Talk to our team today</p>
          <p class="ai-cta-contact">[+971 5X XXX XXXX]<br />[hello@domain]</p>
        </div>
        <form class="booking-form ai-form" id="ai-callback-form">
          <h3 class="ai-h3">Request a call back</h3>
          <label>Full name<input class="dior-input" type="text" name="name" required /></label>
          <label>Email<input class="dior-input" type="email" name="email" required /></label>
          <label>Phone<input class="dior-input" type="tel" name="phone" required /></label>
          <label>Treatment of interest
            <select class="dior-input" name="treatment">
              <option>Botox</option>
              <option>Dermal Fillers</option>
              <option>Skin Boosters</option>
              <option>Not sure yet</option>
            </select>
          </label>
          <label class="ai-check"><input type="checkbox" required /> I agree to be contacted by the clinic.</label>
          <button type="submit" class="dior-btn-primary">Request a Call Back</button>
          <p class="form-feedback" id="ai-callback-msg" role="status"></p>
        </form>
      </div>
    </section>
  </main>
</template>

<script setup>
definePageMeta({'bodyClass': 'ai-page'})

useSeoMeta({
  title: "Medical Aesthetics — VERITAS POLYCLINIC DUBAI",
  description: "Doctor led injectables and skin treatments that refresh your look subtly, so you still look like yourself, only rested."
})
</script>
