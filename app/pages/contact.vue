<template>
  <main id="top" class="contact-page-wrap">
    <!-- 1. Rounded hero card with the breadcrumb tab cut into the corner -->
    <section class="contact-hero-card" aria-label="Veritas Polyclinic Contacts">
      <img src="/assets/contact-hero.jpg" alt="Curved reeded glass and travertine stone in the Veritas Polyclinic interior" class="contact-hero-bg" />
      <div class="contact-hero-content">
        <svg width="24" height="14" viewBox="0 0 28 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <path d="M2 13L8 4L14 11L20 3L26 13" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <h1 class="contact-hero-title">Contacts</h1>
      </div>

      <span class="contact-hero-vertical" aria-hidden="true">Contacts</span>

      <nav class="contact-breadcrumb-tab" aria-label="Breadcrumb">
        <NuxtLink to="/">Home</NuxtLink> &nbsp;/&nbsp; <span>Contacts</span>
      </nav>
    </section>

    <!-- 2. Contact details and the "Get in Touch" form card -->
    <section class="contact-main-grid" aria-label="Contact Information and Inquiry Form">
      <div>
        <p class="contact-eyebrow">/ get in touch /</p>
        <h2 class="contact-heading">We are always ready to help you and answer your questions</h2>
        <p class="contact-lead">
          Our Dutch and international patient coordinators in Dubai are dedicated to providing discreet, personalised assistance across implantology, aesthetic dentistry, and clinical dermatology.
        </p>

        <div class="contact-info-grid">
          <div class="contact-info-block">
            <h3>Call Center</h3>
            <p>+971 4 555 0190<br />+971 50 555 0190</p>
          </div>

          <div class="contact-info-block">
            <h3>Our Location</h3>
            <p>Dubai, United Arab Emirates<br />Al Wasl Road &amp; Jumeirah Corridor</p>
          </div>

          <div class="contact-info-block">
            <h3>Email</h3>
            <a href="mailto:concierge@veritaspolyclinic.ae">concierge@veritaspolyclinic.ae</a>
          </div>

          <div class="contact-info-block">
            <h3>Social network</h3>
            <div class="contact-mini-socials">
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /></svg>
              </a>
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3V3z" /></svg>
              </a>
              <a href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="X">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4l16 16M20 4L4 20" stroke-linecap="round" /></svg>
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v6M8 7.5v.5M12 17v-6M12 13a3 3 0 0 1 6 0v4" stroke-linecap="round" /></svg>
              </a>
              <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2.5" y="5" width="19" height="14" rx="4" /><polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" /></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="contact-form-card">
        <h2>Get in Touch</h2>
        <p class="contact-card-sub">
          Share your dental or dermatology goals and our patient concierge will respond with tailored guidance.
        </p>

        <form novalidate @submit.prevent="send">
          <div class="dior-field-single">
            <UnderlineField id="contact-name" v-model="form.name" label="Full name" placeholder="Full name" autocomplete="name" hide-label />
          </div>
          <div class="dior-field-single">
            <UnderlineField id="contact-email" v-model="form.email" label="Email" placeholder="Email" type="email" autocomplete="email" hide-label />
          </div>
          <div class="dior-field-single">
            <UnderlineField id="contact-subject" v-model="form.subject" label="Subject" placeholder="Subject" hide-label />
          </div>
          <div class="dior-field-single">
            <UnderlineField id="contact-message" v-model="form.message" label="Message" placeholder="Message" textarea hide-label />
          </div>

          <button type="submit" class="contact-send-btn">
            <span aria-hidden="true">&rsaquo;</span>
            <span>Send a message</span>
          </button>
          <p class="form-feedback" aria-live="polite">{{ feedback }}</p>
        </form>
      </div>
    </section>

    <!-- 3. Grayscale map with the floating clinic card -->
    <section class="contact-map-section" aria-label="Veritas Polyclinic Dubai Map">
      <div class="contact-map-overlay-card">
        <h4>Veritas Polyclinic Dubai</h4>
        <p>Al Wasl Road &amp; Jumeirah Medical Corridor, Dubai, United Arab Emirates</p>
        <p style="color:#4E6864; font-weight:500;">4.9 &#9733;&#9733;&#9733;&#9733;&#9733; &nbsp; (320+ patient reviews)</p>
        <div style="display:flex; gap:14px; margin-top:8px;">
          <a href="https://www.google.com/maps/dir/?api=1&amp;destination=25.1499167,55.1997222" target="_blank" rel="noopener noreferrer" class="sweeping-link dark" style="font-size:0.75rem;">Directions</a>
          <NuxtLink to="/doctors" class="sweeping-link dark" style="font-size:0.75rem;">Book Valet Visit</NuxtLink>
        </div>
      </div>

      <iframe
        class="contact-map-frame"
        title="Veritas Polyclinic Dubai Location Map"
        loading="lazy"
        referrerpolicy="strict-origin-when-cross-origin"
        src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3611.579108039743!2d55.1997222!3d25.1499167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjXCsDA4JzU5LjciTiA1NcKwMTEnNTkuMCJF!5e0!3m2!1sen!2sae!4v1797590755410!5m2!1sen!2sae"
      ></iframe>
    </section>
  </main>
</template>

<script setup>
// The gateway footer has the three info boxes, the social links and the footer bar.
definePageMeta({ footer: 'gateway' })

useSeoMeta({
  title: 'Contacts — VERITAS POLYCLINIC DUBAI',
  description: 'Call, email or send a message to Veritas Polyclinic Dubai. Our patient coordinators will help with implantology, aesthetic dentistry and dermatology.'
})

const form = reactive({ name: '', email: '', subject: '', message: '' })
const feedback = ref('')

// Sample behaviour: the message is not sent anywhere yet. It is wired up when the backend has a contact route.
function send() {
  feedback.value = 'Thank you. Your inquiry has been received by our Veritas Polyclinic Dubai concierge.'
  Object.assign(form, { name: '', email: '', subject: '', message: '' })
}
</script>
