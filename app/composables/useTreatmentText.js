import text from '~~/shared/data/treatment-text.js'

// The fixed words in the language of the page. English unless an Arabic treatment page says otherwise.
export const useTreatmentText = () => text[inject('treatmentLang', 'en')]
