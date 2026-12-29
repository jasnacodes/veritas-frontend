// The doctor cards on the home page. The admin (Laravel, Doctors) decides who is shown and
// their name, job title and photo. The cards below are used when Laravel cannot be reached,
// and give the order; doctors added later in the admin come after them.
const BUILT_IN = [
  { id: 'dr-rawa', image: '/assets/dr-rawa-taher.jpg', alt: 'Dr. Rawa Taher', name: 'Dr. Rawa Taher', role: 'Founder · Aesthetic & Implant Care' },
  { id: 'dr-hendrik', image: '/assets/doctors/dr-hendrik.jpg', alt: 'Dr. Hendrik van der Berg, DDS', name: 'Dr. Hendrik van der Berg', role: 'Dutch Implantologist' },
  { id: 'dr-camille', image: '/assets/doctors/dr-camille.jpg', alt: 'Dr. Camille Laurent, DDS', name: 'Dr. Camille Laurent', role: 'Porcelain Veneers & Smile Design' },
  { id: 'dr-nadia', image: '/assets/doctors/dr-nadia.jpg', alt: 'Dr. Nadia Al-Mansoor, MD', name: 'Dr. Nadia Al-Mansoor', role: 'Consultant Dermatologist' },
  { id: 'dr-pieter', image: '/assets/doctors/dr-pieter.jpg', alt: 'Dr. Pieter De Vries, DDS', name: 'Dr. Pieter De Vries', role: 'Orthodontics & Endodontics' },
  { id: 'dr-elena', image: '/assets/doctors/dr-elena.jpg', alt: 'Dr. Elena Vance, MD', name: 'Dr. Elena Vance, MD', role: 'Dermatology & Biostimulators' },
  { id: 'dr-tariq', image: '/assets/doctors/dr-tariq.jpg', alt: 'Dr. Tariq Haddad, DDS', name: 'Dr. Tariq Haddad', role: 'Micro-Surgical Periodontist' },
  { id: 'dr-lucas', image: '/assets/doctors/dr-lucas.jpg', alt: 'Dr. Lucas Vermeer, DDS', name: 'Dr. Lucas Vermeer', role: '3D Smile Architecture' },
  { id: 'dr-omar', image: '/assets/doctors/dr-omar.jpg', alt: 'Dr. Omar Al-Farsi, MD', name: 'Dr. Omar Al-Farsi', role: 'VISIA & Laser Dermatology' },
  { id: 'dr-claire', image: '/assets/doctors/dr-claire.jpg', alt: 'Dr. Claire Moreau, DDS', name: 'Dr. Claire Moreau', role: 'Restorative & Family Dentistry' }
]

// Arabic names and titles of the built-in cards
const ARABIC = {
  'dr-rawa': { name: 'د. روا طاهر', role: 'المؤسس · أخصائي زراعة الأسنان' },
  'dr-hendrik': { name: 'د. هندريك فان دير بيرغ', role: 'أخصائي زراعة الأسنان' },
  'dr-camille': { name: 'د. كاميل لوران', role: 'طبيب أسنان تجميلي' },
  'dr-nadia': { name: 'د. نادية المنصور', role: 'طبيب أسنان تجميلي' },
  'dr-pieter': { name: 'د. بيتر دي فريس', role: 'طبيب أسنان تجميلي' },
  'dr-elena': { name: 'د. إيلينا فانس', role: 'طبيب تجميل' },
  'dr-tariq': { name: 'د. طارق حداد', role: 'أخصائي تقويم الأسنان' },
  'dr-lucas': { name: 'د. لوكاس فيرمير', role: 'طبيب تجميل' },
  'dr-omar': { name: 'د. عمر الفارسي', role: 'طبيب جلدية' },
  'dr-claire': { name: 'د. كلير مورو', role: 'طبيب جلدية' }
}

export default defineEventHandler(async (event) => {
  const arabic = getQuery(event).lang === 'ar'
  const builtIn = BUILT_IN.map((card) => (arabic ? { ...card, ...ARABIC[card.id], alt: ARABIC[card.id].name } : card))
  let cards = builtIn.map((card) => ({ ...card, fallback: card.image, profile: true }))

  try {
    // Laravel gives Arabic for doctors marked "Arabic ready", English for the others
    const { data } = await laravelGet(arabic ? '/doctors?lang=ar' : '/doctors', 5000)
    const position = (id) => {
      const i = BUILT_IN.findIndex((card) => card.id === id)
      return i < 0 ? BUILT_IN.length : i
    }

    if (data.length) {
      cards = [...data]
        .sort((a, b) => position(a.id) - position(b.id))
        .map((doctor) => {
          const card = builtIn[position(doctor.id)]
          const fallback = card?.image || '/assets/veritas-logo.png'
          return {
            id: doctor.id,
            name: doctor.name,
            role: doctor.role || card?.role || doctor.specialty,
            image: doctor.image || fallback,
            fallback,
            alt: arabic ? doctor.name : card?.alt || doctor.name,
            // Only the doctors the website knows have a "Discover" popup.
            profile: Boolean(card)
          }
        })
    }
  } catch {
    // Keep the built-in cards.
  }

  return { data: cards }
})
