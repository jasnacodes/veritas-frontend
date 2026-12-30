// The doctor of a category page, from Laravel. ?doctor=dr-rawa asks for that doctor;
// otherwise it is the most experienced one of the category. Without a backend there is none.
export default defineEventHandler(async (event) => {
  const { lang, doctor } = getQuery(event)
  const path = doctor
    ? `/doctors/${encodeURIComponent(doctor)}`
    : `/category-doctor/${encodeURIComponent(getRouterParam(event, 'category'))}`

  try {
    return await laravelGet(lang === 'ar' ? `${path}?lang=ar` : path, 3000)
  } catch {
    return { data: null }
  }
})
