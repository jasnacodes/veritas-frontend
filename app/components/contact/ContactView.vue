<!-- Contact page, in English at /contact and Arabic at /ar/contact (the address decides). -->
<template>
  <main id="top" class="contact-page-wrap" :class="{ 'di-ar': lang === 'ar' }" :dir="lang === 'ar' ? 'rtl' : undefined" :lang="lang">
    <!-- 1. Rounded hero card with the breadcrumb tab cut into the corner -->
    <section class="contact-hero-card" :aria-label="tx.heroLabel">
      <img src="/assets/contact-hero.jpg" :alt="tx.heroAlt" class="contact-hero-bg" />
      <div class="contact-hero-content">
        <svg width="24" height="14" viewBox="0 0 28 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <path d="M2 13L8 4L14 11L20 3L26 13" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <h1 class="contact-hero-title">{{ tx.title }}</h1>
      </div>

      <span class="contact-hero-vertical" aria-hidden="true">{{ tx.title }}</span>

      <nav class="contact-breadcrumb-tab" :aria-label="tx.breadcrumb">
        <NuxtLink :to="lang === 'ar' ? '/ar' : '/'">{{ tx.home }}</NuxtLink> &nbsp;/&nbsp; <span>{{ tx.title }}</span>
      </nav>
    </section>

    <!-- 2. Contact details and the "Get in Touch" form card -->
    <section class="contact-main-grid" :aria-label="tx.infoLabel">
      <div>
        <p class="contact-eyebrow">{{ tx.eyebrow }}</p>
        <h2 class="contact-heading">{{ tx.heading }}</h2>
        <p class="contact-lead">
          {{ tx.lead }}
        </p>

        <div class="contact-info-grid">
          <div class="contact-info-block">
            <h3>{{ tx.callCenter }}</h3>
            <p><bdi dir="ltr">+971 4 555 0190</bdi><br /><bdi dir="ltr">+971 50 555 0190</bdi></p>
          </div>

          <div class="contact-info-block">
            <h3>{{ tx.location }}</h3>
            <p>{{ tx.city }}<br />{{ tx.street }}</p>
          </div>

          <div class="contact-info-block">
            <h3>{{ tx.email }}</h3>
            <a href="mailto:concierge@veritaspolyclinic.ae">concierge@veritaspolyclinic.ae</a>
          </div>

          <div class="contact-info-block">
            <h3>{{ tx.social }}</h3>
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
        <h2>{{ tx.formHeading }}</h2>
        <p class="contact-card-sub">
          {{ tx.formIntro }}
        </p>

        <form novalidate @submit.prevent="send">
          <div class="dior-field-single">
            <UnderlineField id="contact-name" v-model="form.name" :label="tx.name" :placeholder="tx.name" autocomplete="name" hide-label />
          </div>
          <div class="dior-field-single">
            <UnderlineField id="contact-email" v-model="form.email" :label="tx.email" :placeholder="tx.email" type="email" autocomplete="email" hide-label />
          </div>
          <div class="dior-field-single">
            <UnderlineField id="contact-subject" v-model="form.subject" :label="tx.subject" :placeholder="tx.subject" hide-label />
          </div>
          <div class="dior-field-single">
            <UnderlineField id="contact-message" v-model="form.message" :label="tx.message" :placeholder="tx.message" textarea hide-label />
          </div>

          <button type="submit" class="contact-send-btn" :disabled="sending">
            <span aria-hidden="true">{{ tx.arrow }}</span>
            <span>{{ tx.send }}</span>
          </button>
          <p class="form-feedback" :class="{ 'is-success': ok }" aria-live="polite">{{ feedback }}</p>
        </form>
      </div>
    </section>

    <!-- 3. Grayscale map with the floating clinic card -->
    <section class="contact-map-section" :aria-label="tx.mapLabel">
      <div class="contact-map-overlay-card">
        <h4>{{ tx.clinic }}</h4>
        <p>{{ tx.mapAddress }}</p>
        <p style="color:#4E6864; font-weight:500;"><bdi dir="ltr">4.9 &#9733;&#9733;&#9733;&#9733;&#9733;</bdi> &nbsp; {{ tx.reviews }}</p>
        <div style="display:flex; gap:14px; margin-top:8px;">
          <a href="https://www.google.com/maps/dir/?api=1&amp;destination=25.1499167,55.1997222" target="_blank" rel="noopener noreferrer" class="sweeping-link dark" style="font-size:0.75rem;">{{ tx.directions }}</a>
          <NuxtLink :to="lang === 'ar' ? '/ar/doctors' : '/doctors'" class="sweeping-link dark" style="font-size:0.75rem;">{{ tx.valet }}</NuxtLink>
        </div>
      </div>

      <iframe
        class="contact-map-frame"
        :title="tx.mapTitle"
        loading="lazy"
        referrerpolicy="strict-origin-when-cross-origin"
        src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3611.579108039743!2d55.1997222!3d25.1499167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjXCsDA4JzU5LjciTiA1NcKwMTEnNTkuMCJF!5e0!3m2!1sen!2sae!4v1797590755410!5m2!1sen!2sae"
      ></iframe>
    </section>
  </main>
</template>

<script setup>
import text from '~~/shared/data/contact-text.js'

const path = useRoute().path
const lang = path.startsWith('/ar/') ? 'ar' : 'en'
const tx = text[lang]

useSeoMeta({
  title: tx.metaTitle,
  description: tx.metaDescription,
  robots: lang === 'ar' ? 'noindex, nofollow' : undefined
})

if (lang === 'ar') {
  useHead({
    htmlAttrs: { lang: 'ar' },
    link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&display=swap' }]
  })
}

// Header link to the other language
const { register } = useLanguageSwitch()
onMounted(() => {
  if (lang === 'ar') register(path, '/contact', 'en')
  else register(path, '/ar/contact', 'ar')
})

const form = reactive({ name: '', email: '', subject: '', message: '' })
const feedback = ref('')

const api = useApi()
const sending = ref(false)
const ok = ref(false)

// Saved in Laravel, where the clinic reads it under Messages.
async function send() {
  if (sending.value) return
  ok.value = false
  if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email.trim()) || !form.message.trim()) {
    feedback.value = tx.missing
    return
  }
  sending.value = true
  feedback.value = ''
  try {
    await api.sendContactMessage({ full_name: form.name, email: form.email, subject: form.subject, message: form.message, lang })
    Object.assign(form, { name: '', email: '', subject: '', message: '' })
    ok.value = true
    feedback.value = tx.sent
  } catch (err) {
    feedback.value = err?.statusCode === 429 ? tx.tooMany : tx.failed
  } finally {
    sending.value = false
  }
}
</script>
