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

  // The booking page's profile sections, from the admin only; an empty one is not shown.
  // Rows are [year, title, place]. Education has one line per qualification.
  const years = admin.years_experience
  doctor.profile = {
    bio: [],
    exp: years ? [['', `${years} years of experience`, '']] : [],
    edu: (admin.education || []).map((line) => ['', line, '']),
    focus: admin.treatments || []
  }

  return doctor
}

// The Arabic words of one doctor laid over the English entry, which keeps the order and department.
// Laravel sends English for anything not yet "Arabic ready".
function arabic(doctor, admin) {
  if (!admin) return doctor
  return {
    ...doctor,
    ...filled({
      name: admin.name,
      shortName: admin.name,
      role: admin.role,
      cardRole: admin.role,
      eyebrow: admin.specialty,
      badge: admin.specialty,
      bio: admin.bio,
      languages: admin.languages
    }),
    // Treatments keep their English names (they are what a booking stores); these are the Arabic labels.
    treatmentNames: Object.fromEntries((doctor.treatments || []).map((name, i) => [name, admin.treatments?.[i] || name])),
    profile: {
      bio: [],
      exp: admin.years_experience ? [['', `سنوات الخبرة: ${admin.years_experience}`, '']] : [],
      edu: (admin.education || []).map((line) => ['', line, '']),
      focus: admin.treatments || []
    }
  }
}

export async function getDoctorList(lang) {
  try {
    const { data } = await laravelGet('/doctors', 5000)
    const list = data.map(merge).sort((a, b) => a.order - b.order)
    if (lang !== 'ar') return list

    const { data: translated } = await laravelGet('/doctors?lang=ar', 5000)
    return list.map((doctor) => arabic(doctor, translated.find((d) => d.id === doctor.id)))
  } catch {
    return listDoctors()
  }
}

// One doctor, asked for by name. A doctor the admin does not have (or has hidden) is not found;
// the sample list answers only when Laravel cannot be reached.
export async function getDoctorBySlug(slug, lang) {
  try {
    const path = `/doctors/${encodeURIComponent(slug)}`
    const { data } = await laravelGet(path, 5000)
    const doctor = merge(data, 0)
    if (lang !== 'ar') return doctor

    const { data: translated } = await laravelGet(`${path}?lang=ar`, 5000)
    return arabic(doctor, translated)
  } catch (error) {
    return error?.response?.status === 404 ? null : findDoctor(slug)
  }
}
