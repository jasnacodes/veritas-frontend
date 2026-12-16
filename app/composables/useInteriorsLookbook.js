// Interiors page: filter the spaces and open a photo full screen.
export function useInteriorsLookbook() {
  const cleanups = []

  onMounted(() => {
    const pills = document.querySelectorAll('[data-space-filter]')
    const cards = document.querySelectorAll('.interior-card')
    const lightbox = document.getElementById('interior-lightbox')

    pills.forEach((pill) => {
      const onClick = () => {
        pills.forEach((p) => p.classList.remove('active'))
        pill.classList.add('active')
        const filter = pill.dataset.spaceFilter
        cards.forEach((card) => {
          card.style.display = filter === 'all' || card.dataset.space === filter ? 'flex' : 'none'
        })
      }
      pill.addEventListener('click', onClick)
      cleanups.push(() => pill.removeEventListener('click', onClick))
    })

    if (!lightbox) return
    const img = document.getElementById('lightbox-img')
    const title = document.getElementById('lightbox-title')
    const desc = document.getElementById('lightbox-desc')
    const close = () => {
      lightbox.classList.remove('open')
      lightbox.setAttribute('aria-hidden', 'true')
    }
    cards.forEach((card) => {
      const onClick = () => {
        const cardImg = card.querySelector('img')
        img.src = cardImg.src
        img.alt = cardImg.alt
        title.textContent = card.querySelector('.interior-card-title')?.textContent || ''
        desc.textContent = card.querySelector('.interior-card-desc')?.textContent || ''
        lightbox.classList.add('open')
        lightbox.setAttribute('aria-hidden', 'false')
      }
      card.addEventListener('click', onClick)
      cleanups.push(() => card.removeEventListener('click', onClick))
    })
    const onBackdrop = (e) => { if (e.target === lightbox) close() }
    const closeBtn = document.getElementById('lightbox-close')
    closeBtn.addEventListener('click', close)
    lightbox.addEventListener('click', onBackdrop)
    cleanups.push(() => {
      closeBtn.removeEventListener('click', close)
      lightbox.removeEventListener('click', onBackdrop)
    })
  })

  onBeforeUnmount(() => cleanups.forEach((fn) => fn()))
}
