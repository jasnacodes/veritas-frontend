<template>
  <main id="top">
    <!-- 1. Full-Bleed Dynamic Hero Video -->
    <section class="hero-section" aria-label="Veritas Polyclinic Dubai Flagship">
      <div class="hero-media-wrap">
        <video
          id="hero-media-video"
          class="hero-media"
          data-lazy-video
          preload="none"
          muted
          loop
          playsinline
          poster="/assets/veritas-lounge-clients.webp"
          aria-label="Veritas Polyclinic Dubai clinic tour film"
        >
          <!-- Tall screens (phones) only ever show the middle 480px of the film, so they get that part alone (2 MB instead of 9 MB). -->
          <source src="/assets/clinic-tour-phone.mp4" type="video/mp4" media="(max-aspect-ratio: 2/3)" />
          <source src="/assets/clinic-tour.mp4" type="video/mp4" />
        </video>
        <div class="hero-scrim"></div>
      </div>

      <div class="hero-overlay-content">
        <p class="eyebrow">VERITAS POLYCLINIC DUBAI · DUTCH EXPERTISE</p>
        <h1 class="hero-title">Body · Mind · Smile</h1>
        <div style="display:flex; gap:24px; justify-content:center; align-items:center;">
          <NuxtLink to="/journey" class="sweeping-link light">Explore Patient Journey</NuxtLink>
          <NuxtLink to="/doctors" class="sweeping-link light">Book Appointment</NuxtLink>
        </div>
      </div>

      <button
        id="hero-motion-btn"
        class="video-control-pill"
        aria-label="Pause ambient hero motion"
        aria-pressed="false"
      >
        <span class="pause-bars" aria-hidden="true">
          <span></span><span></span>
        </span>
      </button>
    </section>

    <!-- 2. Quiet Editorial Pause & Split-Character Animated Copy -->
    <section class="editorial-pause" aria-label="Veritas Philosophy">
      <div class="editorial-pause-inner">
        <div class="atelier-emblem" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1">
            <ellipse cx="16" cy="16" rx="10" ry="13" opacity="0.6" />
            <circle cx="16" cy="16" r="4" fill="#F8F8F8" />
          </svg>
        </div>
        <p class="editorial-sentence split-animate" data-split-text>
          Dutch excellence in implant, aesthetic dentistry, and regenerative dermatology — where every visit makes your smile stronger.
        </p>
        <button class="sweeping-link dark" @click="navigateTo('/doctors')">Book Private Consultation</button>
      </div>
    </section>

    <!-- 3. 3-Column Core Clinical Categories (Aesthetic Dentistry / Advanced Implantology / Medical Aesthetics) -->
    <section class="split-feature-section" aria-label="Core Clinical Categories">
      <div class="grid-3-col">
        <article class="editorial-card portrait-tall" data-treatment-id="aesthetic-dentistry" @click="ui.openTreatment('aesthetic-dentistry')">
          <SitePhoto src="/assets/veritas-smile-closeup.jpg" alt="Aesthetic Dentistry — Ultra-Thin Porcelain Veneers and Smile Design" loading="lazy" />
          <div class="card-scrim"></div>
          <div class="card-overlay-bottom">
            <h2 class="card-label-title">Aesthetic Dentistry</h2>
            <span class="sweeping-link light">Explore</span>
          </div>
        </article>

        <article class="editorial-card portrait-tall" data-treatment-id="advanced-implantology" @click="ui.openTreatment('advanced-implantology')">
          <SitePhoto src="/assets/implant-model-consult.jpg" alt="Advanced Implantology — dentist explaining a dental implant model" loading="lazy" />
          <div class="card-scrim"></div>
          <div class="card-overlay-bottom">
            <h2 class="card-label-title">Advanced Implantology</h2>
            <span class="sweeping-link light">Explore</span>
          </div>
        </article>

        <article class="editorial-card portrait-tall" data-treatment-id="medical-aesthetics" @click="ui.openTreatment('medical-aesthetics')">
          <SitePhoto src="/assets/veritas-smile-portrait.jpg" alt="Medical Aesthetics — Cellular Dermatology and Facial Harmonization" loading="lazy" />
          <div class="card-scrim"></div>
          <div class="card-overlay-bottom">
            <h2 class="card-label-title">Medical Aesthetics</h2>
            <span class="sweeping-link light">Explore</span>
          </div>
        </article>
      </div>
    </section>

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

    <!-- 4. "Clinical Specialties & Treatments" Multi-Rhythm Grid -->
    <section id="signature-curations" class="curations-section" aria-label="Clinical Specialties">
      <h2 class="section-heading-serif">Clinical Specialties &amp; Treatments</h2>

      <!-- Row 1: 4-Column Portrait Grid -->
      <div class="grid-4-col">
        <article class="editorial-card portrait-standard" data-treatment-id="porcelain-veneers" @click="ui.openTreatment('porcelain-veneers')">
          <SitePhoto src="/assets/veritas-smile-closeup.jpg" alt="Ultra-Thin Porcelain Veneers Close-Up" loading="lazy" />
          <div class="card-scrim"></div>
          <div class="card-overlay-bottom">
            <span class="sweeping-link light">Porcelain Veneers</span>
          </div>
        </article>

        <article class="editorial-card portrait-standard" data-treatment-id="implantology" @click="ui.openTreatment('implantology')">
          <SitePhoto src="/assets/veritas-consultation.jpg" alt="Dutch Implantology and Oral Surgery Consultation" loading="lazy" />
          <div class="card-scrim"></div>
          <div class="card-overlay-bottom">
            <span class="sweeping-link light">Dutch Implantology</span>
          </div>
        </article>

        <article class="editorial-card portrait-standard" data-treatment-id="cellular-laser" @click="ui.openTreatment('cellular-laser')">
          <SitePhoto src="/assets/derma-atelier.jpg" alt="Cellular Laser Resurfacing Suite" loading="lazy" />
          <div class="card-scrim"></div>
          <div class="card-overlay-bottom">
            <span class="sweeping-link light">Cellular Laser Suite</span>
          </div>
        </article>

        <article class="editorial-card portrait-standard" data-treatment-id="facial-harmonization" @click="ui.openTreatment('facial-harmonization')">
          <SitePhoto src="/assets/veritas-smile-portrait.jpg" alt="Bespoke Facial Harmonization" loading="lazy" />
          <div class="card-scrim"></div>
          <div class="card-overlay-bottom">
            <span class="sweeping-link light">Facial Harmonization</span>
          </div>
        </article>
      </div>

      <!-- Row 2: 2-Column Wide Feature Grid -->
      <div class="grid-2-col grid-row-gap">
        <article class="editorial-card landscape-wide" data-treatment-id="digital-smile" @click="ui.openTreatment('digital-smile')">
          <SitePhoto src="/assets/smile-design.jpg" alt="3D Digital Smile Design and Panoramic X-Ray Studio" loading="lazy" />
          <div class="card-scrim"></div>
          <div class="card-overlay-bottom">
            <span class="sweeping-link light">3D Smile &amp; Panoramic X-Ray</span>
          </div>
        </article>

        <article class="editorial-card landscape-wide" data-treatment-id="private-lounges" @click="ui.openTreatment('private-lounges')">
          <SitePhoto src="/assets/veritas-lounge-clients.jpg" alt="Private Male and Female Waiting Lounges" loading="lazy" />
          <div class="card-scrim"></div>
          <div class="card-overlay-bottom">
            <span class="sweeping-link light">Male &amp; Female VIP Lounges</span>
          </div>
        </article>
      </div>

      <!-- Row 3: 3-Column Portrait Grid -->
      <div class="grid-3-col grid-row-gap">
        <article class="editorial-card portrait-standard" data-treatment-id="invisible-ortho" @click="ui.openTreatment('invisible-ortho')">
          <SitePhoto src="/assets/dental-couture.jpg" alt="Invisible Couture Orthodontics" loading="lazy" />
          <div class="card-scrim"></div>
          <div class="card-overlay-bottom">
            <span class="sweeping-link light">Invisible Orthodontics</span>
          </div>
        </article>

        <article class="editorial-card portrait-standard" data-treatment-id="biostimulators" @click="ui.openTreatment('biostimulators')">
          <SitePhoto src="/assets/interiors-suite.jpg" alt="Exosome and Biostimulator Suite" loading="lazy" />
          <div class="card-scrim"></div>
          <div class="card-overlay-bottom">
            <span class="sweeping-link light">Exosome &amp; Biostimulators</span>
          </div>
        </article>

        <article class="editorial-card portrait-standard" data-treatment-id="longevity-iv" @click="ui.openTreatment('longevity-iv')">
          <SitePhoto src="/assets/hero-clinic.jpg" alt="Sterilization and Vital Care Excellence" loading="lazy" />
          <div class="card-scrim"></div>
          <div class="card-overlay-bottom">
            <span class="sweeping-link light">Vital &amp; Longevity Care</span>
          </div>
        </article>
      </div>
    </section>

    <!-- 5. Mid-Page Full-Bleed Storytelling Hero Video (Doctor & Patient Suite Experience) -->
    <section id="interiors" class="hero-section mid-hero" aria-label="Polyclinic Clinical Suites">
      <div class="hero-media-wrap">
        <video
          id="mid-hero-video"
          class="hero-media"
          data-lazy-video
          preload="none"
          muted
          loop
          playsinline
          poster="/assets/veritas-consultation.webp"
          aria-label="Dentist consulting with patient in Veritas Polyclinic suite"
        >
          <source src="/assets/dentist-consultation.mp4" type="video/mp4" />
        </video>
        <div class="hero-scrim"></div>
      </div>

      <div class="hero-overlay-content">
        <p class="eyebrow">ARCHITECTURAL SANCTUARY · DENTAL ROOMS 1 &amp; 2 · ORAL SURGERY</p>
        <h2 class="hero-title">Designed Around Calm &amp; Precision</h2>
        <NuxtLink to="/interiors" class="sweeping-link light">Explore Our Interiors</NuxtLink>
      </div>

      <button
        id="mid-motion-btn"
        class="video-control-pill"
        aria-label="Pause ambient interior motion"
        aria-pressed="false"
      >
        <span class="pause-bars" aria-hidden="true">
          <span></span><span></span>
        </span>
      </button>
    </section>

    <!-- Medical Board & 10 Specialists Horizontal Carousel (Dior Beauty Style, Directly Below Video) -->
    <section id="specialists" class="dior-carousel-section" aria-label="Our Medical Board — 10 Specialists">
      <div class="dior-carousel-layout">
        <div class="dior-carousel-intro">
          <p class="eyebrow dark" style="margin-bottom:10px;">MEDICAL BOARD</p>
          <h2 class="dior-carousel-heading">Trusted care in every detail</h2>
          <p class="dior-carousel-copy">
            Ten Dutch and international specialists across Implantology, Aesthetic Dentistry, Oral Surgery, and Clinical Dermatology—each wearing the Veritas standard of precision and personalised care.
          </p>
          <NuxtLink to="/doctors" class="sweeping-link dark">View All 10 Specialists</NuxtLink>
        </div>

        <div class="dior-carousel-track-wrap">
          <div class="dior-carousel-track" id="doctors-carousel-track">
            <!-- 1 -->
            <article class="doctor-carousel-card" data-treatment-id="dr-rawa" @click="ui.openTreatment('dr-rawa')">
              <div class="doctor-uniform-badge"><img src="/assets/veritas-logo.png" alt="" /><span>ID · VP-01</span></div>
              <SitePhoto src="/assets/dr-rawa-taher.jpg" alt="Dr. Rawa Taher" loading="lazy" />
              <div class="card-scrim"></div>
              <div class="card-overlay-bottom">
                <h3 class="card-label-title" style="font-size:1.25rem;">Dr. Rawa Taher</h3>
                <p style="color:#E5DFD7; font-size:0.72rem; margin-bottom:8px;">Founder · Aesthetic &amp; Implant Care</p>
                <span class="sweeping-link light">Discover</span>
              </div>
            </article>
            <!-- 2 -->
            <article class="doctor-carousel-card" data-treatment-id="dr-hendrik" @click="ui.openTreatment('dr-hendrik')">
              <div class="doctor-uniform-badge"><img src="/assets/veritas-logo.png" alt="" /><span>ID · VP-02</span></div>
              <SitePhoto src="/assets/doctors/dr-hendrik.jpg" alt="Dr. Hendrik van der Berg, DDS" loading="lazy" />
              <div class="card-scrim"></div>
              <div class="card-overlay-bottom">
                <h3 class="card-label-title" style="font-size:1.25rem;">Dr. Hendrik van der Berg</h3>
                <p style="color:#E5DFD7; font-size:0.72rem; margin-bottom:8px;">Dutch Implantologist</p>
                <span class="sweeping-link light">Discover</span>
              </div>
            </article>
            <!-- 3 -->
            <article class="doctor-carousel-card" data-treatment-id="dr-camille" @click="ui.openTreatment('dr-camille')">
              <div class="doctor-uniform-badge"><img src="/assets/veritas-logo.png" alt="" /><span>ID · VP-03</span></div>
              <SitePhoto src="/assets/doctors/dr-camille.jpg" alt="Dr. Camille Laurent, DDS" loading="lazy" />
              <div class="card-scrim"></div>
              <div class="card-overlay-bottom">
                <h3 class="card-label-title" style="font-size:1.25rem;">Dr. Camille Laurent</h3>
                <p style="color:#E5DFD7; font-size:0.72rem; margin-bottom:8px;">Porcelain Veneers &amp; Smile Design</p>
                <span class="sweeping-link light">Discover</span>
              </div>
            </article>
            <!-- 4 -->
            <article class="doctor-carousel-card" data-treatment-id="dr-nadia" @click="ui.openTreatment('dr-nadia')">
              <div class="doctor-uniform-badge"><img src="/assets/veritas-logo.png" alt="" /><span>ID · VP-04</span></div>
              <SitePhoto src="/assets/doctors/dr-nadia.jpg" alt="Dr. Nadia Al-Mansoor, MD" loading="lazy" />
              <div class="card-scrim"></div>
              <div class="card-overlay-bottom">
                <h3 class="card-label-title" style="font-size:1.25rem;">Dr. Nadia Al-Mansoor</h3>
                <p style="color:#E5DFD7; font-size:0.72rem; margin-bottom:8px;">Consultant Dermatologist</p>
                <span class="sweeping-link light">Discover</span>
              </div>
            </article>
            <!-- 5 -->
            <article class="doctor-carousel-card" data-treatment-id="dr-pieter" @click="ui.openTreatment('dr-pieter')">
              <div class="doctor-uniform-badge"><img src="/assets/veritas-logo.png" alt="" /><span>ID · VP-05</span></div>
              <SitePhoto src="/assets/doctors/dr-pieter.jpg" alt="Dr. Pieter De Vries, DDS" loading="lazy" />
              <div class="card-scrim"></div>
              <div class="card-overlay-bottom">
                <h3 class="card-label-title" style="font-size:1.25rem;">Dr. Pieter De Vries</h3>
                <p style="color:#E5DFD7; font-size:0.72rem; margin-bottom:8px;">Orthodontics &amp; Endodontics</p>
                <span class="sweeping-link light">Discover</span>
              </div>
            </article>
            <!-- 6 -->
            <article class="doctor-carousel-card" data-treatment-id="dr-elena" @click="ui.openTreatment('dr-elena')">
              <div class="doctor-uniform-badge"><img src="/assets/veritas-logo.png" alt="" /><span>ID · VP-06</span></div>
              <SitePhoto src="/assets/doctors/dr-elena.jpg" alt="Dr. Elena Vance, MD" loading="lazy" />
              <div class="card-scrim"></div>
              <div class="card-overlay-bottom">
                <h3 class="card-label-title" style="font-size:1.25rem;">Dr. Elena Vance, MD</h3>
                <p style="color:#E5DFD7; font-size:0.72rem; margin-bottom:8px;">Dermatology &amp; Biostimulators</p>
                <span class="sweeping-link light">Discover</span>
              </div>
            </article>
            <!-- 7 -->
            <article class="doctor-carousel-card" data-treatment-id="dr-tariq" @click="ui.openTreatment('dr-tariq')">
              <div class="doctor-uniform-badge"><img src="/assets/veritas-logo.png" alt="" /><span>ID · VP-07</span></div>
              <SitePhoto src="/assets/doctors/dr-tariq.jpg" alt="Dr. Tariq Haddad, DDS" loading="lazy" />
              <div class="card-scrim"></div>
              <div class="card-overlay-bottom">
                <h3 class="card-label-title" style="font-size:1.25rem;">Dr. Tariq Haddad</h3>
                <p style="color:#E5DFD7; font-size:0.72rem; margin-bottom:8px;">Micro-Surgical Periodontist</p>
                <span class="sweeping-link light">Discover</span>
              </div>
            </article>
            <!-- 8 -->
            <article class="doctor-carousel-card" data-treatment-id="dr-lucas" @click="ui.openTreatment('dr-lucas')">
              <div class="doctor-uniform-badge"><img src="/assets/veritas-logo.png" alt="" /><span>ID · VP-08</span></div>
              <SitePhoto src="/assets/doctors/dr-lucas.jpg" alt="Dr. Lucas Vermeer, DDS" loading="lazy" />
              <div class="card-scrim"></div>
              <div class="card-overlay-bottom">
                <h3 class="card-label-title" style="font-size:1.25rem;">Dr. Lucas Vermeer</h3>
                <p style="color:#E5DFD7; font-size:0.72rem; margin-bottom:8px;">3D Smile Architecture</p>
                <span class="sweeping-link light">Discover</span>
              </div>
            </article>
            <!-- 9 -->
            <article class="doctor-carousel-card" data-treatment-id="dr-omar" @click="ui.openTreatment('dr-omar')">
              <div class="doctor-uniform-badge"><img src="/assets/veritas-logo.png" alt="" /><span>ID · VP-09</span></div>
              <SitePhoto src="/assets/doctors/dr-omar.jpg" alt="Dr. Omar Al-Farsi, MD" loading="lazy" />
              <div class="card-scrim"></div>
              <div class="card-overlay-bottom">
                <h3 class="card-label-title" style="font-size:1.25rem;">Dr. Omar Al-Farsi</h3>
                <p style="color:#E5DFD7; font-size:0.72rem; margin-bottom:8px;">VISIA &amp; Laser Dermatology</p>
                <span class="sweeping-link light">Discover</span>
              </div>
            </article>
            <!-- 10 -->
            <article class="doctor-carousel-card" data-treatment-id="dr-claire" @click="ui.openTreatment('dr-claire')">
              <div class="doctor-uniform-badge"><img src="/assets/veritas-logo.png" alt="" /><span>ID · VP-10</span></div>
              <SitePhoto src="/assets/doctors/dr-claire.jpg" alt="Dr. Claire Moreau, DDS" loading="lazy" />
              <div class="card-scrim"></div>
              <div class="card-overlay-bottom">
                <h3 class="card-label-title" style="font-size:1.25rem;">Dr. Claire Moreau</h3>
                <p style="color:#E5DFD7; font-size:0.72rem; margin-bottom:8px;">Restorative &amp; Family Dentistry</p>
                <span class="sweeping-link light">Discover</span>
              </div>
            </article>
          </div>

          <div class="dior-carousel-nav">
            <button id="doc-prev-btn" class="carousel-arrow-btn" aria-label="Previous specialists">&lsaquo;</button>
            <span id="doc-page-indicator">1 / 4</span>
            <button id="doc-next-btn" class="carousel-arrow-btn" aria-label="Next specialists">&rsaquo;</button>
          </div>
        </div>
      </div>
    </section>

    <!-- Mid-Page Dual Video Clip Showcase -->
    <section class="video-clip-band" aria-label="Veritas Polyclinic Motion Stories">
      <p class="eyebrow dark" style="text-align:center; margin-bottom:8px;">POLYCLINIC IN MOTION</p>
      <h2 class="section-heading-serif">Inside the 3D Suites &amp; Clinical Rituals</h2>
      <div class="grid-2-col">
        <div class="video-clip-card" data-mini-reel="dental">
          <div class="cinema-reel" id="mini-reel-1">
            <div class="reel-slide active"><SitePhoto src="/assets/veritas-consultation.jpg" alt="Dental consultation suite" loading="lazy" /></div>
            <div class="reel-slide"><SitePhoto src="/assets/smile-design.jpg" alt="3D Smile design and veneers" loading="lazy" /></div>
            <div class="reel-slide"><SitePhoto src="/assets/dr-rawa-taher.jpg" alt="Dr. Rawa Taher" loading="lazy" /></div>
          </div>
          <div class="card-scrim"></div>
          <div class="card-overlay-bottom">
            <h3 class="card-label-title">Dutch Implant &amp; Smile Suites</h3>
            <NuxtLink to="/journey" class="sweeping-link light">Experience the Journey</NuxtLink>
          </div>
        </div>

        <div class="video-clip-card" data-mini-reel="derma">
          <div class="cinema-reel" id="mini-reel-2">
            <div class="reel-slide active"><SitePhoto src="/assets/veritas-lounge-clients.jpg" alt="VIP waiting lounge with clients" loading="lazy" /></div>
            <div class="reel-slide"><SitePhoto src="/assets/derma-atelier.jpg" alt="Dermatology suite" loading="lazy" /></div>
            <div class="reel-slide"><SitePhoto src="/assets/veritas-smile-portrait.jpg" alt="Radiant skin portrait" loading="lazy" /></div>
          </div>
          <div class="card-scrim"></div>
          <div class="card-overlay-bottom">
            <h3 class="card-label-title">Dermatology &amp; VIP Lounges</h3>
            <NuxtLink to="/doctors" class="sweeping-link light">Meet Our Specialists</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. Warm Greige (#E5DFD7) Editorial Campaign & Patient Journey Band -->
    <section id="patient-journey" class="greige-campaign-band" aria-label="Patient Journey and Campaigns">
      <!-- 2-Column Split on Greige -->
      <div class="grid-2-col greige-split">
        <article class="editorial-card portrait-tall" data-treatment-id="smile-architecture" @click="ui.openTreatment('smile-architecture')">
          <SitePhoto src="/assets/smile-design.jpg" alt="Bespoke Smile Architecture" loading="lazy" />
          <div class="card-scrim"></div>
          <div class="card-overlay-center">
            <h3 class="campaign-split-title">Smile Architecture</h3>
            <span class="sweeping-link light">Discover</span>
          </div>
        </article>

        <article class="editorial-card portrait-tall" data-treatment-id="skin-longevity" @click="ui.openTreatment('skin-longevity')">
          <SitePhoto src="/assets/derma-atelier.jpg" alt="Regenerative Skin Rituals" loading="lazy" />
          <div class="card-scrim"></div>
          <div class="card-overlay-center">
            <h3 class="campaign-split-title">Skin Longevity</h3>
            <span class="sweeping-link light">Discover</span>
          </div>
        </article>
      </div>

      <!-- Centered Framed Campaign Feature -->
      <div class="framed-campaign-block">
        <p class="eyebrow dark">THE PATIENT JOURNEY</p>
        <h2 class="section-heading-serif campaign-heading">From Private Arrival to Timeless Radiance</h2>

        <div class="cinema-frame-wrapper">
          <div class="cinema-frame">
            <video
              id="journey-cinema-video"
              data-lazy-video
              preload="none"
              muted
              loop
              playsinline
              poster="/assets/patient-journey.webp"
              aria-label="Patient journey film at Veritas Polyclinic Dubai"
            >
              <source src="/assets/patient-journey.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        <blockquote class="campaign-quote">
          “True aesthetic mastery never announces itself—it reveals itself in effortless harmony, stillness, and light.”
        </blockquote>

        <!-- Interactive 5-Stage Patient Journey Stepper -->
        <JourneyStepper />
      </div>
    </section>
  </main>
</template>

<script setup>
definePageMeta({'bodyClass': 'animate-enabled', 'headerVariant': 'home', 'footer': 'gateway'})

useSeoMeta({
  title: "VERITAS POLYCLINIC DUBAI — Dutch Expertise in Implant, Aesthetic Dentistry & Dermatology",
  description: "Veritas Polyclinic Dubai: Dutch expertise in dental implants, aesthetic dentistry and medical aesthetics, in a calm private clinic."
})

// Fetch the first picture (shown until the hero film starts) before the other files.
useHead({ link: [{ rel: 'preload', as: 'image', type: 'image/webp', href: '/assets/veritas-lounge-clients.webp', fetchpriority: 'high' }] })

const ui = useUi()

// Home page motion: split text, mini reels, doctor carousel, video pause buttons
useHomeEffects()
</script>
