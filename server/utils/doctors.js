// Doctors for the listing and booking pages. The admin (Laravel) decides who is shown and
// their name, job title, biography, photo, languages, licence, treatments and education.
// The website's own list adds what the admin does not store yet (badge, card text, profile),
// and is used on its own when Laravel cannot be reached.

// Only the values the admin has filled in, so an empty box does not blank the website's text.
const filled = (values) =>
  Object.fromEntries(Object.entries(values).filter(([, v]) => v !== null && v !== '' && !(Array.isArray(v) && !v.length)))

function merge(admin, index) {
  const site = findDoctor(admin.id)
  const derma = /derma|aesthetic physician/i.test(admin.specialty || '')
  const eyebrow = (admin.specialty || '').toUpperCase()

  const doctor = {
    order: 100 + index,
    dept: derma ? 'derma' : 'dental',
    eyebrow,
    badge: eyebrow,
    cardRole: admin.role,
    shortName: admin.name.split(',')[0],
    image: '/assets/veritas-logo.png',
    ...site,
    ...filled({
      id: admin.id,
      name: admin.name,
      role: admin.role,
      cardRole: admin.role,
      // Badge at the top of "More Info": the doctor's specialty.
      badge: eyebrow,
      bio: admin.bio,
      image: admin.image,
      languages: admin.languages,
      dha: admin.dha,
      treatments: admin.treatments
    })
  }

  // Education typed in the admin, one line per qualification: [year, title, place] rows.
  if (admin.education?.length) {
    doctor.profile = { ...doctor.profile, edu: admin.education.map((line) => ['', line, '']) }
  }

  return doctor
}

export async function getDoctorList() {
  try {
    const { data } = await laravelGet('/doctors', 5000)
    return data.map(merge).sort((a, b) => a.order - b.order)
  } catch {
    return listDoctors()
  }
}

export async function getDoctorBySlug(slug) {
  return (await getDoctorList()).find((d) => d.id === slug) || null
}
