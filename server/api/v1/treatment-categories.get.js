// GET /api/v1/treatment-categories  (Laravel: TreatmentCategoryController@index)
// The three large cards of the home page. Name, photo, order and "Show on website" come from the admin.
// The built-in cards are shown only when Laravel cannot be reached.
const BUILT_IN = [
  { slug: 'aesthetic-dentistry', name: 'Aesthetic Dentistry', image: '/assets/veritas-smile-closeup.jpg', alt: 'Aesthetic Dentistry — Ultra-Thin Porcelain Veneers and Smile Design' },
  { slug: 'advanced-implantology', name: 'Advanced Implantology', image: '/assets/implant-model-consult.jpg', alt: 'Advanced Implantology — dentist explaining a dental implant model' },
  { slug: 'advanced-medical-aesthetics', name: 'Medical Aesthetics', image: '/assets/veritas-smile-portrait.jpg', alt: 'Medical Aesthetics — Cellular Dermatology and Facial Harmonization' }
]

// Where the website's page address differs from the category's name in the admin
const PAGES = { 'advanced-medical-aesthetics': 'medical-aesthetics' }

export default defineEventHandler(async () => {
  let categories = BUILT_IN
  try {
    const { data } = await laravelGet('/treatment-categories', 5000)
    categories = data.map((category) => {
      const builtIn = BUILT_IN.find((card) => card.slug === category.slug)
      return {
        ...category,
        alt: category.alt || builtIn?.alt || category.name
      }
    })
  } catch (error) { /* Laravel unreachable: keep the built-in cards */ }

  // fallback = the built-in photo, shown when there is no admin photo or it fails to load.
  // A new category with no built-in photo of its own borrows the first one, so no card is ever empty.
  return {
    data: categories.map(({ slug, name, image, alt }) => {
      const fallback = (BUILT_IN.find((card) => card.slug === slug) || BUILT_IN[0]).image
      return { page: PAGES[slug] || slug, name, image: image || fallback, fallback, alt }
    })
  }
})
