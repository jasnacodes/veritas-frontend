<template>
  <main id="top">
    <!-- Page header (same style as the Doctors page) -->
    <PageHero
      :crumbs="[{ label: 'HOME', to: '/' }, { label: 'TREATMENTS' }]"
      eyebrow="ADVANCED IMPLANTOLOGY"
      title="Strong Teeth, for Life"
      subtitle="Guided implant surgery and full mouth rehabilitation, planned on 3D scans for precision, comfort and results that last."
      label="Advanced Implantology"
    />

    <!-- Intro heading after the section links -->
    <!-- Overview: full-bleed 50/50 push -->
    <section id="overview" class="ai-push ai-section ai-push-16x10 ai-push-taupe">
      <div class="ai-push-media"><SitePhoto src="/assets/implantology/implant-consult-overview.jpg" alt="Dentist showing a patient a dental implant on a clear jaw model" fetchpriority="high" /></div>
      <div class="ai-push-copy">
        <p class="eyebrow dark">Overview</p>
        <h2 class="ai-h2">What is a dental implant?</h2>
        <p class="ai-body">An implant is an artificial root that is placed in the jawbone. Most implants look like a type of screw and are made of titanium, a biocompatible material to which bone attaches easily.</p>
        <p class="ai-body">Implants are fitted with a crown, a bridge, a partial or frame prosthesis, or an overdenture (snap on denture). This treatment is also known as implant surgery.</p>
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
      <div class="ai-products ai-products-over ai-products-bright">
        <article class="ai-product" id="dental-implants">
          <div class="editorial-card ai-portrait"><SitePhoto src="/assets/implantology/dental-suite-1-v2.jpg" alt="Dentist with a smiling patient in the Veritas dental suite" style="object-position:72% center" loading="lazy" /><div class="card-scrim"></div>
            <div class="product-over-text"><p class="ai-product-eyebrow">Implants / Tooth replacement</p><h3 class="ai-product-title">Dental Implants</h3><NuxtLink to="/dental-implants" class="sweeping-link light">Explore more</NuxtLink></div></div>
        </article>
        <article class="ai-product" id="full-mouth">
          <div class="editorial-card ai-portrait"><SitePhoto src="/assets/veritas-consultation.jpg" alt="Specialist explaining a 3D scan of the teeth to a patient" style="object-position:47% center" loading="lazy" /><div class="card-scrim"></div>
            <div class="product-over-text"><p class="ai-product-eyebrow">Implants / Full arch</p><h3 class="ai-product-title">Full Mouth Dental Implants</h3><NuxtLink to="/doctors" class="sweeping-link light">Explore more</NuxtLink></div></div>
        </article>
        <article class="ai-product" id="same-day">
          <div class="editorial-card ai-portrait"><SitePhoto src="/assets/implantology/hero-same-day-implants.jpg" alt="Same-day dental implants" loading="lazy" /><div class="card-scrim"></div>
            <div class="product-over-text"><p class="ai-product-eyebrow">Implants / Immediate</p><h3 class="ai-product-title">Same Day Dental Implants</h3><NuxtLink to="/doctors" class="sweeping-link light">Explore more</NuxtLink></div></div>
        </article>
      </div>
    </section>

    <!-- Suitability: heading on top, list and image below -->
    <section id="suitability" class="ai-section ai-suit">
      <div class="ai-section-head">
        <p class="eyebrow dark">Suitability</p>
        <h2 class="section-heading-serif">Who are implants suitable for?</h2>
      </div>
      <div class="ai-suit-grid">
        <div class="ai-suit-lists">
          <ul class="ai-list">
            <li>In principle, an implant can be placed in any adult. However, sufficient jawbone is needed. Where there is not enough bone, new bone can usually be added with an additional treatment.</li>
            <li>If you still have your own teeth, the surrounding gums must be healthy. If they are not, this is treated first.</li>
            <li>To see whether implant surgery is right for you, your practitioner will examine your mouth and review your X-rays.</li>
          </ul>
        </div>
        <div class="ai-suit-media"><SitePhoto src="/assets/interiors/suite-xray-consult.jpg" alt="Dentist reviewing the X-ray with a patient in a consultation suite" loading="lazy" /></div>
      </div>
    </section>

    <!-- Process: full-bleed image banner, then the steps -->
    <section id="process" class="ai-section">
      <div class="hero-section ai-banner">
        <div class="hero-media-wrap"><SitePhoto class="hero-media" src="/assets/implantology/implant-consult-banner.jpg" alt="Dentist explaining a dental implant on a jaw model to a patient" style="object-position:center 55%;" loading="lazy" /><div class="hero-scrim"></div></div>
        <div class="hero-overlay-content">
          <p class="eyebrow">Process</p>
          <h2 class="hero-title ai-banner-title">How does implant placement work?</h2>
        </div>
      </div>
      <div class="ai-wrap">
        <ol class="ai-steps">
          <li><div class="editorial-card step-media"><SitePhoto src="/assets/veritas-lounge-clients.jpg" alt="Waiting lounge before treatment" loading="lazy" /></div><h3 class="ai-h3">Before the operation</h3><p>You may receive prescriptions for medicines to have at home before the operation. Follow the instructions for taking them carefully.</p></li>
          <li><div class="editorial-card step-media"><SitePhoto src="/assets/interiors/reception-emerald-wide.jpg" alt="Veritas reception" loading="lazy" /></div><h3 class="ai-h3">Blood thinners and allergies</h3><p>If you take blood thinners, they may need to be paused in consultation with your GP or specialist. Never stop them on your own. Tell us in advance about any allergies.</p></li>
          <li><div class="editorial-card step-media"><SitePhoto src="/assets/implantology/scene-implant-suite.jpg" alt="Implant placement" loading="lazy" /></div><h3 class="ai-h3">The operation</h3><p>The implant is placed in your jawbone under local anaesthesia. Over the next 2 to 6 months the bone attaches to the implant (osseointegration), creating a solid foundation for your new tooth.</p></li>
          <li><div class="editorial-card step-media"><SitePhoto src="/assets/interiors/lounge-arch-glass.jpg" alt="Recovering in the lounge" loading="lazy" /></div><h3 class="ai-h3">After the operation</h3><p>Expect some swelling or discolouration of the gums, cheek and lips, which is usually temporary. Your doctor will usually prescribe pain relief. Contact us if you have heavy bleeding, pain, a rash or any other concern.</p></li>
        </ol>
      </div>
    </section>

    <!-- Inside our implant suites: Dior editorial gallery -->
    <section class="ai-section ai-gallery-wrap" aria-label="Inside our implant suites">
      <div class="ai-section-head">
        <p class="eyebrow dark">The suites</p>
        <h2 class="section-heading-serif">Inside our implant suites</h2>
      </div>
      <div class="ai-gallery ai-gallery-2">
        <figure class="editorial-card"><SitePhoto src="/assets/interiors/oral-surgery-2.jpg" alt="Oral surgery suite at Veritas" loading="lazy" /><div class="card-scrim"></div>
          <figcaption class="card-overlay-bottom"><span class="card-label-title">Oral Surgery Suite</span></figcaption></figure>
        <figure class="editorial-card"><SitePhoto src="/assets/interiors/private-office-consult.jpg" alt="Private consultation office" loading="lazy" /><div class="card-scrim"></div>
          <figcaption class="card-overlay-bottom"><span class="card-label-title">Private Consultation</span></figcaption></figure>
      </div>
    </section>

    <!-- Aftercare: heading on top, text and image below -->
    <section id="aftercare" class="ai-section ai-suit">
      <div class="ai-section-head">
        <p class="eyebrow dark">Aftercare</p>
        <h2 class="section-heading-serif">Caring for your implant</h2>
      </div>
      <div class="ai-suit-grid">
        <div class="ai-suit-media"><SitePhoto src="/assets/interiors/dental-suite-dialogue.jpg" alt="Patient talking with the implant dentist about aftercare" loading="lazy" /></div>
        <div class="ai-suit-lists">
          <p class="ai-body">Plaque and tartar on the implant and on the crown, bridge or prosthesis can inflame the gums around it. Left untreated, this can lead to bone loss and loss of the implant.</p>
          <div class="ai-timeline">
          <div><p class="ai-time">First 2.5 months</p><p>No load on the implant while it integrates and heals.</p></div>
          <div><p class="ai-time">After 4 months</p><p>The implant is sufficiently integrated.</p></div>
          <div><p class="ai-time">First weeks</p><p>Gums may feel sensitive, but keep brushing gently. It passes after a few weeks.</p></div>
        </div>
        </div>
      </div>
    </section>

    <!-- Doctor: full-bleed 50/50 push, portrait on the right -->
    <DoctorHighlight doctor="dr-rawa"
      image="/assets/dr-rawa-taher.jpg" webp
      alt="Dr. Rawa Taher"
      heading="Your implantologist"
      body="Plans every implant on 3D scans and guides you from first consultation to final crown."
      name="Dr. Rawa Taher"
      credentials="Implantologist · Founder"
    />

    <!-- FAQs -->
    <section id="faqs" class="ai-section ai-faq-wrap">
      <div class="ai-wrap ai-narrow">
        <p class="eyebrow dark ai-center">FAQs</p>
        <h2 class="section-heading-serif">Implant questions</h2>
        <div class="ai-faq">
          <details><summary>Does implant surgery hurt?</summary><p>The implant is placed under local anaesthesia, so you should not feel pain during the procedure. Some swelling or soreness afterwards is normal and is managed with prescribed pain relief.</p></details>
          <details><summary>How long does the whole treatment take?</summary><p>The implant needs 2 to 6 months to integrate with the bone. With a two phase treatment, the abutment and crown follow after that, so plan for several months in total.</p></details>
          <details><summary>What if I do not have enough jawbone?</summary><p>New bone can usually be added with an additional treatment before or during implant placement.</p></details>
          <details><summary>How do I look after my implant?</summary><p>Brush and clean around it daily as your hygienist shows you, and keep your regular checkups to prevent inflammation.</p></details>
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
              <option>Dental Implants</option>
              <option>Full Mouth Dental Implants</option>
              <option>Same Day Dental Implants</option>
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
  title: "Advanced Implantology — VERITAS POLYCLINIC DUBAI",
  description: "Guided implant surgery and full mouth rehabilitation, planned on 3D scans for precision, comfort and results that last."
})
</script>
