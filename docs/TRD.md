# TRD — Veritas Platform

## 1. Architecture
```
Browser ──► Nuxt 4 SSR (cPanel Node.js app, veritas.ae) ──REST/JSON──► Laravel 11 API (cPanel, api.veritas.ae)
                                                                        ├── MySQL
                                                                        ├── Filament admin (/admin)
                                                                        ├── Queue worker (bookings, WhatsApp)
                                                                        └── WhatsApp Cloud API (Meta)
```
- Frontend: Nuxt 4, **plain JavaScript**, **server-side rendering**: pages are rendered on the server per request, so content from the API is in the HTML for search engines. Booking availability is always fetched client-side (never cached).
- Backend: Laravel + Filament, Sanctum (admin auth), queues via the database driver.
- Repos: `veritas-frontend` (this Nuxt app) and `veritas-backend` (Laravel + Filament). Each deploys on its own.

## 2. Frontend structure
```
frontend-nuxt/
  app/pages/       one file per page; serves both /path and /ar/path
  app/views/       page templates (originally generated from the design canvas)
  app/logic/       page state, behaviour and EN/AR text
  app/composables, app/utils   shared helpers
  public/assets/   images, videos
  public/css/      one stylesheet per page
  public/favicon.png
  nuxt.config.js   i18n locales + routeRules (rendering/caching per route)
  server.cjs       startup file for cPanel's Node.js app
```
- **Languages:** `@nuxtjs/i18n` with `prefix_except_default`: English at `/about`, Arabic at `/ar/about`. The page reads the locale with `useI18n()` and passes it to its view. Page text stays in each page's `dict()`; i18n handles routing only. No browser-language redirect.
- **Rendering and caching** (`routeRules` in `nuxt.config.js`):
  - Content pages (home, treatments, doctors, about…, EN + AR): `swr: 60`. Cached HTML, refreshed in the background at most once a minute, so Filament edits appear within ~1 minute without a rebuild.
  - Booking, login, sign-up: `cache: false`. Rendered fresh on every request; free slots are always fetched live.
  - Privacy and terms: `prerender: true`. Built once at build time.
  - Later option: instant refresh. On save in Filament, Laravel calls a secured Nuxt endpoint that clears the cached copy of the affected pages.

## 3. Data model (backend)
| Table | Key fields |
|---|---|
| departments | id, slug, name_en, name_ar |
| treatments | id, department_id, slug, name_en/ar, duration_min, price_from, active |
| doctors | id, slug, name_en/ar, title, photo, dha_licence, bio_en/ar, active |
| doctor_treatment | doctor_id, treatment_id |
| schedules | doctor_id, weekday, start, end |
| time_off | doctor_id, from, to, reason |
| bookings | id, ref, treatment_id, doctor_id, starts_at, ends_at, status, patient_name, phone, email, notes, lang, consent_at, source |
| callback_requests | id, name, phone, email, treatment_id, message, status |
| whatsapp_messages | id, booking_id, template, status, wa_message_id, error |

## 4. API (v1)
| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/departments | list with treatments |
| GET | /api/treatments/{slug} | treatment detail |
| GET | /api/doctors?treatment= | doctors for a treatment |
| GET | /api/doctors/{slug} | profile |
| GET | /api/availability?doctor=&treatment=&date= | free slots |
| POST | /api/bookings | create booking (validates slot is still free) |
| POST | /api/callbacks | call-back request |
| POST | /api/webhooks/whatsapp | delivery/read status from Meta |

Rules: rate-limit POSTs, honeypot/recaptcha on forms, slot locking in a DB transaction to stop double booking.

## 5. WhatsApp flow
1. Booking created → job `SendBookingConfirmation` queued.
2. Uses an **approved template** (EN + AR versions) with name, treatment, doctor, date/time, clinic address/map link.
3. Reminder job 24 h before; status updates stored from webhook.

## 6. Security & privacy
- HTTPS everywhere; `.env` secrets only on server; no keys in Git.
- CORS: only veritas.ae (and localhost in dev).
- Store minimum patient data; no medical records in v1.
- Explicit consent checkbox; privacy policy page; data retention policy (e.g. delete callbacks after 12 months).
- Filament: strong passwords, 2FA, role-based access (admin / reception).
- Daily DB backups (off-server).

## 7. Deployment (cPanel)
Both apps run on the same cPanel account.

| Domain | App | cPanel feature |
|---|---|---|
| veritas.ae | Nuxt SSR (`veritas-frontend`) | Setup Node.js App |
| api.veritas.ae | Laravel + Filament (`veritas-backend`), admin at `/admin` | Subdomain, PHP |

Email on cPanel stays as it is.

### 7.1 Frontend: Nuxt SSR as a Node.js app
**Requirements:** "Setup Node.js App" in cPanel with **Node 20 or newer** (Nuxt 4 minimum).

**Build on a local machine or in CI, never on the server.** `nuxt build` needs more memory than shared hosting allows and is often killed part-way.
```bash
npm ci
npm run build          # → .output/  (self-contained server + public files)
npm start              # optional: test locally at http://localhost:3000
```

**First-time setup**
1. In File Manager (or over SSH), create the app folder, e.g. `~/veritas-frontend`.
2. Upload `.output/` and `server.cjs` into it. Do **not** upload `node_modules`, `app/` or other source; `.output` already contains everything it needs.
3. Setup Node.js App → Create Application:
   - Node.js version: 20 or newer
   - Application mode: Production
   - Application root: `veritas-frontend`
   - Application URL: `veritas.ae`
   - Application startup file: `server.cjs`
4. Environment variables (add once the API is wired in): `NUXT_PUBLIC_API_BASE=https://api.veritas.ae`.
5. Start the app and open https://veritas.ae.

`server.cjs` exists because cPanel's Node runner (Passenger) loads the startup file with `require()`, which can't load Nuxt's ES-module server. It imports `.output/server/index.mjs`; Passenger supplies the port. Do not run `npm install` in the app folder; there is nothing to install.

**Each release**
1. `npm run build` locally.
2. Replace `.output/` on the server with the new one.
3. Setup Node.js App → **Restart**.

**Troubleshooting**
- App won't start or shows 503: check `stderr.log` in the app root, confirm the Node version is 20+, and that `.output/server/index.mjs` exists.
- First visit after a quiet period is slow: the host pauses idle Node apps. Later requests are fast; `swr` caching reduces the impact.

**Later:** automate releases with a GitHub Actions workflow that builds and uploads `.output/` over SSH/SFTP, then restarts the app (`touch tmp/restart.txt` in the app root).

### 7.2 Backend: Laravel on cPanel
- Subdomain `api.veritas.ae` with its **document root set to the Laravel `public/` folder**.
- PHP 8.3+ (MultiPHP Manager); MySQL database and user via MySQL Databases.
- Deploy with cPanel **Git Version Control** (clone `veritas-backend`, `.cpanel.yml` for deploy steps) or `git pull` over SSH.
- After each deploy (SSH/Terminal): `composer install --no-dev --optimize-autoloader`, `php artisan migrate --force`, `php artisan config:cache`, `php artisan route:cache`. Once: `php artisan storage:link`.
- `.env` exists only on the server; never committed.
- **Cron** (every minute): `php artisan schedule:run`.
- **Queue:** shared hosting has no Supervisor, so the scheduler runs `queue:work --stop-when-empty` every minute (with `withoutOverlapping()`). WhatsApp confirmations go through this queue, so the booking request stays fast.
- CORS: allow `https://veritas.ae` (and `http://localhost:3000` in development).

## 8. Testing
- Frontend: check EN/AR at 390, 768 (iPad mini), 1024, 1366, 1440 and 1920 widths before merge; run axe/Lighthouse on changed pages.
- Frontend release: `npm run build && npm start` locally and open a few EN and AR pages before uploading `.output/`.
- Backend: feature tests for availability, booking, double-booking prevention, WhatsApp job.
