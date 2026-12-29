// Home page motion, ported from the prototype:
// - [data-split-text] sentences reveal letter by letter when scrolled into view
// - small photo reels cycle through their slides
// - the doctors carousel arrows and page counter
// - pause buttons for the two background videos
// - [data-lazy-video] films download and start only when they are near the screen
// Runs in the browser only and cleans up when you leave the page.
export function useHomeEffects() {
  const ui = useUi()
  const timers = []
  const cleanups = []

  function splitText() {
    const els = document.querySelectorAll('[data-split-text]')
    els.forEach((el) => {
      if (el.dataset.splitDone) return
      const text = el.textContent.trim()
      el.innerHTML = ''
      let charIndex = 0
      // Arabic letters join, so Arabic moves word by word
      const byWord = !!el.closest('[dir="rtl"]')
      text.split(' ').forEach((word, wordIdx, arr) => {
        const wordSpan = document.createElement('span')
        wordSpan.style.display = 'inline-block'
        wordSpan.style.whiteSpace = 'nowrap'
        ;(byWord ? [word] : [...word]).forEach((char) => {
          const span = document.createElement('span')
          span.className = 'split-char'
          span.textContent = char
          span.style.transitionDelay = `${Math.min(charIndex * (byWord ? 25 : 7), 320)}ms`
          wordSpan.appendChild(span)
          charIndex++
        })
        el.appendChild(wordSpan)
        if (wordIdx < arr.length - 1) el.appendChild(document.createTextNode(' '))
      })
      el.dataset.splitDone = '1'
    })
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.1 })
    els.forEach((el) => observer.observe(el))
    cleanups.push(() => observer.disconnect())
  }

  function miniReels() {
    document.querySelectorAll('.video-clip-card .cinema-reel').forEach((reel, idx) => {
      const slides = Array.from(reel.querySelectorAll('.reel-slide'))
      if (slides.length < 2) return
      let cur = 0
      timers.push(setInterval(() => {
        if (!ui.animations.value) return
        cur = (cur + 1) % slides.length
        slides.forEach((s, i) => s.classList.toggle('active', i === cur))
      }, 4200 + idx * 900))
    })
  }

  function doctorsCarousel() {
    const track = document.getElementById('doctors-carousel-track')
    const prev = document.getElementById('doc-prev-btn')
    const next = document.getElementById('doc-next-btn')
    const indicator = document.getElementById('doc-page-indicator')
    if (!track || !prev || !next || !indicator) return
    const totalPages = 4
    const update = () => {
      const max = track.scrollWidth - track.clientWidth
      let page = 1
      if (max > 0) page = Math.min(totalPages, Math.max(1, Math.round((Math.abs(track.scrollLeft) / max) * (totalPages - 1)) + 1))
      indicator.textContent = `${page} / ${totalPages}`
    }
    // Right to left, the next cards are on the left
    const step = () => (getComputedStyle(track).direction === 'rtl' ? -656 : 656)
    const goPrev = () => track.scrollBy({ left: -step(), behavior: 'smooth' })
    const goNext = () => track.scrollBy({ left: step(), behavior: 'smooth' })
    prev.addEventListener('click', goPrev)
    next.addEventListener('click', goNext)
    track.addEventListener('scroll', update, { passive: true })
    cleanups.push(() => {
      prev.removeEventListener('click', goPrev)
      next.removeEventListener('click', goNext)
      track.removeEventListener('scroll', update)
    })
  }

  function motionButton(btnId, mediaId) {
    const btn = document.getElementById(btnId)
    const media = document.getElementById(mediaId)
    if (!btn || !media) return
    const toggle = () => {
      const paused = btn.classList.toggle('is-paused')
      btn.setAttribute('aria-pressed', String(paused))
      if (media.tagName === 'VIDEO') paused ? media.pause() : media.play()
      else media.classList.toggle('ken-burns-active', !paused)
    }
    btn.addEventListener('click', toggle)
    cleanups.push(() => btn.removeEventListener('click', toggle))
  }

  // Until a film is needed, only its poster is shown. Turning autoplay on here (instead of calling play)
  // keeps the browser's own behaviour, such as resting while the film is off screen.
  function lazyVideos() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return
        observer.unobserve(target)
        target.muted = true
        target.preload = 'auto'
        target.autoplay = true
        target.load()
      })
    }, { rootMargin: '400px 0px' })
    document.querySelectorAll('[data-lazy-video]').forEach((v) => observer.observe(v))
    cleanups.push(() => observer.disconnect())
  }

  onMounted(() => {
    lazyVideos()
    splitText()
    miniReels()
    doctorsCarousel()
    motionButton('hero-motion-btn', 'hero-media-video')
    motionButton('mid-motion-btn', 'mid-hero-video')
  })

  onBeforeUnmount(() => {
    timers.forEach(clearInterval)
    cleanups.forEach((fn) => fn())
  })
}
