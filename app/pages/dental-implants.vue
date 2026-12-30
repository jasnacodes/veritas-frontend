<template>
  <main id="top" class="di-page">
    <PageHero
      :crumbs="[{ label: 'HOME', to: '/' }, { label: 'TREATMENTS' }, { label: 'ADVANCED IMPLANTOLOGY', to: '/advanced-implantology' }]"
      eyebrow="DENTAL IMPLANTS"
      title="Dental Implants"
      subtitle="A fixed, natural looking replacement for missing teeth, planned on a 3D scan and placed by an experienced implant dentist."
      label="Dental Implants"
      :facts="['Replaces one, several or all teeth', 'Planned on a 3D scan', 'Local anaesthesia, sedation available']"
    />

    <section id="overview" class="ai-push ai-section ai-push-16x10">
      <div class="ai-push-media"><img src="/assets/implantology/dental-implants-overview.jpg" alt="Woman with a bright, natural smile" style="object-position:50% 30%;" /></div>
      <div class="ai-push-copy">
        <p class="eyebrow dark">Overview</p>
        <h2 class="ai-h2">What is a dental implant?</h2>
        <p class="ai-body">A dental implant is a small titanium post placed in the jawbone to replace the root of a missing tooth. Once it has bonded with the bone, it supports a crown, bridge or denture that looks and works like a natural tooth.</p>
        <a href="#process" class="sweeping-link dark">See the procedure</a>
      </div>
    </section>

    <section id="suitability" class="ai-section ai-suit">
      <div class="ai-section-head">
        <p class="eyebrow dark">Suitability</p>
        <h2 class="section-heading-serif">Is this treatment right for you?</h2>
        <p class="ai-intro">Your dentist will confirm suitability at consultation. This is general information, not a diagnosis.</p>
      </div>
      <div class="ai-suit-grid">
        <div class="ai-suit-lists">
          <h3 class="ai-h3 di-sub">It may suit</h3>
          <ul class="ai-list">
            <li>Adults with one or more missing teeth</li>
            <li>Adults with loose or uncomfortable dentures</li>
            <li>Patients with healthy gums, or gum disease under control</li>
          </ul>
          <h3 class="ai-h3 di-sub">Tell your dentist about</h3>
          <ul class="ai-list">
            <li>Smoking</li>
            <li>Diabetes or other medical conditions</li>
            <li>Medicines that affect bone or healing</li>
            <li>Limited bone in the jaw</li>
          </ul>
        </div>
        <div class="ai-suit-media"><img src="/assets/interiors/implant-model-consult.jpg" alt="Dentist explaining a dental implant model and X-ray to a patient" /></div>
      </div>
    </section>

    <section id="process" class="ai-section">
      <div class="hero-section ai-banner">
        <div class="hero-media-wrap">
          <img class="hero-media" src="/assets/interiors/implant-procedure-hero.jpg" alt="Dentist performing implant treatment on a patient with the X-ray on screen" style="object-position:center 35%;" />
          <div class="hero-scrim"></div>
        </div>
        <div class="hero-overlay-content">
          <p class="eyebrow">The procedure</p>
          <h2 class="hero-title ai-banner-title">How it is done, step by step</h2>
        </div>
      </div>
      <div class="ai-wrap">
        <ol class="ai-steps di-steps-5 di-steps-2-3 di-steps-over">
          <li><div class="editorial-card step-media"><img src="/assets/veritas-consultation.jpg" alt="Specialist explaining a 3D scan" loading="lazy" />
            <div class="card-scrim"></div>
            <div class="step-over-text">
              <h3 class="hero-title ai-banner-title">Consultation and 3D scan</h3><p>Examination, medical history and a 3D scan of your jaw.</p></div>
            </div></li>
          <li><div class="editorial-card step-media"><img src="/assets/interiors/private-office-consult.jpg" alt="Treatment plan in a private office" loading="lazy" /><div class="card-scrim"></div><div class="step-over-text"><h3 class="hero-title ai-banner-title">Treatment plan</h3><p>A written plan with options, timings and costs before anything begins.</p></div></div></li>
          <li><div class="editorial-card step-media"><img src="/assets/implantology/scene-implant-suite.jpg" alt="Implant placement in the implant suite" loading="lazy" /><div class="card-scrim"></div><div class="step-over-text"><h3 class="hero-title ai-banner-title">Implant placement</h3><p>The implant is placed under local anaesthesia.</p></div></div></li>
          <li><div class="editorial-card step-media"><img src="/assets/interiors/lounge-arch-glass.jpg" alt="Resting in the Veritas lounge" loading="lazy" /><div class="card-scrim"></div><div class="step-over-text"><h3 class="hero-title ai-banner-title">Healing</h3><p>The bone bonds with the implant over several weeks to months.</p></div></div></li>
          <li><div class="editorial-card step-media"><img src="/assets/veritas-smile-portrait.jpg" alt="Natural smile with the final crown" loading="lazy" /><div class="card-scrim"></div><div class="step-over-text"><h3 class="hero-title ai-banner-title">Final crown</h3><p>Your custom crown, bridge or denture is fitted and your bite is checked</p></div></div></li>
        </ol>
      </div>
    </section>

    <section id="prepare" class="ai-section ai-suit">
      <div class="ai-section-head">
        <p class="eyebrow dark">Before your procedure</p>
        <h2 class="section-heading-serif">How to prepare</h2>
        <p class="ai-intro">A little preparation helps your procedure and recovery go smoothly. Your dentist will give you personal instructions.</p>
      </div>
      <div class="ai-suit-grid">
        <div class="ai-suit-lists">
          <ul class="ai-list">
            <li><strong class="di-li-t">Share your medical history.</strong> Tell us about any medicines, allergies and conditions such as diabetes or heart problems.</li>
            <li><strong class="di-li-t">Finish other dental care.</strong> Any gum treatment or extractions your dentist recommends are done first.</li>
            <li><strong class="di-li-t">Stop smoking.</strong> Stopping before and after treatment supports healing. Ask us how long. [confirm]</li>
            <li><strong class="di-li-t">On the day.</strong> Eat a light meal unless told otherwise, and arrange a lift home if you have sedation.</li>
          </ul>
        </div>
        <div class="ai-suit-media"><img src="/assets/interiors/dental-suite-dialogue.jpg" alt="Specialist explaining how to prepare for implant treatment" /></div>
      </div>
    </section>

    <section id="precautions" class="ai-section ai-suit">
      <div class="ai-section-head">
        <p class="eyebrow dark">Precautions</p>
        <h2 class="section-heading-serif">Things to know</h2>
        <p class="ai-intro">Implant treatment is a surgical procedure. Your dentist will explain the risks that apply to you before you decide.</p>
      </div>
      <div class="ai-suit-grid">
        <div class="ai-suit-media"><img src="/assets/interiors/dermatology-suite.jpg" alt="Doctor explaining the risks of implant treatment to a patient" /></div>
        <div class="ai-suit-lists">
          <ul class="ai-list">
            <li>Swelling, bruising and discomfort for a few days</li>
            <li>Infection around the implant</li>
            <li>In a small number of cases, the implant does not bond with the bone</li>
            <li>Nerve or sinus involvement, which is assessed on the 3D scan beforehand</li>
          </ul>
          <h3 class="ai-h3 di-sub">Call the clinic if you have</h3>
          <ul class="ai-list">
            <li>Bleeding that does not stop with gentle pressure</li>
            <li>Swelling that gets worse after the third day</li>
            <li>A fever or severe pain</li>
          </ul>
          <p class="ai-body" style="margin-top:18px;">[+971 4 XXX XXXX]</p>
        </div>
      </div>
    </section>

    <section id="aftercare" class="ai-section">
      <div class="ai-section-head">
        <p class="eyebrow dark">Aftercare</p>
        <h2 class="section-heading-serif">Looking after your implant</h2>
        <p class="ai-intro">Good care in the first days and weeks helps healing. Your dentist will give you personal instructions after treatment.</p>
      </div>
      <div class="ai-wrap di-care">
        <div><div class="editorial-card step-media"><img src="/assets/veritas-lounge-clients.jpg" alt="Resting in the lounge after treatment" loading="lazy" /></div><h3 class="ai-h3">First 24 hours</h3><ul class="ai-list">
          <li>Bite gently on gauze to control bleeding</li>
          <li>Use a cold compress on the cheek</li>
          <li>Avoid hot drinks, rinsing and smoking</li>
          <li>Choose soft, cool foods</li>
        </ul></div>
        <div><div class="editorial-card step-media"><img src="/assets/interiors/dental-room-1-curved-glass.jpg" alt="Review visit in Dental Room 1" loading="lazy" /></div><h3 class="ai-h3">The first weeks</h3><ul class="ai-list">
          <li>Rinse gently with warm salt water from day two [confirm]</li>
          <li>Brush carefully around the area</li>
          <li>Take any medicines as prescribed</li>
          <li>Attend your review visit</li>
        </ul></div>
        <div><div class="editorial-card step-media"><img src="/assets/veritas-smile-closeup.jpg" alt="Healthy, natural smile" loading="lazy" /></div><h3 class="ai-h3">For the long term</h3><ul class="ai-list">
          <li>Brush twice a day and clean between your teeth</li>
          <li>Keep regular checkups and hygiene visits</li>
          <li>Wear a night guard if you grind your teeth</li>
          <li>Avoid chewing very hard objects</li>
        </ul></div>
      </div>
    </section>

    <!-- Doctor: full-bleed 50/50 push, portrait on the right -->
    <DoctorHighlight doctor="dr-rawa" eyebrow="Advanced Implantology"
      image="/assets/dr-rawa-taher.jpg"
      alt="Dr. Rawa Taher"
      heading="Your implantologist"
      body="Plans every implant on 3D scans and guides you from first consultation to final crown."
      name="Dr. Rawa Taher"
      credentials="Implantologist · Founder"
    />

    <section id="faqs" class="ai-section ai-faq-wrap">
      <div class="ai-wrap ai-narrow">
        <p class="eyebrow dark ai-center">Questions</p>
        <h2 class="section-heading-serif">Dental implants FAQ</h2>
        <div class="ai-faq">
          <details><summary>Does it hurt?</summary><p>The procedure is done under local anaesthesia, so you should feel pressure rather than pain. Mild soreness for a few days afterwards is normal and is usually managed with simple pain relief.</p></details>
          <details><summary>How long does the whole treatment take?</summary><p>It depends on your case. Healing usually takes several weeks to a few months before the final tooth is fitted. Your plan will give you a timeline.</p></details>
          <details><summary>How long do implants last?</summary><p>With good home care and regular checkups, implants can last for many years. Your dentist will explain the factors that affect this for you.</p></details>
          <details><summary>Am I suitable for implants?</summary><p>Most adults with good general health can be considered. A consultation and 3D scan show whether you have enough bone and whether any extra steps are needed.</p></details>
          <details><summary>How much do dental implants cost?</summary><p>The cost depends on how many implants you need and any extra treatment. You will receive a written quote after your consultation.</p></details>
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
definePageMeta({'bodyClass': 'ai-page'})

useSeoMeta({
  title: "Dental Implants — VERITAS POLYCLINIC DUBAI",
  description: "A fixed, natural looking replacement for missing teeth, planned on a 3D scan and placed by an experienced implant dentist."
})

// Header link to the Arabic version, once it is marked "Arabic ready" in the admin
const path = useRoute().path
const { register } = useLanguageSwitch()
onMounted(async () => {
  try {
    const page = await $fetch('/api/v1/treatment-pages/dental-implants')
    if (page.hasArabic) register(path, '/ar/dental-implants', 'ar')
  } catch {
    // Server not reachable: no language link.
  }
})
</script>
