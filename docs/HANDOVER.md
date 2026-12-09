# Handover — Veritas Polyclinic website (updated 8 Dec 2026)

## What's in the project folder (`veritas-project/`)
| Folder | What it is |
|---|---|
| `frontend-nuxt/` | The website (Nuxt 4, plain JavaScript, server-side rendering). **This is the source of truth.** It has its own Git repo (see Version control). |
| `frontend-nuxt/docs/` | PRD, TRD, brand guide, content tracker, this handover. In the frontend repo. |
| `backend/` | Placeholder for the Laravel + Filament backend (will become the `veritas-backend` repo). |
| `design-source/` | The design-canvas pages (`*.dc.html`) — reference only, not used by the build. |

## Run it locally
1. Open `frontend-nuxt` in VS Code → Terminal.
2. `npm install`
3. `npm run dev` → http://localhost:3000 (Arabic: http://localhost:3000/ar)

Stop the dev server (Ctrl+C) before running `npm install` again; changing `node_modules` while it runs can stop it.

## Build and deploy
The site is **server-rendered**: it runs as a Node.js app, not as static files.
1. `npm run build` on your machine (never on the server) → creates `.output/`
2. Optional check: `npm start` → http://localhost:3000
3. Upload `.output/` and `server.cjs` to the Node.js app folder on cPanel, then **Restart** the app in Setup Node.js App.

Full cPanel setup (first-time app creation, Node version, startup file, troubleshooting) and the Laravel backend deployment are in **TRD §7**.

## Version control
- Frontend repo: **https://github.com/jasnacodes/veritas-frontend** (private), branch `main`. The Git repo lives inside `frontend-nuxt/`.
- Push access uses the **jasnacodes** GitHub account (the remote URL includes the username, so Git asks for that account's login).
- Daily use: commit in VS Code Source Control (or `git commit`) → `git push`. Pushing does **not** deploy; deploy with the build steps above.
- Not committed: `node_modules`, `.nuxt`, `.output`, `dist`, `.env` (see `.gitignore`).
- The backend will get its own repo, `veritas-backend`.

## Where to edit
| To change | Edit |
|---|---|
| Text (EN + AR) | `app/logic/<page>.js`. Search the sentence with Ctrl/Cmd+Shift+F; English and Arabic sit side by side in `dict()` |
| Layout / sections | `app/views/<Page>View.vue` |
| Styles | `public/css/<page>.css` (overrides are at the end of each file) |
| Button size and font (Book a consultation, Book a visit…) | `public/css/buttons.css`, loaded on every page after the page CSS. Desktop 240×46, tablet 150×42, mobile 250×40; Lato 400, 15px, capitals. Change the `--cta-w` / `--cta-h` values at the top to resize all buttons. The doctor-card "Book now" buttons are not part of it. |
| Images | `public/assets/images/` (keep the same file name to swap) |
| Pages / routes | `app/pages/`: **one file per page serves both languages** (`/about` and `/ar/about`). A new page needs only one file. |
| Languages | `i18n` block in `nuxt.config.js` (English without prefix, Arabic under `/ar`) |
| Rendering / caching | `routeRules` in `nuxt.config.js` (see "How caching works" below) |

Rules: every text change in English **and** Arabic; check phone (390), iPad mini (768), desktop (1440).

## How the two languages work
- The URL sets the starting language: `/about` → English, `/ar/about` → Arabic (`@nuxtjs/i18n`). Any other prefix is a 404.
- The page file reads it with `useI18n()` and passes it to its view: `<AboutView :key="locale" :locale="locale" />`.
- The language button switches inside the page without a reload and updates the address bar, so a refresh stays in that language.
- Text is not translated automatically; both versions are written in each page's `dict()`.

## How caching works
Set per page in `routeRules` in `nuxt.config.js`; the most specific rule wins.

| Pages (EN + AR) | Rule | Behaviour |
|---|---|---|
| Home, treatments, doctors, about and other content pages | `swr: 60` | Visitors get a cached copy instantly; the server refreshes it in the background at most once a minute. Changes saved in Filament appear on the site **within about 1 minute**, with no rebuild or upload. |
| Booking, login, sign-up | `cache: false` | Rendered fresh on every visit. Free time slots are always loaded live, so a booking never sees an old slot list. |
| Privacy policy, terms | `prerender: true` | Built once by `npm run build`; changes need a new build and upload. |

- `npm run dev` ignores caching, so local changes always show immediately.
- To change the refresh time, edit the number after `swr` (seconds). Lower means fresher pages but more server work; 60 is light even on shared hosting.
- Later option: **instant refresh**. When staff save in Filament, Laravel calls a secured Nuxt endpoint that clears the cached copy of the affected pages, so changes appear in seconds.

## Pages (24 page files → 48 URLs in EN + AR)
Home · Our Treatments · Advanced Implantology · Aesthetic Dentistry · Medical Aesthetics · 9 treatment pages · Our Doctors · Doctors (`/doctors`, not linked from the navigation) · Doctor profile (`/doctors/profile`, hidden; links removed) · About · Contact · Booking · Login · Sign up · Privacy Policy · Terms & Conditions.

## Status
- Frontend: complete. Accessibility checked (axe 0 issues on live pages; Lighthouse 100 accessibility & best practices, Home slightly lower because of the founder-quote fade effect kept by design).
- Converted to server-side rendering and ready for cPanel's Node.js hosting. English and Arabic pages merged into one file per page. Page caching set up (content refreshes within ~1 minute; booking never cached).
- Dependencies: `npm audit` reports 0 vulnerabilities. Two patched sub-dependencies are pinned through `overrides` in `package.json` (`tar`, `minimatch`); remove them once Nuxt ships the fixes.
- Booking, login, sign-up and forms are **front-end only**: they don't send anything yet. Login accepts only built-in demo accounts. Next step is the Laravel API + Filament (see TRD) and wiring the forms and booking to it.
- Placeholder content still to replace: see `CONTENT-TRACKER.md` (phone, WhatsApp, email, hours, DHA numbers, doctor names/bios, reviews, legal placeholders, Arabic legal text).

## Known items
- Privacy/Terms body is English only (Arabic note shown).
- Booking slots/"booked" times are sample data.
- Patient reviews are lorem ipsum placeholders.
- The Home page "Book" button always opens the English `/booking`, even on the Arabic site (`app/logic/home.js`, `openBook`).
- Arabic text was written into the code with the design; have a native speaker review it (especially treatment names and legal pages) before launch.
