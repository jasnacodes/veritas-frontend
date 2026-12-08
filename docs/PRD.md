# PRD — Veritas Polyclinic Dubai Website

**Owner:** Jas (full-stack) · **Client:** Veritas Polyclinic, Jumeirah, Dubai · **Status:** Frontend complete (8 Dec 2026); booking backend pending · **Updated:** 8 Dec 2026

## 1. Goal
A calm, premium, bilingual (English/Arabic) website that builds trust and turns visitors into booked consultations for three departments: Advanced Implantology, Aesthetic Dentistry and Medical Aesthetics.

## 2. Users
- **Patients** (UAE residents & visitors, EN/AR) — learn about treatments and doctors, book a consultation.
- **Reception** — manage bookings, slots and patient contact in Filament.
- **Doctors** — see their schedule (phase 2).
- **Admin / clinic owner** — manage content, doctors, treatments.

## 3. Scope — Website (built)
| Page | Key content |
|---|---|
| Home | Hero, founder note, about, treatments (tabbed, linked), why Veritas, team, approach, technology, booking bar, reviews, FAQ, call-back form, location |
| Our Treatments | 3 department cards, FAQ, CTA |
| Department pages (3) | Hero, treatment cards (top 3 linked), "Is this right for you?", process, FAQ, booking |
| Treatment pages (9) | Dental Implants, Full Mouth, Same Day, Porcelain Veneers, Teeth Whitening, Clear Aligners, Botox, Dermal Fillers, Skin Boosters — intro, suitability, procedure, preparation, things to know, aftercare, FAQ, booking |
| Our Doctors | Single grid of doctor cards (Languages, DHA licence), card → booking with that doctor, call-back form |
| Doctor profile | Built but **hidden** for now (links removed); content shown on booking page instead |
| About Us | Netherlands → Dubai story, why we exist, founder, approach, facts, journey timeline, FAQ |
| Contact | Ways to reach, illustrated map + directions, call-back form, clinic photos (swipe row on phone), closing CTA |
| Booking | Doctor card (photo, Languages + DHA licence lines), doctor bio, Experience / Education / Areas of focus / FAQ (+), 7-day week strip (swipe, up to 8 weeks), today highlighted, 30-min slots (booked ones struck through), Proceed to booking |
| Login / Sign up | Email + code sign-in, "Your details" form |
| Privacy Policy / Terms | Legal text from client Word files (EN; AR pending) |

Global: white header + ribbon ("We are accepting new patients", العربية, call, email), fixed header with oval logo (shrinks on scroll), treatment mega menu, language switch, WhatsApp button, back-to-top, footer.

## 4. Scope — Booking (to build)
1. Patient chooses **treatment** → **doctor** (filtered by expertise) → **live available slot**.
2. Enters name, phone (UAE format), email (optional), notes, consent.
3. Booking saved as *Pending* → reception confirms in Filament (or auto-confirm, TBD).
4. **WhatsApp confirmation** sent automatically (WhatsApp Cloud API), plus reminder 24 h before.
5. Call-back requests (no slot) go to a separate queue.

### Filament admin
- Doctors (profile, photo, departments, working hours, leave)
- Treatments (EN/AR content, department, duration, price "from")
- Slots / calendar view
- Bookings (status: pending, confirmed, cancelled, completed, no-show)
- Call-back requests
- WhatsApp message log

## 4b. Built behaviour (frontend)
- Every "Book a consultation" / "Book a visit" → Our Doctors (#od).
- All phone fields validate a **UAE mobile** (05X / +971 5X / 00971 5X; 50,52,54,55,56,58).
- Main treatment pages: sticky pill bar highlights the section in view.
- Reviews and clinic photos swipe on phone/tablet.
- Footer: DHA licence badge (white) + Book a visit.

## 5. Non-functional
- EN + AR with full RTL; Arabic copy reviewed by a native speaker.
- Mobile-first; Lighthouse ≥ 90 performance & accessibility.
- WCAG 2.1 AA: axe-core 0 issues on all live pages (desktop, tablet, phone) except the founder-quote scroll effect on Home (kept by design); Lighthouse accessibility & best practices 100 (Home slightly lower for the same reason); reduced motion respected; visible keyboard focus.
- SEO: per-page titles/meta, clean slugs, hreflang, schema (MedicalClinic, Physician, FAQPage).
- Patient data protected (see TRD security); privacy policy & consent on forms.

## 6. Out of scope (v1)
Online payments, patient portal / login, medical records, multi-branch.

## 7. Success metrics
Consultation bookings / month, call-back requests, WhatsApp conversion, bounce rate on treatment pages.

## 8. Open questions
- Auto-confirm bookings or reception approval?
- Show prices ("from AED …") or not?
- Which languages besides EN/AR are spoken (Dutch?) — mention on site?
- Opening hours and slot length per treatment.
