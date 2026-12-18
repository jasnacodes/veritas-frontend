// Side menu: categories per department and their second-level panels.
export const drawerCategories = {
  "dental": [
    {
      "label": "Advanced Implantology",
      "submenu": "advanced-implantology"
    },
    {
      "label": "Aesthetic Dentistry",
      "submenu": "aesthetic-dentistry"
    }
  ],
  "derma": [
    {
      "label": "Medical Aesthetics",
      "submenu": "medical-aesthetics"
    },
    {
      "label": "Vital & Sterilization Care",
      "targetId": "longevity-iv"
    }
  ]
}

export const submenus = {
  "advanced-implantology": {
    "title": "Advanced Implantology",
    "eyebrow": "DENTISTRY & IMPLANTS",
    "targetId": "advanced-implantology",
    "page": "/advanced-implantology",
    "anchors": {
      "Dental Implants": "/dental-implants"
    },
    "items": [
      "Dental Implants"
    ],
    "features": [
      {
        "image": "/assets/veritas-smile-portrait.jpg",
        "title": "Confident Smiles",
        "caption": "Natural-looking implant results",
        "targetId": "advanced-implantology"
      },
      {
        "image": "/assets/implant-model-consult.jpg",
        "title": "Guided Implant Surgery",
        "caption": "3D CBCT-planned placement",
        "targetId": "advanced-implantology"
      }
    ]
  },
  "aesthetic-dentistry": {
    "title": "Aesthetic Dentistry",
    "eyebrow": "DENTISTRY & IMPLANTS",
    "targetId": "aesthetic-dentistry",
    "page": "/aesthetic-dentistry",
    "anchors": {
      "Porcelain Veneers": "/porcelain-veneers"
    },
    "items": [
      "Porcelain Veneers"
    ],
    "features": [
      {
        "image": "/assets/veritas-smile-closeup.jpg",
        "title": "Porcelain Veneers",
        "caption": "Natural, light-reflecting smiles",
        "targetId": "porcelain-veneers"
      },
      {
        "image": "/assets/smile-design.jpg",
        "title": "Digital Smile Design",
        "caption": "Preview your smile first",
        "targetId": "digital-smile"
      }
    ]
  },
  "medical-aesthetics": {
    "title": "Medical Aesthetics",
    "eyebrow": "CLINICAL DERMATOLOGY",
    "targetId": "medical-aesthetics",
    "page": "/medical-aesthetics",
    "anchors": {
      "Botox": "/botox"
    },
    "items": [
      "Botox"
    ],
    "features": [
      {
        "image": "/assets/veritas-smile-portrait.jpg",
        "title": "Botox & Fillers",
        "caption": "Subtle, natural results",
        "targetId": "facial-harmonization"
      },
      {
        "image": "/assets/derma-atelier.jpg",
        "title": "Skin Treatments",
        "caption": "Peels, boosters & HydraFacial",
        "targetId": "cellular-laser"
      }
    ]
  }
}

// TEST ONLY: link to the test copy of the Advanced Implantology page. Shown with `npm run dev`, never in a production build.
if (import.meta.dev) {
  const menu = submenus['advanced-implantology']
  menu.items.push('Advanced Implantology Test')
  menu.anchors['Advanced Implantology Test'] = '/test-advanced-implantology'
}
