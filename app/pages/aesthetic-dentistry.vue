<template>
  <main id="top">
    <!-- Page header (same style as the Doctors page) -->
    <PageHero
      :crumbs="[{ label: 'HOME', to: '/' }, { label: 'TREATMENTS' }]"
      eyebrow="AESTHETIC DENTISTRY"
      title="The Art of a Natural Smile"
      subtitle="Veneers, bonding, whitening and smile design, planned digitally so your new smile suits your face and feels like your own."
      label="Aesthetic Dentistry"
    />

    <section id="overview" class="ai-push ai-section">
      <div class="ai-push-media"><img src="/assets/veritas-smile-closeup.jpg" alt="Close-up of a natural, bright smile" /></div>
      <div class="ai-push-copy">
        <p class="eyebrow dark">Overview</p>
        <h2 class="ai-h2">What is aesthetic dentistry?</h2>
        <p class="ai-body">Aesthetic dentistry improves the colour, shape, size and alignment of your teeth, while keeping them healthy. The aim is a smile that looks natural and fits your face.</p>
        <p class="ai-body">Treatments range from simple whitening to a full smile makeover with veneers or crowns. Wherever possible, we preserve as much of your natural tooth as we can.</p>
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
        <article class="ai-product" id="porcelain-veneers">
          <div class="editorial-card ai-portrait"><img src="/assets/implantology/scene-dental-suite.jpg" alt="Dentist matching the tooth shade for porcelain veneers" style="object-position:22% center" /></div>
          <p class="ai-product-eyebrow">Veneers / Porcelain</p>
          <h3 class="ai-product-title">Porcelain Veneers</h3>
          <p class="ai-product-desc">Thin porcelain shells bonded to the front of the teeth to change their colour, shape or length.</p>
          <NuxtLink to="/porcelain-veneers" class="sweeping-link dark">Explore more</NuxtLink>
        </article>
        <article class="ai-product" id="teeth-whitening">
          <div class="editorial-card ai-portrait"><img src="/assets/dental-couture.jpg" alt="Bright, natural smile after teeth whitening" /></div>
          <p class="ai-product-eyebrow">Whitening / Brightening</p>
          <h3 class="ai-product-title">Teeth Whitening</h3>
          <p class="ai-product-desc">Professional whitening under dental supervision to lift stains and brighten your natural teeth safely.</p>
          <a href="#book" class="sweeping-link dark">Explore more</a>
        </article>
        <article class="ai-product" id="clear-aligners">
          <div class="editorial-card ai-portrait"><img src="/assets/smile-design.jpg" alt="Digital smile design for clear aligners" style="object-position:center" /></div>
          <p class="ai-product-eyebrow">Alignment / Orthodontics</p>
          <h3 class="ai-product-title">Clear Aligners</h3>
          <p class="ai-product-desc">Nearly invisible, removable trays that gradually straighten your teeth, planned on a 3D scan.</p>
          <a href="#book" class="sweeping-link dark">Explore more</a>
        </article>
      </div>
    </section>

    <section id="suitability" class="ai-push ai-push-reverse ai-section">
      <div class="ai-push-media"><img src="/assets/interiors/dental-suite-dialogue.jpg" alt="Dentist discussing the smile plan with a patient" /></div>
      <div class="ai-push-copy">
        <p class="eyebrow dark">Suitability</p>
        <h2 class="ai-h2">Who is aesthetic dentistry for?</h2>
        <ul class="ai-list">
          <li>Adults who want to change the colour, shape or alignment of their teeth, or close small gaps.</li>
          <li>Your teeth and gums need to be healthy first. Decay or gum disease is treated before any cosmetic work.</li>
          <li>At your consultation we examine your teeth, take photos and scans, and explain which options suit you.</li>
        </ul>
      </div>
    </section>

    <!-- Process: full-bleed image banner, then the steps -->
    <section id="process" class="ai-section">
      <div class="hero-section ai-banner">
        <div class="hero-media-wrap"><img class="hero-media" src="/assets/interiors/implant-suite-bright.jpg" alt="Dentist with a patient in a bright Veritas dental suite" style="object-position:center 55%;" /><div class="hero-scrim"></div></div>
        <div class="hero-overlay-content">
          <p class="eyebrow">Process</p>
          <h2 class="hero-title ai-banner-title">How does a smile makeover work?</h2>
        </div>
      </div>
      <div class="ai-wrap">
        <ol class="ai-steps">
          <li><div class="editorial-card step-media"><img src="/assets/interiors/private-office-consult.jpg" alt="Smile consultation" loading="lazy" /></div><h3 class="ai-h3">Consultation</h3><p>We listen to what you would like to change, examine your teeth and gums, and take photos and a digital scan.</p></li>
          <li><div class="editorial-card step-media"><img src="/assets/veritas-consultation.jpg" alt="Digital smile design on screen" loading="lazy" /></div><h3 class="ai-h3">Digital smile design</h3><p>Your new smile is designed on screen, so you can see the planned shape and shade before any treatment begins.</p></li>
          <li><div class="editorial-card step-media"><img src="/assets/implantology/clinic-treatment-3d.jpg" alt="Dental treatment room" loading="lazy" /></div><h3 class="ai-h3">Trial smile</h3><p>Where suitable, a temporary mockup is placed on your teeth so you can try the new look and give feedback.</p></li>
          <li><div class="editorial-card step-media"><img src="/assets/interiors/reception-body-mind-smile.jpg" alt="Body, mind, smile at Veritas" loading="lazy" /></div><h3 class="ai-h3">Final treatment</h3><p>Veneers, bonding, whitening or aligners are completed over one or more visits, then checked and fine tuned.</p></li>
        </ol>
      </div>
    </section>

    <section class="ai-section ai-gallery-wrap" aria-label="Inside our dental suites">
      <div class="ai-section-head">
        <p class="eyebrow dark">The suites</p>
        <h2 class="section-heading-serif">Inside our dental suites</h2>
      </div>
      <div class="ai-gallery ai-gallery-2">
        <figure class="editorial-card"><img src="/assets/interiors/dental-room-1-curved-glass.jpg" alt="Dental Room 1 at Veritas" /><div class="card-scrim"></div>
          <figcaption class="card-overlay-bottom"><span class="card-label-title">Dental Room 1</span></figcaption></figure>
        <figure class="editorial-card"><img src="/assets/interiors/dental-room-2-consult.jpg" alt="Dental Room 2 at Veritas" /><div class="card-scrim"></div>
          <figcaption class="card-overlay-bottom"><span class="card-label-title">Dental Room 2</span></figcaption></figure>
      </div>
    </section>

    <section id="aftercare" class="ai-push ai-section">
      <div class="ai-push-media"><img src="/assets/veritas-smile-portrait.jpg" alt="Patient with a natural smile" /></div>
      <div class="ai-push-copy">
        <p class="eyebrow dark">Aftercare</p>
        <h2 class="ai-h2">Caring for your new smile</h2>
        <p class="ai-body">Veneers, bonding and crowns need the same care as natural teeth: brush twice a day, clean between your teeth and keep your regular checkups.</p>
        <p class="ai-body">Coffee, tea, red wine and smoking can stain bonding and whitened teeth over time. A hygienist visit helps keep your smile bright.</p>
        <div class="ai-timeline">
          <div><p class="ai-time">First 48 hours</p><p>Avoid strongly coloured food and drinks after whitening.</p></div>
          <div><p class="ai-time">Every 6 months</p><p>Checkup and professional clean.</p></div>
          <div><p class="ai-time">Long term</p><p>Wear a night guard if you grind your teeth, to protect veneers.</p></div>
        </div>
      </div>
    </section>

    <DoctorHighlight doctor="dr-camille"
      image="/assets/doctors/dr-camille.jpg"
      alt="Dr. Camille Laurent, DDS"
      heading="Your aesthetic dentist"
      body="Designs every smile around your face, and guides you from the first photos to the final result."
      name="Dr. Camille Laurent"
      credentials="Aesthetic Veneers & Smile Design · DDS"
    />

    <!-- FAQs -->
    <section id="faqs" class="ai-section ai-faq-wrap">
      <div class="ai-wrap ai-narrow">
        <p class="eyebrow dark ai-center">FAQs</p>
        <h2 class="section-heading-serif">Smile questions</h2>
        <div class="ai-faq">
          <details><summary>Do veneers damage my natural teeth?</summary><p>Porcelain veneers usually need a thin layer of enamel to be removed. Composite bonding often needs little or none. We always choose the most conservative option that achieves your goal.</p></details>
          <details><summary>How long do veneers last?</summary><p>With good care, porcelain veneers typically last many years. Composite bonding usually needs touch ups sooner.</p></details>
          <details><summary>Is teeth whitening safe?</summary><p>Professional whitening under dental supervision is safe for most people. Some temporary sensitivity is common.</p></details>
          <details><summary>Can I see my new smile before treatment?</summary><p>Yes. With digital smile design, and often a trial smile, you can see and try the planned result first.</p></details>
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
              <option>Porcelain Veneers</option>
              <option>Teeth Whitening</option>
              <option>Clear Aligners</option>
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
  title: "Aesthetic Dentistry — VERITAS POLYCLINIC DUBAI",
  description: "Veneers, bonding, whitening and smile design, planned digitally so your new smile suits your face and feels like your own."
})
</script>
