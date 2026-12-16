// Shared UI state for the whole site: side menu, right-hand panel, treatment pop-up,
// the visitor's treatment plan and the reduced-motion switch.
import { treatments } from '#shared/data/treatments'

export function useUi() {
  const navOpen = useState('ui-nav-open', () => false)
  const panel = useState('ui-panel', () => null) // 'search' | 'plan' | null
  const treatmentId = useState('ui-treatment', () => null)
  const treatmentTitle = useState('ui-treatment-title', () => null)
  const plan = useState('ui-plan', () => [])
  const animations = useState('ui-animations', () => true)

  const pillarPages = ['advanced-implantology', 'aesthetic-dentistry', 'medical-aesthetics']

  function openTreatment(id, titleOverride) {
    // The three main treatment areas have their own pages
    if (pillarPages.includes(id)) return navigateTo('/' + id)
    if (!treatments[id]) return
    treatmentId.value = id
    treatmentTitle.value = titleOverride || null
  }

  function closeTreatment() {
    treatmentId.value = null
  }

  function openPanel(name) {
    panel.value = name
  }

  function closeAll() {
    navOpen.value = false
    panel.value = null
  }

  function addToPlan(id) {
    if (!plan.value.includes(id)) plan.value = [...plan.value, id]
  }

  function removeFromPlan(id) {
    plan.value = plan.value.filter((x) => x !== id)
  }

  return {
    navOpen, panel, treatmentId, treatmentTitle, plan, animations,
    openTreatment, closeTreatment, openPanel, closeAll, addToPlan, removeFromPlan
  }
}
