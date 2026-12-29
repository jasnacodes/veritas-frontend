// English wording of the home page. The Arabic wording is in home-ar.js, with the same keys.
export default {
  seo: {
    title: 'VERITAS POLYCLINIC DUBAI — Dutch Expertise in Implant, Aesthetic Dentistry & Dermatology',
    description: 'Veritas Polyclinic Dubai: Dutch expertise in dental implants, aesthetic dentistry and medical aesthetics, in a calm private clinic.'
  },
  hero: {
    label: 'Veritas Polyclinic Dubai Flagship',
    video: 'Veritas Polyclinic Dubai clinic tour film',
    eyebrow: 'VERITAS POLYCLINIC DUBAI · DUTCH EXPERTISE',
    title: 'Body · Mind · Smile',
    journey: 'Explore Patient Journey',
    book: 'Book Appointment',
    pause: 'Pause ambient hero motion'
  },
  philosophy: {
    label: 'Veritas Philosophy',
    sentence: 'Dutch excellence in implant, aesthetic dentistry, and regenerative dermatology — where every visit makes your smile stronger.',
    button: 'Book Private Consultation'
  },
  categories: { label: 'Core Clinical Categories', explore: 'Explore' },
  founder: {
    label: "Founder's Note",
    portrait: 'Portrait of Dr. Rawa Taher — Founder of Veritas Polyclinic Dubai',
    eyebrow: "FOUNDER'S NOTE · VERITAS POLYCLINIC DUBAI",
    heading: 'Trusted & professional in aesthetic care',
    body: 'At Veritas Clinic, we believe that exceptional healthcare begins with trust, compassion, and innovation. We are dedicated to providing comprehensive dental and aesthetic care through advanced technology, clinical expertise, and a personalised approach.',
    name: 'Dr. Rawa Taher',
    credentials: 'Founder & Medical Director · Implantology & Aesthetic Care',
    book: 'Book with Dr. Rawa Taher',
    board: 'Meet the Medical Board'
  },
  specialties: {
    label: 'Clinical Specialties',
    heading: 'Clinical Specialties & Treatments',
    cards: {
      'porcelain-veneers': { title: 'Porcelain Veneers', alt: 'Ultra-Thin Porcelain Veneers Close-Up' },
      implantology: { title: 'Dutch Implantology', alt: 'Dutch Implantology and Oral Surgery Consultation' },
      'cellular-laser': { title: 'Cellular Laser Suite', alt: 'Cellular Laser Resurfacing Suite' },
      'facial-harmonization': { title: 'Facial Harmonization', alt: 'Bespoke Facial Harmonization' },
      'digital-smile': { title: '3D Smile & Panoramic X-Ray', alt: '3D Digital Smile Design and Panoramic X-Ray Studio' },
      'private-lounges': { title: 'Male & Female VIP Lounges', alt: 'Private Male and Female Waiting Lounges' },
      'invisible-ortho': { title: 'Invisible Orthodontics', alt: 'Invisible Couture Orthodontics' },
      biostimulators: { title: 'Exosome & Biostimulators', alt: 'Exosome and Biostimulator Suite' },
      'longevity-iv': { title: 'Vital & Longevity Care', alt: 'Sterilization and Vital Care Excellence' }
    }
  },
  film: {
    label: 'Polyclinic Clinical Suites',
    video: 'Dentist consulting with patient in Veritas Polyclinic suite',
    eyebrow: 'ARCHITECTURAL SANCTUARY · DENTAL ROOMS 1 & 2 · ORAL SURGERY',
    title: 'Designed Around Calm & Precision',
    link: 'Explore Our Interiors',
    pause: 'Pause ambient interior motion'
  },
  board: {
    label: (count) => `Our Medical Board — ${count} Specialists`,
    eyebrow: 'MEDICAL BOARD',
    heading: 'Trusted care in every detail',
    // The count is written as a word up to twenty
    copy: (count) => {
      const words = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty']
      return `${words[count - 1] || count} Dutch and international specialists across Implantology, Aesthetic Dentistry, Oral Surgery, and Clinical Dermatology—each wearing the Veritas standard of precision and personalised care.`
    },
    viewAll: (count) => `View All ${count} Specialists`,
    discover: 'Discover',
    previous: 'Previous specialists',
    next: 'Next specialists'
  },
  clips: {
    label: 'Veritas Polyclinic Motion Stories',
    eyebrow: 'POLYCLINIC IN MOTION',
    heading: 'Inside the 3D Suites & Clinical Rituals',
    dental: {
      title: 'Dutch Implant & Smile Suites',
      link: 'Experience the Journey',
      alts: ['Dental consultation suite', '3D Smile design and veneers', 'Dr. Rawa Taher']
    },
    derma: {
      title: 'Dermatology & VIP Lounges',
      link: 'Meet Our Specialists',
      alts: ['VIP waiting lounge with clients', 'Dermatology suite', 'Radiant skin portrait']
    }
  },
  journey: {
    label: 'Patient Journey and Campaigns',
    discover: 'Discover',
    cards: {
      'smile-architecture': { title: 'Smile Architecture', alt: 'Bespoke Smile Architecture' },
      'skin-longevity': { title: 'Skin Longevity', alt: 'Regenerative Skin Rituals' }
    },
    eyebrow: 'THE PATIENT JOURNEY',
    heading: 'From Private Arrival to Timeless Radiance',
    video: 'Patient journey film at Veritas Polyclinic Dubai',
    quote: '“True aesthetic mastery never announces itself—it reveals itself in effortless harmony, stillness, and light.”',
    stepper: 'Interactive Patient Journey',
    begin: 'Begin Your Journey',
    tabs: ['Private Arrival', '3D & VISIA Mapping', 'Bespoke Curation', 'Atelier Execution', 'Post-Care Concierge'],
    stages: [
      {
        "eyebrow": "STAGE 01 · VERITAS RECEPTION & SEPARATE LOUNGES",
        "title": "Discreet Arrival & Dedicated Male / Female Lounges",
        "copy": "Step into our calm limestone and emerald-tiled sanctuary. Guests are welcomed at our curved marble reception and escorted to separate, acoustically serene Male and Female Waiting Lounges with herbal tea service."
      },
      {
        "eyebrow": "STAGE 02 · MULTI-SPECTRAL DIAGNOSTICS",
        "title": "4D Smile Photogrammetry, Panoramic X-Ray & VISIA Mapping",
        "copy": "Before any recommendation is made, our specialists capture high-resolution 3D intraoral scans, Panoramic X-Ray imaging, and sub-surface VISIA dermal imaging in our Vital & Diagnostic suites."
      },
      {
        "eyebrow": "STAGE 03 · DUTCH ATELIER CURATION",
        "title": "Bespoke Treatment Blueprint & Trial Preview",
        "copy": "Review your personalized aesthetic calendar in our private consultation office with our Dutch Implantologist and Dermatology Director. Experience a physical Trial Smile mockup before any procedure."
      },
      {
        "eyebrow": "STAGE 04 · PRECISION EXECUTION",
        "title": "Comfort-First Suites & Hospital-Grade Sterilization",
        "copy": "Treatments take place in curved-glass Dental Rooms 1 & 2, our Oral Surgery suite, or Dermatology Atelier—backed by our color-coded sterilization laboratory and warm cove lighting."
      },
      {
        "eyebrow": "STAGE 05 · CONTINUOUS CARE",
        "title": "24/7 Post-Care Concierge & Longevity Follow-Up",
        "copy": "Depart with custom-compounded recovery formulations and direct concierge access to your specialist, followed by scheduled 14-day and quarterly radiance reviews."
      }
    ]
  },
  footer: {
    label: 'Veritas Polyclinic Dubai Footer',
    connect: 'Connect with Veritas Polyclinic',
    social: 'Social Media Links',
    legal: '© 2026 Veritas Polyclinic Dubai · DHA Licensed Clinical Excellence · Body · Mind · Smile'
  }
}
