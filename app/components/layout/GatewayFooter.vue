<!-- Home page footer: marquee, location, hours, links and social -->
<template>
  <footer class="gateway-footer" role="contentinfo" aria-label="Veritas Polyclinic Dubai Footer">
    <!-- Ambient Marquee Ticker -->
    <div class="gateway-marquee" aria-hidden="true">
      <div class="gateway-marquee-track">
        <span>VERITAS POLYCLINIC DUBAI</span><span>·</span>
        <span>DUTCH EXPERTISE IN IMPLANT &amp; AESTHETIC DENTISTRY</span><span>·</span>
        <span>CLINICAL &amp; AESTHETIC DERMATOLOGY</span><span>·</span>
        <span>BODY · MIND · SMILE</span><span>·</span>
        <span>PRIVATE MALE &amp; FEMALE LOUNGES</span><span>·</span>
        <span>VERITAS POLYCLINIC DUBAI</span><span>·</span>
        <span>DUTCH EXPERTISE IN IMPLANT &amp; AESTHETIC DENTISTRY</span><span>·</span>
        <span>CLINICAL &amp; AESTHETIC DERMATOLOGY</span><span>·</span>
        <span>BODY · MIND · SMILE</span><span>·</span>
      </div>
    </div>

    <div class="gateway-footer-inner">
      <!-- 3 Dynamic Interactive Location, Concierge & Clinic Cards -->
      <div class="gateway-footer-grid">
        <div class="footer-dynamic-card">
          <p class="eyebrow dark">DUBAI FLAGSHIP LOCATION</p>
          <h3 class="footer-card-heading">Veritas Polyclinic Dubai</h3>
          <p class="footer-card-copy">
            Al Wasl Road &amp; Jumeirah Medical Corridor, Dubai, United Arab Emirates. Step-free private entrance with complimentary valet arrival and dedicated Male &amp; Female waiting lounges.
          </p>
          <NuxtLink to="/interiors" class="sweeping-link dark">Explore 3D Clinic Interiors</NuxtLink>
        </div>

        <div class="footer-dynamic-card">
          <p class="eyebrow dark">CLINICAL HOURS &amp; CONCIERGE</p>
          <h3 class="footer-card-heading">Private Appointments</h3>
          <p class="footer-card-copy">
            Monday – Saturday · 09:00 – 21:00 GST<br />
            Direct Line: +971 4 555 0190<br />
            Concierge: concierge@veritaspolyclinic.ae
          </p>
          <NuxtLink to="/doctors" class="sweeping-link dark">Check Live Suite Availability</NuxtLink>
        </div>

        <div class="footer-dynamic-card">
          <p class="eyebrow dark">CLINICAL UNIVERSES</p>
          <h3 class="footer-card-heading">Explore the Polyclinic</h3>
          <ul class="footer-link-list" style="margin-bottom:14px;">
            <li><a href="/#signature-curations">Advanced Implantology &amp; Aesthetic Dentistry</a></li>
            <li><a href="/#signature-curations">Medical Aesthetics &amp; Dermatology</a></li>
            <li><NuxtLink to="/doctors">Dutch &amp; International Medical Board</NuxtLink></li>
            <li><NuxtLink to="/journey">5-Stage Patient Journey</NuxtLink></li>
          </ul>
        </div>
      </div>

      <!-- Dynamic Social Media Dock (Instagram, YouTube, LinkedIn, TikTok, Facebook, X) -->
      <div class="social-dock-section">
        <h3 class="social-dock-title">Connect with Veritas Polyclinic</h3>
        <div class="social-dock" aria-label="Social Media Links">
          <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" class="social-pill" aria-label="Instagram">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            <span>Instagram</span>
          </a>

          <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" class="social-pill" aria-label="YouTube">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
              <rect x="2.5" y="5" width="19" height="14" rx="4" />
              <polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" />
            </svg>
            <span>YouTube</span>
          </a>

          <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" class="social-pill" aria-label="LinkedIn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <path d="M8 11v6M8 7.5v.5M12 17v-6M12 13a3 3 0 0 1 6 0v4" stroke-linecap="round" />
            </svg>
            <span>LinkedIn</span>
          </a>

          <a href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer" class="social-pill" aria-label="TikTok">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
              <path d="M14 4v10.5a3.5 3.5 0 1 1-3-3.45V8.5a6.5 6.5 0 1 0 6 6.5V8.5a6 6 0 0 0 4 1.5V6.5a3.5 3.5 0 0 1-3.5-2.5H14z" stroke-linejoin="round" />
            </svg>
            <span>TikTok</span>
          </a>

          <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" class="social-pill" aria-label="Facebook">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
              <path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3V3z" stroke-linejoin="round" />
            </svg>
            <span>Facebook</span>
          </a>

          <a href="https://x.com/" target="_blank" rel="noopener noreferrer" class="social-pill" aria-label="X">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
              <path d="M4 4l16 16M20 4L4 20" stroke-linecap="round" />
            </svg>
            <span>X</span>
          </a>
        </div>
      </div>

      <div class="gateway-footer-bottom">
        <img src="/assets/veritas-logo.png" alt="Veritas Polyclinic Dubai" class="footer-logo-img" />
        <p class="gateway-legal-note">
          &copy; 2026 Veritas Polyclinic Dubai · DHA Licensed Clinical Excellence · Body · Mind · Smile
        </p>
      </div>
    </div>
  </footer>
</template>
