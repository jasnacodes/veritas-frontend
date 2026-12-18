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
      <div class="ai-push-media ov-depth">
        <span class="ov-depth-back" aria-hidden="true"></span>
        <div class="ov-depth-photo"><img src="/assets/implantology/implant-consult-overview.jpg" alt="Dentist showing a patient a dental implant on a clear jaw model" /></div>
      </div>
      <div class="ai-push-copy">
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
        <p class="eyebrow dark">Treatments</p>
        <h2 class="section-heading-serif">Available treatment options</h2>
        <p class="ai-intro ai-note">Only treatments offered at Veritas Clinic are listed. [Confirm list with the clinic.]</p>
      </div>
      <div class="ai-products ai-products-over ai-products-bright">
        <article class="ai-product" id="dental-implants">
          <div class="editorial-card ai-portrait"><img src="/assets/implantology/dental-suite-1-v2.jpg" alt="Dentist with a smiling patient in the Veritas dental suite" style="object-position:72% center" /><div class="card-scrim"></div>
            <div class="product-over-text"><p class="ai-product-eyebrow">Implants / Tooth replacement</p><h3 class="ai-product-title">Dental Implants</h3><NuxtLink to="/dental-implants" class="sweeping-link light">Explore more</NuxtLink></div></div>
        </article>
        <article class="ai-product ai-product-short" id="full-mouth">
          <div class="editorial-card ai-portrait"><img src="/assets/veritas-consultation.jpg" alt="Specialist explaining a 3D scan of the teeth to a patient" style="object-position:47% center" /><div class="card-scrim"></div>
            <div class="product-over-text"><p class="ai-product-eyebrow">Implants / Full arch</p><h3 class="ai-product-title">Full Mouth Dental Implants</h3><NuxtLink to="/doctors" class="sweeping-link light">Explore more</NuxtLink></div></div>
        </article>
        <article class="ai-product" id="same-day">
          <div class="editorial-card ai-portrait"><img src="/assets/implantology/hero-same-day-implants.jpg" alt="Same-day dental implants" /><div class="card-scrim"></div>
            <div class="product-over-text"><p class="ai-product-eyebrow">Implants / Immediate</p><h3 class="ai-product-title">Same Day Dental Implants</h3><NuxtLink to="/doctors" class="sweeping-link light">Explore more</NuxtLink></div></div>
        </article>
      </div>
    </section>

    <!-- Suitability: heading on top, list and image below -->
    <section id="suitability" class="ai-section ai-suit ai-suit-card">
      <div class="ai-section-head">
        <p class="eyebrow dark">Suitability</p>
        <h2 class="section-heading-serif">Implant Suitability</h2>
      </div>
      <div class="ai-suit-grid">
        <div class="ai-suit-lists">
          <ul class="ai-list">
            <li>In principle, an implant can be placed in any adult. However, sufficient jawbone is needed. Where there is not enough bone, new bone can usually be added with an additional treatment.</li>
            <li>If you still have your own teeth, the surrounding gums must be healthy. If they are not, this is treated first.</li>
            <li>To see whether implant surgery is right for you, your practitioner will examine your mouth and review your X-rays.</li>
          </ul>
        </div>
        <div class="ai-suit-media"><img src="/assets/implantology/implant-suitability-portrait.jpg" alt="Smiling woman in a cream blouse" style="object-position:50% 32%;" /></div>
      </div>
    </section>

    <!-- Process: full-bleed image banner, then the steps -->
    <section id="process" class="ai-section">
      <div class="hero-section ai-banner">
        <div class="hero-media-wrap"><img class="hero-media" src="/assets/implantology/implant-consult-banner.jpg" alt="Dentist explaining a dental implant on a jaw model to a patient" style="object-position:center 55%;" /><div class="hero-scrim"></div></div>
        <div class="hero-overlay-content">
          <p class="eyebrow">Process</p>
          <h2 class="hero-title ai-banner-title">Implant placement</h2>
        </div>
      </div>
      <div class="step-show" @mouseenter="hold = true" @mouseleave="hold = false" @focusin="hold = true" @focusout="hold = false">
        <div class="step-show-photos">
          <img v-for="(st, i) in processSteps" :key="st.src" :src="st.src" :alt="st.alt" :class="{ 'is-on': i === current }" :loading="i === 0 ? 'eager' : 'lazy'" />
          <div class="step-show-dots" role="tablist" aria-label="Process steps">
            <button v-for="(st, i) in processSteps" :key="st.title" type="button" role="tab" class="step-show-dot" :class="{ 'is-on': i === current }" :aria-selected="i === current" :aria-label="`Step ${i + 1}: ${st.title}`" @click="current = i"></button>
          </div>
        </div>
        <div class="step-show-card">
          <div class="step-show-text" v-for="(st, i) in processSteps" :key="st.title" :class="{ 'is-on': i === current }" :aria-hidden="i !== current">
            <h3 class="ai-h3">{{ st.title }}</h3>
            <p>{{ st.text }}</p>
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
          <figure class="editorial-card suites-big"><img src="/assets/implantology/suite-stone-table.jpg" alt="Oral surgery suite at Veritas with a stone table and a treatment chair" /><div class="card-scrim"></div>
            <figcaption class="card-overlay-bottom"><span class="card-label-title">Oral Surgery Suite</span></figcaption></figure>
        </div>
        <div class="suites-col">
          <figure class="editorial-card suites-small"><img src="/assets/implantology/suite-flowers-table.jpg" alt="Private consultation suite at Veritas with orchids and skincare on a stone table" /><div class="card-scrim"></div>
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
          <div class="after-text after-text-tan">
            <p class="eyebrow dark">Aftercare</p>
            <h2 class="section-heading-serif">Caring for your implant</h2>
            <p class="ai-body">Plaque and tartar on the implant and on the crown, bridge or prosthesis can inflame the gums around it. Left untreated, this can lead to bone loss and loss of the implant.</p>
          </div>
          <div class="after-photo"><img src="/assets/implantology/aftercare-consult.jpg" alt="Dentist talking with a patient and holding a tablet in a Veritas dental suite" style="object-position:58% center;" loading="lazy" /></div>
        </div>
        <div class="after-row">
          <div class="after-photo"><img src="/assets/implantology/aftercare-skin-consult.jpg" alt="Calm, bright waiting lounge at Veritas with soft seating and a stone reception desk" style="object-position:50% center;" loading="lazy" /></div>
          <div class="after-text after-text-light">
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
    <DoctorHighlight doctor="dr-rawa"
      image="/assets/dr-rawa-taher.jpg"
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
// Process steps: the photo and its text change together every 3 seconds.
// It pauses while the mouse or keyboard focus is on it, and stays still for
// visitors who prefer reduced motion.
const processSteps = [
  {
    "src": "/assets/veritas-lounge-clients.jpg",
    "alt": "Waiting lounge before treatment",
    "title": "Before the operation",
    "text": "You may receive prescriptions for medicines to have at home before the operation. Follow the instructions for taking them carefully."
  },
  {
    "src": "/assets/interiors/reception-emerald-wide.jpg",
    "alt": "Veritas reception",
    "title": "Blood thinners and allergies",
    "text": "If you take blood thinners, they may need to be paused in consultation with your GP or specialist. Never stop them on your own. Tell us in advance about any allergies."
  },
  {
    "src": "/assets/implantology/scene-implant-suite.jpg",
    "alt": "Implant placement",
    "title": "The operation",
    "text": "The implant is placed in your jawbone under local anaesthesia. Over the next 2 to 6 months the bone attaches to the implant (osseointegration), creating a solid foundation for your new tooth."
  },
  {
    "src": "/assets/interiors/lounge-arch-glass.jpg",
    "alt": "Recovering in the lounge",
    "title": "After the operation",
    "text": "Expect some swelling or discolouration of the gums, cheek and lips, which is usually temporary. Your doctor will usually prescribe pain relief. Contact us if you have heavy bleeding, pain, a rash or any other concern."
  }
]
const current = ref(0)
const hold = ref(false)
let timer = null
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => {
    if (hold.value || document.hidden) return
    current.value = (current.value + 1) % processSteps.length
  }, 3000)
})
onBeforeUnmount(() => clearInterval(timer))

// Overview: the thin layer behind the white card runs to the right edge of the screen.
// This sets how far that is, now and whenever the window is resized.
let overviewWatch = null
function setOverviewReach() {
  const card = document.querySelector('#overview .ai-push-copy')
  if (!card) return
  const gap = document.documentElement.clientWidth - card.getBoundingClientRect().right
  card.style.setProperty('--ov-ext', Math.max(0, gap) + 'px')
  const section = card.closest('#overview')
  if (section) {
    const box = section.getBoundingClientRect()
    const own = card.getBoundingClientRect()
    card.style.setProperty('--ov-top', Math.max(0, own.top - box.top) + 'px')
    card.style.setProperty('--ov-bottom', Math.max(0, box.bottom - own.bottom) + 'px')
  }
}
onMounted(() => {
  setOverviewReach()
  window.addEventListener('resize', setOverviewReach)
  // The section height changes when the text wraps differently or the fonts load
  const section = document.querySelector('#overview')
  if (section && 'ResizeObserver' in window) {
    overviewWatch = new ResizeObserver(setOverviewReach)
    overviewWatch.observe(section)
  }
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', setOverviewReach)
  overviewWatch?.disconnect()
})

definePageMeta({'bodyClass': 'ai-page'})

useSeoMeta({
  title: "Advanced Implantology (test copy) — VERITAS POLYCLINIC DUBAI",
  robots: "noindex, nofollow",
  description: "Guided implant surgery and full mouth rehabilitation, planned on 3D scans for precision, comfort and results that last."
})
</script>
