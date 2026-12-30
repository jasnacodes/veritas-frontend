<template>
  <main id="top" class="di-page">
    <PageHero
      :crumbs="[{ label: 'HOME', to: '/' }, { label: 'TREATMENTS' }, { label: 'MEDICAL AESTHETICS', to: '/medical-aesthetics' }]"
      eyebrow="BOTOX"
      title="Botox"
      subtitle="A precise, doctor led treatment to soften expression lines on the forehead, frown area and around the eyes, for a refreshed, natural look."
      label="Botox"
      :facts="['Quick appointment', 'No downtime for most people', 'Doctor led, natural results']"
    />

    <section id="overview" class="ai-push ai-section ai-push-16x10">
      <div class="ai-push-media"><img src="/assets/veritas-smile-portrait.jpg" alt="Natural, refreshed look after treatment" style="object-position:50% 30%;" /></div>
      <div class="ai-push-copy">
        <p class="eyebrow dark">Overview</p>
        <h2 class="ai-h2">What is Botox?</h2>
        <p class="ai-body">Botox is a purified protein injected in very small amounts into selected facial muscles. It relaxes the muscle activity that creates expression lines, so the skin above looks smoother.</p>
        <a href="#process" class="sweeping-link dark">See the procedure</a>
      </div>
    </section>

    <section id="suitability" class="ai-section ai-suit">
      <div class="ai-section-head">
        <p class="eyebrow dark">Suitability</p>
        <h2 class="section-heading-serif">Is this treatment right for you?</h2>
        <p class="ai-intro">Your doctor will confirm suitability at consultation. This is general information, not a diagnosis.</p>
      </div>
      <div class="ai-suit-grid">
        <div class="ai-suit-lists">
          <h3 class="ai-h3 di-sub">It may suit</h3>
          <ul class="ai-list">
            <li>Adults with forehead lines, frown lines or crow’s feet</li>
            <li>Patients who want to soften lines while keeping natural expression</li>
            <li>Patients in good general health</li>
          </ul>
          <h3 class="ai-h3 di-sub">Tell your doctor about</h3>
          <ul class="ai-list">
            <li>Pregnancy or breastfeeding</li>
            <li>Neuromuscular conditions</li>
            <li>Previous injectable treatments</li>
            <li>Medicines, including blood thinners</li>
          </ul>
        </div>
        <div class="ai-suit-media"><img src="/assets/interiors/skin-analysis-consult.jpg" alt="Doctor talking a patient through a skin assessment" style="object-position:58% center;" /></div>
      </div>
    </section>

    <section id="process" class="ai-section">
      <div class="hero-section ai-banner">
        <div class="hero-media-wrap"><img class="hero-media" src="/assets/interiors-suite.jpg" alt="Bright private treatment suite at Veritas" style="object-position:center 60%;" /><div class="hero-scrim"></div></div>
        <div class="hero-overlay-content">
          <p class="eyebrow">The procedure</p>
          <h2 class="hero-title ai-banner-title">How it is done, step by step</h2>
        </div>
      </div>
      <div class="ai-wrap">
        <ol class="ai-steps di-steps-5 di-steps-2-3 di-steps-over">
          <li><div class="editorial-card step-media"><img src="/assets/interiors/reception-emerald-wide.jpg" alt="Arrival at Veritas reception" loading="lazy" /><div class="card-scrim"></div><div class="step-over-text"><h3 class="hero-title ai-banner-title">Consultation</h3><p>Your goals, a facial assessment and your medical history.</p></div></div></li>
          <li><div class="editorial-card step-media"><img src="/assets/hero-clinic.jpg" alt="Calm consultation space" loading="lazy" /><div class="card-scrim"></div><div class="step-over-text"><h3 class="hero-title ai-banner-title">Treatment plan</h3><p>The areas and number of units, with costs in writing.</p></div></div></li>
          <li><div class="editorial-card step-media"><img src="/assets/interiors/lounge-arch-glass.jpg" alt="Preparing in the lounge" loading="lazy" /><div class="card-scrim"></div><div class="step-over-text"><h3 class="hero-title ai-banner-title">Preparation</h3><p>Skin is cleansed and the injection points are marked.</p></div></div></li>
          <li><div class="editorial-card step-media"><img src="/assets/interiors/vital-room.jpg" alt="Treatment with the doctor" loading="lazy" style="object-position:78% center" /><div class="card-scrim"></div><div class="step-over-text"><h3 class="hero-title ai-banner-title">Treatment</h3><p>Small injections with a fine needle.</p></div></div></li>
          <li><div class="editorial-card step-media"><img src="/assets/veritas-smile-closeup.jpg" alt="Refreshed, natural result" loading="lazy" /><div class="card-scrim"></div><div class="step-over-text"><h3 class="hero-title ai-banner-title">Review</h3></div></div></li>
        </ol>
      </div>
    </section>

    <section id="prepare" class="ai-section ai-suit">
      <div class="ai-section-head">
        <p class="eyebrow dark">Before your treatment</p>
        <h2 class="section-heading-serif">How to prepare</h2>
        <p class="ai-intro">A little preparation helps your treatment go smoothly. Your doctor will give you personal instructions.</p>
      </div>
      <div class="ai-suit-grid">
        <div class="ai-suit-lists">
          <ul class="ai-list">
    <li><strong class="di-li-t">Share your history.</strong> Tell us about any medicines, allergies and past treatments.</li>
    <li><strong class="di-li-t">Avoid blood thinners if advised.</strong> Some supplements and painkillers can increase bruising; ask your doctor first.</li>
    <li><strong class="di-li-t">Plan around events.</strong> Results take several days to appear, so book well before an event.</li>
    <li><strong class="di-li-t">On the day.</strong> Arrive with clean skin and no makeup if possible.</li>
  </ul>
        </div>
        <div class="ai-suit-media"><img src="/assets/interiors/private-office-consult.jpg" alt="Doctor reviewing your medical history and medicines before treatment" /></div>
      </div>
    </section>

    <section id="precautions" class="ai-section ai-suit">
      <div class="ai-section-head">
        <p class="eyebrow dark">Precautions</p>
        <h2 class="section-heading-serif">Things to know</h2>
        <p class="ai-intro">Botox is a medical treatment and must be given by a qualified doctor. Your doctor will explain what applies to you.</p>
      </div>
      <div class="ai-suit-grid">
        <div class="ai-suit-media"><img src="/assets/interiors/dermatology-suite.jpg" alt="Doctor explaining the precautions to a patient" /></div>
        <div class="ai-suit-lists">
          <ul class="ai-list">
            <li>Mild redness or bruising at injection points</li>
            <li>Temporary headache</li>
            <li>Uneven or heavier feeling in treated areas</li>
            <li>Rarely, a drooping eyelid or brow</li>
          </ul>
          <h3 class="ai-h3 di-sub">Call the clinic if you have</h3>
          <ul class="ai-list">
            <li>Drooping of the eyelid or brow</li>
            <li>Difficulty swallowing, speaking or breathing</li>
            <li>Swelling or pain that worsens</li>
          </ul>
          <p class="ai-body" style="margin-top:18px;">[+971 4 XXX XXXX]</p>
        </div>
      </div>
    </section>

    <section id="aftercare" class="ai-section">
      <div class="ai-section-head">
        <p class="eyebrow dark">Aftercare</p>
        <h2 class="section-heading-serif">Looking after your skin</h2>
        <p class="ai-intro">Good care in the first hours and days helps your result settle. Your doctor will give you personal instructions after treatment.</p>
      </div>
      <div class="ai-wrap di-care">
        <div><div class="editorial-card step-media"><img src="/assets/veritas-lounge-clients.jpg" alt="Resting after treatment" loading="lazy" /></div><h3 class="ai-h3">First 4 hours</h3><ul class="ai-list">
          <li>Stay upright</li>
          <li>Do not rub or massage the area</li>
          <li>Avoid makeup on injection points</li>
          <li>Gently use the treated muscles</li>
        </ul></div>
        <div><div class="editorial-card step-media"><img src="/assets/interiors/reception-body-mind-smile.jpg" alt="Veritas reception" loading="lazy" /></div><h3 class="ai-h3">First 24 hours</h3><ul class="ai-list">
          <li>Avoid exercise and heat, such as saunas</li>
          <li>Avoid alcohol</li>
          <li>Sleep on your back if possible</li>
          <li>Avoid facials and face massage</li>
        </ul></div>
        <div><div class="editorial-card step-media"><img src="/assets/interiors/lounge-dutch-excellence.jpg" alt="Veritas lounge" loading="lazy" /></div><h3 class="ai-h3">Over the following weeks</h3><ul class="ai-list">
          <li>Results develop over several days</li>
          <li>Attend your review</li>
          <li>Use daily sunscreen</li>
          <li>Plan repeat treatments as advised</li>
        </ul></div>
      </div>
    </section>

    <DoctorHighlight doctor="dr-nadia" eyebrow="Medical Aesthetics"
      image="/assets/doctors/dr-nadia.jpg"
      alt="Dr. Nadia Al-Mansoor"
      heading="Your aesthetic doctor"
      body="Focuses on natural, balanced results and plans every treatment around your skin and your goals."
      name="Dr. Nadia Al-Mansoor"
      credentials="Dermatology & Aesthetics · MD"
    />

    <section id="faqs" class="ai-section ai-faq-wrap">
      <div class="ai-wrap ai-narrow">
        <p class="eyebrow dark ai-center">Questions</p>
        <h2 class="section-heading-serif">Botox FAQ</h2>
        <div class="ai-faq">
          <details><summary>Will I look frozen?</summary><p>Your doctor plans the dose to soften lines while keeping natural movement.</p></details>
          <details><summary>Does it hurt?</summary><p>Most people feel only a brief pinch. A cold pack or numbing cream can be used.</p></details>
          <details><summary>When will I see results?</summary><p>Results usually start after a few days and are fully visible in about two weeks.</p></details>
          <details><summary>How long does it last?</summary><p>Results usually last a few months. Your doctor will advise when to repeat.</p></details>
          <details><summary>How much does it cost?</summary><p>It depends on the areas treated. You will receive a written quote after your consultation.</p></details>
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
              <option>Botox</option>
              <option>Dermal Fillers</option>
              <option>Skin Boosters</option>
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
  title: "Botox — VERITAS POLYCLINIC DUBAI",
  description: "A precise, doctor led treatment to soften expression lines on the forehead, frown area and around the eyes, for a refreshed, natural look."
})
</script>
