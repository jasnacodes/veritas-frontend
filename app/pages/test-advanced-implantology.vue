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
    <section id="overview" class="ai-push ai-section ai-push-16x10 ai-push-taupe ai-push-card">
      <div class="ai-push-media ov-depth" data-aos="fade-up">
        <div class="ov-depth-photo"><SitePhoto src="/assets/implantology/implant-consult-overview.jpg" alt="Dentist showing a patient a dental implant on a clear jaw model" fetchpriority="high" /></div>
      </div>
      <div class="ai-push-copy" data-aos="fade-up" data-aos-delay="150">
        <p class="eyebrow dark">Overview</p>
        <h2 class="ai-h2">Implants</h2>
        <p class="ai-body">An implant is an artificial root that is placed in the jawbone. Most implants look like a type of screw and are made of titanium, a biocompatible material to which bone attaches easily.</p>
        <!-- <p class="ai-body">Implants are fitted with a crown, a bridge, a partial or frame prosthesis, or an overdenture (snap on denture). This treatment is also known as implant surgery.</p> -->
        <NuxtLink to="/doctors" class="sweeping-link dark">Book a Visit</NuxtLink>
      </div>
    </section>

    <!-- Available treatments: Dior product grid with big portrait images -->
    <section id="treatments" class="ai-section ai-grid-wrap">
      <div class="ai-section-head">
        <p class="eyebrow dark" data-aos="fade-down">Treatments</p>
        <h2 class="section-heading-serif" data-aos="fade-down" data-aos-delay="100">Designed Around Your Needs</h2>
        <p class="ai-intro" data-aos="fade-down" data-aos-delay="200">Discover advanced solutions tailored to your dental needs.</p>
      </div>
      <TreatmentSwiper data-aos="main-rise" data-aos-offset="200" :slides="treatmentSlides" />
    </section>

    <!-- Suitability: heading on top, list and image below -->
    <section id="suitability" class="ai-section suit-frame">
      <div class="suit-frame-grid">
        <div class="suit-frame-media"><div class="suit-frame-photo" data-aos="fade-right" data-aos-offset="120"><SitePhoto src="/assets/implantology/implant-suitability-portrait.jpg" alt="Smiling woman in a cream blouse" style="object-position:50% 32%;" loading="lazy" /></div></div>
        <div class="suit-frame-text">
          <p class="eyebrow dark" data-aos="fade-up" data-aos-offset="120">Suitability</p>
          <h2 class="section-heading-serif" data-aos="fade-up" data-aos-offset="120" data-aos-delay="100">Implant Suitability</h2>
          <!-- <p class="suit-frame-sub">Personalised assessment based on your oral health and individual needs.</p> -->
          <p data-aos="fade-up" data-aos-offset="120" data-aos-delay="200">In principle, an implant can be placed in any adult. However, sufficient jawbone is needed. Where there is not enough bone, new bone can usually be added with an additional treatment.</p>
          <p data-aos="fade-up" data-aos-offset="120" data-aos-delay="300">If you still have your own teeth, the surrounding gums must be healthy. If they are not, this is treated first.</p>
          <p data-aos="fade-up" data-aos-offset="120" data-aos-delay="400">To see whether implant surgery is right for you, your practitioner will examine your mouth and review your X-rays.</p>
        </div>
      </div>
    </section>

    <!-- Process: full-bleed image banner, then the steps -->
    <section id="process" class="ai-section">
      <div class="hero-section ai-banner">
        <div class="hero-media-wrap"><SitePhoto class="hero-media" src="/assets/implantology/implant-consult-banner.jpg" alt="Dentist explaining a dental implant on a jaw model to a patient" style="object-position:center 55%;" loading="lazy" /><div class="hero-scrim"></div></div>
        <div class="hero-overlay-content">
          <p class="eyebrow" data-aos="fade-up" data-aos-offset="120">Process</p>
          <h2 class="hero-title ai-banner-title" data-aos="fade-up" data-aos-offset="120" data-aos-delay="100">Implant placement</h2>
        </div>
      </div>
      <div class="proc">
        <div class="proc-row proc-row-top">
          <div class="proc-step" data-aos="fade-right" data-aos-offset="120">
            <span class="proc-num">01</span>
            <div>
              <h3 class="ai-h3">{{ processSteps[0].title }}</h3>
              <p>{{ processSteps[0].text }}</p>
            </div>
          </div>
          <div class="proc-step" data-aos="fade-down" data-aos-offset="120" data-aos-delay="100">
            <span class="proc-num">02</span>
            <div>
              <h3 class="ai-h3">{{ processSteps[1].title }}</h3>
              <p>{{ processSteps[1].text }}</p>
            </div>
          </div>
          <figure class="proc-photo proc-square" data-aos="fade-left" data-aos-offset="120" data-aos-delay="200"><SitePhoto src="/assets/implantology/scene-implant-suite.jpg" alt="Implant placement in the surgery suite" loading="lazy" /></figure>
        </div>
        <div class="proc-row proc-row-bottom">
          <figure class="proc-photo proc-wide" data-aos="fade-right" data-aos-offset="120"><SitePhoto src="/assets/interiors/reception-emerald-wide.jpg" alt="Veritas reception" loading="lazy" /></figure>
          <div class="proc-step" data-aos="fade-up" data-aos-offset="120" data-aos-delay="100">
            <span class="proc-num">03</span>
            <div>
              <h3 class="ai-h3">{{ processSteps[2].title }}</h3>
              <p>{{ processSteps[2].text }}</p>
            </div>
          </div>
          <div class="proc-step" data-aos="fade-left" data-aos-offset="120" data-aos-delay="200">
            <span class="proc-num">04</span>
            <div>
              <h3 class="ai-h3">{{ processSteps[3].title }}</h3>
              <p>{{ processSteps[3].text }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Inside our implant suites: Dior editorial gallery -->
    <section id="suites" class="ai-section ai-gallery-wrap" aria-label="Inside our implant suites">
      <div class="suites-head">
        <div>
          <p class="eyebrow dark">The suites</p>
          <h2 class="section-heading-serif suites-title">Inside our implant suites</h2>
        </div>
        <p class="ai-intro suites-intro">Private, calm rooms designed to help you settle in. Every detail is planned so you can feel at ease during your visit.</p>
      </div>
      <div class="suites-grid">
        <div class="suites-col suites-col-1">
          <figure class="editorial-card suites-big" data-aos="fade-right" data-aos-duration="1400" data-aos-easing="ease-in-out" data-aos-offset="120"><SitePhoto src="/assets/implantology/suite-stone-table.jpg" alt="Oral surgery suite at Veritas with a stone table and a treatment chair" loading="lazy" /><div class="card-scrim"></div>
            <figcaption class="card-overlay-bottom"><span class="card-label-title">Oral Surgery Suite</span></figcaption></figure>
        </div>
        <div class="suites-col">
          <figure class="editorial-card suites-small" data-aos="fade-right" data-aos-duration="1400" data-aos-easing="ease-in-out" data-aos-offset="120" data-aos-delay="700"><SitePhoto src="/assets/implantology/suite-flowers-table.jpg" alt="Private consultation suite at Veritas with orchids and skincare on a stone table" loading="lazy" /><div class="card-scrim"></div>
            <figcaption class="card-overlay-bottom"><span class="card-label-title">Private Consultation</span></figcaption></figure>
        </div>
        <div class="suites-note">
          <p class="eyebrow dark">Our clinic</p>
          <h3 class="ai-h3 suites-note-title">Calm, private and planned around you</h3>
          <p class="ai-body suites-note-text">Every suite is set up with your comfort and privacy in mind.</p>
          <NuxtLink to="/interiors" class="sweeping-link dark suites-note-link">Explore our clinic</NuxtLink>
        </div>
      </div>
    </section>

    <!-- Aftercare: heading on top, text and image below -->
    <section id="aftercare" class="ai-section ai-after">
      <div class="after-rows">
        <div class="after-row">
          <div class="after-text after-text-tan" data-aos="fade-right" data-aos-duration="1200" data-aos-easing="ease-in-out" data-aos-offset="120">
            <p class="eyebrow dark">Aftercare</p>
            <h2 class="section-heading-serif">Caring for your implant</h2>
            <p class="ai-body">Plaque and tartar on the implant and on the crown, bridge or prosthesis can inflame the gums around it. Left untreated, this can lead to bone loss and loss of the implant.</p>
          </div>
          <div class="after-photo" data-aos="fade-left" data-aos-duration="1200" data-aos-easing="ease-in-out" data-aos-offset="120"><SitePhoto src="/assets/implantology/aftercare-consult.jpg" alt="Dentist talking with a patient and holding a tablet in a Veritas dental suite" style="object-position:58% center;" loading="lazy" /></div>
        </div>
        <div class="after-row">
          <div class="after-photo" data-aos="fade-right" data-aos-duration="1200" data-aos-easing="ease-in-out" data-aos-offset="120"><SitePhoto src="/assets/implantology/aftercare-skin-consult.jpg" alt="Calm, bright waiting lounge at Veritas with soft seating and a stone reception desk" style="object-position:50% center;" loading="lazy" /></div>
          <div class="after-text after-text-light" data-aos="fade-left" data-aos-duration="1200" data-aos-easing="ease-in-out" data-aos-offset="120">
            <ul class="after-list">
              <li><p class="ai-time">First 2.5 months</p><p>No load on the implant while it integrates and heals.</p></li>
              <li><p class="ai-time">After 4 months</p><p>The implant is sufficiently integrated.</p></li>
              <li><p class="ai-time">First weeks</p><p>Gums may feel sensitive, but keep brushing gently. It passes after a few weeks.</p></li>
            </ul>
            <NuxtLink to="/doctors" class="sweeping-link dark">Book a Visit</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Doctor: full-bleed 50/50 push, portrait on the right -->
    <DoctorHighlight doctor="dr-rawa" eyebrow="Advanced Implantology"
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
        <form class="booking-form ai-form" id="ai-callback-form" method="post" @submit.prevent="send">
          <h3 class="ai-h3">Request a call back</h3>
          <label>Full name<input class="dior-input" type="text" name="name" required /></label>
          <label>Email<input class="dior-input" type="email" name="email" required /></label>
          <CallbackPhone label="Phone" />
          <label>Treatment of interest
            <select class="dior-input" name="treatment">
              <option>Dental Implants</option>
              <option>Full Mouth Dental Implants</option>
              <option>Same Day Dental Implants</option>
              <option>Not sure yet</option>
            </select>
          </label>
          <label class="ai-check"><input type="checkbox" required /> I agree to be contacted by the clinic.</label>
          <button type="submit" class="dior-btn-primary" :disabled="sending">Request a Call Back</button>
          <p class="form-feedback" id="ai-callback-msg" role="status" :class="{ 'is-success': ok }" :style="message ? 'display:block' : null">{{ message }}</p>
        </form>
      </div>
    </section>
  </main>
</template>

<script setup>
const { message, ok, sending, send } = useCallbackForm()
// Treatments gallery. The last two photos have no treatment of their own, so they invite a visit.
const gallery = '/assets/implantology/gallery'
const treatmentSlides = [
  { src: `${gallery}/full-mouth.jpg`, alt: 'Close-up of a healthy, full smile', focus: 'center 35%', eyebrow: 'Implants / Full arch', title: 'Full Mouth Dental Implants', to: '/doctors', link: 'Explore more' },
  { src: `${gallery}/profile-portrait.jpg`, alt: 'Smiling woman with a gold earring', focus: '58% center', eyebrow: 'Advanced Implantology', title: 'Confidence that lasts', to: '/book', link: 'Book a Visit' },
  { src: `${gallery}/same-day.jpg`, alt: 'Woman smiling with her chin on her hand', focus: 'center 25%', eyebrow: 'Implants / Immediate', title: 'Same Day Dental Implants', to: '/doctors', link: 'Explore more' },
  { src: `${gallery}/pearl-portrait.jpg`, alt: 'Smiling woman resting her chin on her hand, wearing a pearl earring', focus: '90% center', eyebrow: 'Implants / Tooth replacement', title: 'Dental Implants', to: '/dental-implants', link: 'Explore more' },
  { src: `${gallery}/smile-portrait.jpg`, alt: 'Smiling dark-haired woman in a cream blouse', focus: 'center 25%', eyebrow: 'Advanced Implantology', title: 'A smile made for you', to: '/book', link: 'Book a Visit' }
]

// Process steps, shown as a grid of four.
const processSteps = [
  {
    "title": "Before the operation",
    "text": "You may receive prescriptions for medicines to have at home before the operation. Follow the instructions for taking them carefully."
  },
  {
    "title": "Blood thinners and allergies",
    "text": "If you take blood thinners, they may need to be paused in consultation with your GP or specialist. Never stop them on your own. Tell us in advance about any allergies."
  },
  {
    "title": "The operation",
    "text": "The implant is placed in your jawbone under local anaesthesia. Over the next 2 to 6 months the bone attaches to the implant (osseointegration), creating a solid foundation for your new tooth."
  },
  {
    "title": "After the operation",
    "text": "Expect some swelling or discolouration of the gums, cheek and lips, which is usually temporary. Your doctor will usually prescribe pain relief. Contact us if you have heavy bleeding, pain, a rash or any other concern."
  }
]
definePageMeta({'bodyClass': 'ai-page'})

// Without JavaScript the fade-up elements must still be visible.
useHead({ noscript: [{ innerHTML: '<style>[data-aos]{opacity:1!important;transform:none!important}.tswipe .tswipe-slide{opacity:1!important;translate:none!important}</style>' }] })

useSeoMeta({
  title: "Advanced Implantology (test copy) — VERITAS POLYCLINIC DUBAI",
  robots: "noindex, nofollow",
  description: "Guided implant surgery and full mouth rehabilitation, planned on 3D scans for precision, comfort and results that last."
})
</script>
