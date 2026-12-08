# Veritas Polyclinic Dubai — Nuxt site

Nuxt 4, plain JavaScript, built as a static site (every page is pre-rendered HTML, so Google can read it).
English and Arabic, with Arabic shown right-to-left.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # builds the static site into .output/public
npx serve .output/public   # preview the built site
```

Needs Node 20 or newer.

## Pages

| English | Arabic | File |
|---|---|---|
| `/` | `/ar/` | `app/views/HomeView.vue` |
| `/doctors` | `/ar/doctors` | `app/views/DoctorsView.vue` |
| `/doctors/profile` | `/ar/doctors/profile` | `app/views/ProfileView.vue` |
| `/aesthetic-dentistry` | `/ar/aesthetic-dentistry` | `app/views/AestheticView.vue` |
| `/medical-aesthetics` | `/ar/medical-aesthetics` | `app/views/MedicalView.vue` |
| `/advanced-implantology` | `/ar/advanced-implantology` | `app/views/ImplantologyView.vue` |

The files in `app/pages/` are tiny: each one shows its view in English or Arabic.

## Where things live

- `app/views/*.vue` — the page markup (Vue template).
- `app/logic/*.js` — each page's behaviour and all of its text in English and Arabic (`dict()`).
  `renderVals()` prepares everything the template shows; the other methods run the scroll effects,
  menus, booking drawer and forms.
- `app/composables/useDcPage.js` — connects a logic class to its Vue view: re-renders when state changes,
  sets the page title, description, fonts, stylesheet and `<html lang/dir>`, keeps links in the
  visitor's language, and updates the address when they switch language.
- `app/utils/dc-logic.js` — the small base class with `setState`.
- `public/css/*.css` — each page's stylesheet (loaded only on that page).
- `public/assets/images`, `public/assets/videos` — photos and videos.

## Editing text

Open the page's file in `app/logic/` and change the words inside `dict()` — there is an `en` and an `ar`
version of every string. Header and menu words are in the `hdTxt` object inside `renderVals()`.

## Before going live

- Replace the placeholders: licence number, phone, email, WhatsApp, address, opening hours, `[N]` figures,
  anything marked `[confirm]`.
- Have a native speaker review the Arabic.
- Forms (booking drawer, hero booking bar, contact form) check the fields in the browser but don't send
  anything yet. Connect `sendBook`, `sendHB` and `sendCB` to your Laravel API.
- Add a `public/favicon.ico`.
- No DHA logo without written approval from DHA.

## Deploying

Upload the contents of `.output/public` to any static host (cPanel `public_html`, Netlify, Vercel, Cloudflare Pages).
No Node server is needed.
