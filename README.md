# Veritas Polyclinic Dubai — Nuxt site

Nuxt 4 version of the Veritas prototype, in plain JavaScript.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build in .output
node .output/server/index.mjs
```

Copy `.env.example` to `.env`. With `NUXT_PUBLIC_API_BASE` empty the site uses the
sample API in `server/api/v1`, so the whole booking flow works before Laravel is ready.
Set it to `https://api.veritas.ae/api/v1` to use Laravel, then delete `server/`.

## Rendering plan (nuxt.config.js → routeRules)

| Page | Route | Mode |
|---|---|---|
| Home, treatment pages, Journey, Interiors | `/`, `/advanced-implantology`, … | SSG (built at deploy) |
| Our Doctors | `/doctors` | SSR (Filament edits show at once) |
| Booking step 1 | `/book/[doctor]` | SSR page, time slots loaded in the browser |
| Guest details | `/book/details` | CSR |
| Verify code | `/book/verify` | CSR |

## Folder structure

```
app/
  app.vue                     root
  layouts/default.vue         header, menus, pop-ups and footer around every page
  pages/                      one file per page (book/ holds the 3 booking steps)
  components/
    layout/                   SiteHeader, NavDrawer, NavSubpanel, UtilityDrawer, SiteFooter, GatewayFooter
    common/                   PageHero, TreatmentModal, TreatmentListItem
    doctors/                  DoctorCard, DoctorProfile, DoctorHighlight, ProfileTimeline
    booking/                  BookingForm, SlotPicker, FormField, OtpInput, AppointmentCard
    home/                     JourneyStepper
  composables/
    useApi.js                 every backend call in one place
    useBooking.js             booking in progress (kept in this tab only, never in the URL)
    useUi.js                  menu, panels, treatment pop-up, treatment plan, motion switch
    useHomeEffects.js         home page motion (split text, reels, carousel, video pause)
    useInteriorsLookbook.js   interiors filter and full-screen photo
  assets/css/                 main.css (prototype styles) + nuxt.css (small additions)
shared/
  data/                       doctors, treatments, menu and journey content
  utils/booking.js            UAE mobile, name and email checks, date helpers (used by site and API)
server/api/v1/                sample API matching the Laravel endpoints
public/assets/                images and videos
```

## API the site expects (Laravel)

| Method | Path | Returns |
|---|---|---|
| GET | `/doctors` | `{ data: [doctor] }` |
| GET | `/doctors/{slug}` | `{ data: doctor }` |
| GET | `/doctors/{slug}/slots?date=YYYY-MM-DD` | `{ data: [{ time, available, status }] }` |
| POST | `/otp/send` | `{ data: { sent } }`, 422 with `errors` on bad details |
| POST | `/otp/resend` | `{ data: { sent } }` |
| POST | `/otp/verify` | `{ data: { ref_code, status } }` |

The doctor shape is in `shared/data/doctors.js`. Items in [brackets] are placeholders to confirm with the clinic.
