# Pangasinan Rx — Project Brief

> **Tagline:** *"One resibo, every Konsulta."*
> **Scope:** Province-wide e-prescribing for DOH Region I, anchored on PhilHealth Konsulta.
> **Status:** Visual prototype validated (`pangrx.html`). Production build not started.
> **Owner:** chuckrdrgz · **Started:** 2026-05-23

---

## 1. Why this exists

The PhilHealth **Konsulta Package** entitles every Filipino to primary care consultations and medicines through accredited Rural Health Units (RHUs) and Konsulta providers. In practice, three frictions break the chain:

1. **Paper resibo gets lost.** Patients leave the clinic with a handwritten Rx, lose it, can't refill.
2. **Refills slip silently.** Hypertensives, diabetics, and asthmatics miss windows and decompensate. Nobody knows until the next visit.
3. **Inventory and prescribing live in separate worlds.** Doctors prescribe Cefalexin while the facility has been out of stock for two weeks.

**Pangasinan Rx ties these three together** with one shared, province-wide record keyed by the patient's PIN. Prescriptions are digital, refill dates are auto-calculated, BHWs see exactly who in their barangay needs a follow-up visit, and facility inventory updates as drugs are dispensed.

## 2. Users and their job-to-be-done

| Role | Color | JTBD (one sentence) |
|---|---|---|
| **Physician** | `--acc-physician` (medical blue `#1657c4`) | "Find this patient in 5 seconds, prescribe from what the facility actually has, hand off a resibo that won't get lost." |
| **Facility / RHU** | `--acc-facility` (indigo `#5a4fcf`) | "Run a dispensing queue ordered by urgency, scan QR to auto-fill the form, keep stock honest." |
| **Pharmacist** | `--acc-pharm` (sky `#0369a1`) | "Verify, dispense, decrement stock — without retyping anything from a paper resibo." |
| **BHW** *(Barangay Health Worker)* | `--acc-bhw` (terracotta `#c2570e`) | "Know which residents in my barangay are due or overdue, visit them, log the visit on my phone." |
| **Government / DOH** | `--acc-gov` (olive `#4f4737`) | "See province-wide adherence, stock, and prescribing patterns. Spot RHUs running dry." |
| **Patient** | `--acc-patient` (slate `#6b7280`) | "See my own prescriptions, know when my next refill is, show the QR at any RHU." |

Physician is the **primary** persona for MVP. BHW is the differentiator — no other Philippine e-Rx system reaches the barangay layer.

## 3. System logic

```
                         ┌────────────────────────────────┐
                         │   Pangasinan Rx (one record)   │
                         │  keyed by Patient PIN          │
                         └───────────────┬────────────────┘
                                         │
   ┌─────────────────┬──────────────────┼──────────────────┬───────────────┐
   ▼                 ▼                  ▼                  ▼               ▼
Physician        Facility           Pharmacist            BHW           Patient
prescribes       dispenses          confirms          follows-up      views own
(resibo + QR)    (decrements        (scans QR)        (barangay       (read-only)
                  stock)                                grouped)
```

**The unifying primitive is the "Resibo"** — a digital prescription with:
- A unique number (`RX-XXXXXX`)
- A QR code encoding `{rxNumber, patientPin, date}`
- A traffic-light refill window (Overdue → Due → Soon → OK)
- A canonical sig (`Take 1 tablet BID × 7 days`) the pharmacist trusts

Every role consumes the Resibo differently, but they all read from and write to the same row.

## 4. Screen map (7 screens, validated by prototype)

```
Login ──┬─→ PhysicianHome ──→ PatientDetail ──→ PrescribeFlow ──→ RxGenerated ──→ (back to home or FacilityScreen)
        ├─→ FacilityScreen (pharmacist/RHU)
        └─→ BHWScreen (field worker)
```

| Screen | Purpose | Hero element |
|---|---|---|
| `login` | Role + doctor picker, demo SSO entry | 6-role grid + scrollable doctor list |
| `physician/home` | Find patients, see today's queue, see refills due | **Big PIN search** + dual-pane (queue + refills) |
| `patient/detail` | One pane that shows the patient | Avatar header + vitals strip + findings + active Rx + history |
| `prescribe/flow` | Wizard: Dx → Med → Dosage → Review | 4-step stepper with sticky patient context bar |
| `rx/generated` | The Resibo itself | Receipt-style card + sticky QR side panel |
| `facility/dispense` | Pharmacist's queue | Filter pills (Overdue/Due/Soon) + per-row Dispense action + QR scan modal |
| `bhw/followup` | Field worker's list | Barangay filter + barangay-grouped resident cards |

## 5. Data model

Captured exactly from the prototype's `PangasinanData` seed. Production schema will mirror these shapes.

### Patient
```ts
{
  id: string,             // 'p-001'
  pin: string,            // '0429-8821-013' (Pangasinan ID, fictional format)
  philhealth: string,     // PhilHealth ID
  honorific: string,      // 'Aling' | 'Lola' | 'Mang' | 'Mr.' | 'Mrs.' | 'Dra.' | '—'
  firstName, middleName, lastName, initials
  sex: 'F' | 'M',
  birthdate, age,
  barangay, city,
  contact,
  conditions: string[],   // chronic conditions
  allergies: string[],
  vitals: { bp, hr, temp, wt, ht },
  findings: string,       // free-text clinical note
  activeRx: ActiveRx[],   // with refillDue
  history: VisitHistory[],
  photo: string,          // emoji placeholder until real photo
  lastVisit: ISODate,
}
```

### Doctor
`{ id, name, title, specialty, facility, license (PRC), initials }`

### Diagnosis
`{ id, code (ICD-10), name, category, meds: medId[] }` — pre-linked to recommended meds.

### Medicine (DOH Essentials)
`{ id, generic, dose, form, class, stock, govSupplied }` — stock tracked per facility.

### Prescription (generated)
```ts
{
  rxNumber: 'RX-123456',
  startDate, patient, doctor,
  diagnoses: Diagnosis[],
  items: { medId, perDay, days, tablets, instructions, refillDue }[],
}
```

### Refill alert (computed)
```ts
{ patientId, medId, refillDue, diff: days, status: 'overdue'|'due'|'soon'|'ok' }
```

## 6. Design system (captured)

### Tokens
- **Palette**: `--teal-{50,100,500,600,700,800,900}` (named "MediBlue"; `--teal-700: #1657c4` is primary). Plus `--sun-*` (warning), `--coral-*` (danger), `--leaf-*` (success), `--ink-*` (text), `--paper`/`--surface`/`--surface-2` (background), `--line`/`--line-soft` (dividers).
- **Spacing scale**: `--s-1..s-16` (4 → 64).
- **Radii**: `--r-sm:8 --r-md:12 --r-lg:18 --r-xl:24 --r-full:999`.
- **Shadows**: `--sh-1` (subtle), `--sh-2` (raised), `--sh-3` (modal/popover).
- **Typography**:
  - Display: *Instrument Serif* (italic, for `<em>` accents and numeric heroes)
  - UI: **Poppins** 400/500/700
  - Mono: **JetBrains Mono** (for PIN, license, QR payload, numeric tabulars)
- **Density**: `compact | regular | comfy` modes alter `--pad-card`, `--pad-row`, `--gap-stack`, `--font-base`.
- **Palette variants**: `blue | teal | sun | coral` (themable per deployment).
- **Dark mode**: full token override.

### Component vocabulary (captured)
`Icon` (line, 1.5 stroke, 24 hand-drawn paths), `Avatar` (initials | emoji | ring), `QRCode` (mock; replace with real lib), `VitalsStrip`, `PatientRow`, `HeartButton`, `Chip` (default | warn | danger | ok | muted), `Button` (primary | ghost | soft | sm/lg), `Card` (default | flush), `Field input` (with focus ring).

### Signature visual moves
- **Receipt-style Resibo** with perforated dashed top/bottom borders and 2-column header.
- **Big italic serif** for "One *resibo*, every Konsulta." — the `<em>` carries the brand color.
- **Role strip**: 3px left edge that re-colors per role.
- **Refill traffic light**: coral (overdue) → amber (due) → muted (soon) — used consistently across home, facility, and BHW.
- **Sticky action bars** with `backdrop-filter: blur(14px)` for prescribe wizard.
- **Tabular numerals** on every count, PIN, and dosage.

### Localization
Two strings tables: `en` and `taglish`. Taglish examples:
- "Magandang araw, Dok"
- "Hanapin ang pasyente sa PIN, pangalan, o barangay…"
- "Gawin ang Resibo" (Generate Resibo)
- "Findings ni Dok", "Active na reseta"

## 7. Tech stack (proposed)

| Layer | Choice | Why |
|---|---|---|
| **Build** | **Vite 5 + React 18 + TypeScript (strict)** | Sub-second HMR — non-negotiable for UI iteration. No SSR overhead (this is an auth-gated app). |
| **Styling** | **Tailwind CSS v4 + CSS custom properties** | v4's `@theme` directive lets us declare the prototype's token system natively. Tailwind utilities for layout speed; tokens for theming. |
| **Routing** | **React Router v7** | Simple, well-known, fits the 7-screen flat structure. |
| **State** | **Zustand** for app state (`tweaks`, `rxDraft`, current `patientId`); **React Query** for server data once API exists. | Avoid Redux ceremony for an MVP. |
| **Forms** | **React Hook Form + Zod** | Type-safe schemas mirroring the data model. |
| **Motion** | **Framer Motion** | Step transitions in prescribe wizard, fadeUp entries, refill pulse, modal scan-line. |
| **Icons** | **Custom SVG set** ported from prototype (24 icons, line 1.6 stroke). Fallback to **lucide-react** for additions. | The hand-drawn set is part of the brand. Don't lose it. |
| **QR** | **`qrcode.react`** (real QR, not the mock) | Pharmacists actually need to scan these. |
| **Mock API** | **MSW** (Mock Service Worker) | Build the frontend against realistic API contracts before backend exists. |
| **A11y testing** | **axe-core** + manual screen-reader passes | Healthcare UI must be keyboard- and SR-navigable. |
| **Visual regression** | **Playwright snapshots** on key screens | Stop drift between prototype and prod. |
| **Component dev** | **Storybook 8** | Build atoms in isolation, document states. |

*Deferred to backend phase:* Postgres, Drizzle/Prisma, NextAuth or DOH SSO, file storage (DOH Region I), audit log, role-based access control.

---

# 8. Intensive Frontend-First Build Plan

> Goal: ship a UI that is **measurably better** than the prototype in motion, accessibility, responsiveness, and language coverage — while preserving every visual decision the prototype validated.

The plan is organized in **10 phases**. Each has explicit **deliverables**, **UX/UI bars**, and **exit criteria**. Phases 0–4 are sequential; 5–9 can run in parallel as polish passes.

## Phase 0 · Foundation (1–2 days)

**Deliverables**
- Vite + React + TS scaffold; ESLint + Prettier + lint-staged.
- Tailwind v4 configured. Port **all** CSS custom properties from the prototype (`--teal-*`, `--ink-*`, `--sun-*`, `--coral-*`, `--leaf-*`, spacing, radii, shadows, density modes, dark theme, palette variants).
- Font self-hosting: Instrument Serif, Poppins, JetBrains Mono (woff2, subsetted to Latin + Latin-ext; the prototype includes Devanagari/Cyrillic ranges we can drop).
- Mock data layer (`src/mocks/pangasinanData.ts`): 1:1 port from prototype, typed.
- Router skeleton with placeholder pages for all 7 routes.
- MSW handlers stubbed for: `GET /patients`, `GET /patients/:id`, `GET /doctors`, `GET /diagnoses`, `GET /medicines`, `POST /prescriptions`, `GET /refills?facility=…`.
- Storybook with the design tokens documented (color swatches, typography scale, spacing grid).

**UX/UI bars (apply for the rest of the project)**
1. **Token discipline** — no hex colors in components. Every color references a CSS var.
2. **Type ramp** — `h1/h2/h3/eyebrow/muted/tiny` classes are the only sizes allowed; one-offs need a reason.
3. **No hard-coded spacing** — use the scale.
4. **Print stylesheet exists from day 1** — the Resibo needs to print clean.

**Exit:** dev server runs, `/login` renders an empty card with correct fonts and palette.

---

## Phase 1 · Atomic primitives (2–3 days)

**Deliverables (each lives in `src/components/ui/`, each gets a Storybook story)**
- `Icon` — port all 24 SVG icons from `common.jsx` (`search, pin, user, pill, bell, arrowRight, arrowLeft, plus, check, x, calendar, clock, location, heart, qr, facility, chevron, chevronDown, edit, receipt, download, print, sparkle, activity, home, village`). Standard 24×24 viewBox, 1.6 stroke.
- `Button` — variants: `primary | ghost | soft`, sizes: `sm | default | lg`. **States: hover, focus-visible (3px teal-50 ring), active (1px Y), disabled.**
- `Chip` — variants: `default | warn | danger | ok | muted`. With optional dot and leading icon.
- `Card` — `default` (padded) and `flush` (children own padding).
- `Input` / `Field` — `field-input` with focus-visible ring. Variants: with leading icon, with trailing button.
- `Avatar` — props: `initials | emoji | photo`, `size`, `hue`, `ring` (gradient ring for "selected" state).
- `HeartButton` — toggleable favorite with coral fill animation.
- `QRCode` — wrap `qrcode.react`; size, fg/bg props matching `--ink-900` / `--surface`.
- `VitalsStrip` — 5-column BP/HR/Temp/Wt/Ht with `--sun-700` flag on out-of-range.
- `StatusPill` — `overdue | due | soon | ok` with traffic-light colors.

**UX bars**
- Every interactive element has a **visible focus ring** (`outline: 3px var(--teal-50); outline-offset: 2px`) — no `:focus { outline: none }` without `:focus-visible` replacement.
- Every icon-only button has an `aria-label`.
- Buttons have a minimum 44×44 hit area even when visually smaller.
- Tabular numerals on counts, PIN, dosage.

**Exit:** Storybook shows every atom in every state. Axe runs clean on the Storybook docs.

---

## Phase 2 · Molecules & layout primitives (3–4 days)

**Deliverables**
- `AppShell` — sticky `TopBar` + colored `RoleStrip` (3px left edge) + `main` + `Footer`. Backdrop-filter blur on the bar.
- `TopBar` — brand mark + role-aware right side. Physician shows doctor avatar + name + facility. Other roles show role name + facility.
- `PatientRow` — compact list row with avatar, name, PIN (mono), barangay, optional right slot, chevron.
- `StepIndicator` — 4-step horizontal stepper for the prescribe flow. Past steps clickable, future steps disabled.
- `RefillCard` — used on Home and Facility. Status pill + days late/left + traffic-light left bar.
- `BarangayGroupCard` — used on BHW. Group header with village icon + group action button.
- `PrescribeContextBar` — sticky patient summary used across all prescribe wizard steps.
- `ReceiptCard` — perforated dashed border layout. The Resibo's chrome.
- `EmptyState` — centered icon + headline + supporting copy + optional CTA. One look, used everywhere.
- `Skeleton` — 4 shapes: line, block, avatar, row. Stable layout while data loads.

**UX bars**
- **No spinners.** Skeletons everywhere a list or card loads.
- **All molecules accept loading and empty props.**
- Hover state ≠ focus state ≠ active state. All three are designed.

**Exit:** A static, hard-coded version of every screen can be assembled from the molecule library without any one-off styling.

---

## Phase 3 · Screens (5–7 days, one screen per day)

Order matters — build the physician journey first so the demo story works end-to-end early.

### 3.1 `LoginScreen`
- Two-column grid: left hero (stats + tagline), right card (6-role grid + doctor picker).
- Selecting "Physician" reveals the scrollable doctor list with smooth `fadeUp`.
- Big primary CTA "Enter Konsulta" — full width on mobile.

### 3.2 `PhysicianHome`
- Welcome row with date eyebrow, italic-serif greeting (`{labels.welcome}, *Dr. Aquino*.`).
- Two summary cards: Konsulta queue count, Refills due count.
- **Big PIN search card** with gradient background — `autoFocus`, debounced filter, dropdown of matches, sample-hint chips below.
- Two-pane grid: Today's queue (4 rows, first highlighted teal) + Refill alerts (sorted by urgency).

### 3.3 `PatientDetail`
- Back chip → home.
- Header card: large avatar, italic middle name accent, age/sex chip, location chip, **allergy chip in coral** if any.
- "Continue from last visit" (soft) + "Start Konsulta" (primary) actions.
- VitalsStrip below header.
- Two-column: Findings card (with chronic-condition chips) + Active Rx card (with refill countdown chips).
- Full-width visit history list with date in mono.

### 3.4 `PrescribeFlow`
- Sticky `PrescribeContextBar` (patient summary + cancel).
- 4-step `StepIndicator`.
- **Step 0 — Diagnosis**: card grid of 10 ICD-coded options, multi-select, ICD code in mono.
- **Step 1 — Medicine**: filtered to "suggested for selected dx" by default; toggle to show all DOH essentials. Out-of-stock items disabled with `cursor: not-allowed`. Low-stock items get a warn chip.
- **Step 2 — Dosage**: per-medicine card with `±` for times/day (auto-labeled OD/BID/TID/QID), preset day buttons (3/5/7/14/30) + custom input, "Government supply" panel showing tablets total + auto-computed refill date.
- **Step 3 — Review**: full draft preview with diagnoses, numbered medications, sig lines, prescriber, patient.
- Sticky action bar at bottom with live summary (`2 dx · 3 medicines · 87 total units`) + Back/Continue/Generate Resibo.

### 3.5 `RxGenerated`
- Two-column: receipt-style Resibo + sticky QR side panel.
- Resibo card: perforated dashed top + bottom; brand mark + Resibo number top; 2-col patient/prescriber header; diagnoses; big `℞` glyph; numbered med list with refill auto-flag in amber; physician signature line in italic serif.
- Side panel: QR card (real QR, scan-to-dispense copy), action stack (Print, PDF, Send to pharmacy), "What happens next" 4-step explainer, Done/View patient row.

### 3.6 `FacilityScreen`
- Header eyebrow in `--acc-pharm`, h2 "Dispensing queue", record count.
- Buttons: "Scan Resibo QR" (soft) + "Switch role" (ghost).
- Filter pills row: All / Overdue / Due / Soon.
- Queue rows: avatar, patient, medicine, status pill + days late/left, Dispense button. On click → fade to 50% with "Dispensed" ok chip.
- **QR scan modal** with animated pulse scan line over a dashed square.

### 3.7 `BHWScreen`
- Eyebrow in `--acc-bhw`.
- Barangay filter chips (All + per-barangay).
- Each group → card with village icon header + per-resident row.
- Status pill on right: **OVERDUE / DUE NOW / UPCOMING** in caps for field readability.
- Empty state: leaf-700 check + "No follow-ups due in this barangay" + reassuring subcopy.

**UX bars for all screens**
- Every screen is keyboard-traversable end to end.
- Every screen has a designed loading state (skeletons) and empty state.
- Every screen responds at 360px (mobile), 768px (tablet), 1024px+ (desktop).
- No layout shift > 0.1 CLS during data load.

**Exit:** Click-through demo works from login → home → patient → prescribe → resibo, plus facility and BHW reachable from login.

---

## Phase 4 · Tweaks Panel (dev tool) (1 day)

Port the prototype's `TweaksPanel`:
- Role switcher (Physician / Facility / Pharmacist / BHW)
- Palette (blue / teal / sun / coral)
- Dark mode toggle
- Density (compact / regular / comfy)
- Language (English / Taglish)

Gate behind `import.meta.env.DEV` so it's not in production. Lets reviewers see every variant without redeploying.

---

## Phase 5 · Motion & micro-interactions (2–3 days, parallel)

- **Page enter**: 350ms `fadeUp(6px)` with `cubic-bezier(.2,.7,.2,1)`.
- **Step transitions** in prescribe wizard: slide-x 200ms, content cross-fade.
- **Refill bell pulse** on overdue items (1.8s pulse, respects `prefers-reduced-motion`).
- **QR scan line**: vertical sweep inside the dashed square, 2s loop.
- **Dispense action**: row fades to 50% + check-chip slides in.
- **Heart toggle**: scale 1 → 1.08 on hover, fill morph on toggle.
- **Search dropdown**: opens with stagger (40ms per row, max 6).
- **Stepper**: when a step is completed, the circle morphs to teal-700 with check icon, 200ms.

Every animation has a `prefers-reduced-motion: reduce` fallback that disables transform/opacity in favor of instant state.

---

## Phase 6 · Accessibility audit (3–4 days, parallel)

- **Semantic HTML**: real `<button>`, `<nav>`, `<main>`, `<header>`, `<section>`. Replace any `<div onClick>`.
- **Heading order**: one `<h1>` per route, `<h2>` for section heroes, `<h3>` for card headers. No jumps.
- **Focus management**: on route change, focus moves to the `<h1>` (or main heading) and is announced.
- **Skip-to-content link** at the top of every page.
- **ARIA**:
  - Icon-only buttons → `aria-label`.
  - Status pills → `aria-label="Refill overdue by 3 days"`.
  - QR scan modal → `role="dialog" aria-modal="true" aria-labelledby="…"` + focus trap + ESC to close.
  - Step indicator → `aria-current="step"` on the active step.
- **Color contrast** verified at AA minimum, AAA on body text. The `--sun-700` warning needs to be tested on `--surface-2`.
- **Keyboard shortcuts**:
  - `/` focuses the PIN search on home.
  - `Esc` closes modals.
  - `Enter` on a search result opens the patient.
  - Arrow keys traverse the doctor picker and diagnosis grid.
- **Screen reader pass**: VoiceOver + NVDA walk-through of the physician journey.
- **Forms**: every input has a visible `<label>` (not just placeholder), required fields marked, errors associated by `aria-describedby`.

**Target:** Lighthouse A11y ≥ 95, axe-core 0 violations, manual SR pass-through.

---

## Phase 7 · Localization (2 days, parallel)

- Move every string into `src/i18n/{en,tl}.ts` (TypeScript-typed, autocomplete).
- Wrap with a tiny `useTranslation()` hook (no need for i18next at MVP).
- Expand the prototype's partial Taglish to full coverage:
  - All button labels
  - All empty/loading/error states
  - Doctor honorifics (Dr./Dra.)
  - Patient honorifics (Aling/Lola/Mang/Mrs./Ms./Mr.)
  - Date formats (long Filipino-style for resibo: "Sabado, 23 Mayo 2026")
- Locale-aware number formatting (BP, doses).
- Right-to-left untested but architected so it's possible later.

---

## Phase 8 · Responsive & mobile (2–3 days, parallel)

The **BHW screen is mobile-first** — these users are on phones, walking houses. Build it for 360px wide before desktop.

- **Breakpoints**: `sm: 640, md: 768, lg: 1024, xl: 1280`.
- **TopBar**: collapses brand subtitle, role context becomes a sheet on mobile.
- **PhysicianHome**: dual-pane (queue + refills) stacks vertically below `lg`.
- **PatientDetail**: 2-column body stacks below `md`.
- **PrescribeFlow**: stepper becomes a single "Step 2 of 4" label + thin progress bar on mobile. Action bar stays sticky.
- **RxGenerated**: side panel becomes a bottom sticky bar with QR launch button → fullscreen QR sheet.
- **FacilityScreen**: queue rows reflow vertically, Dispense button becomes full-width.
- **BHWScreen**: barangay filter becomes a horizontal scrollable strip; resident rows are tap-friendly.

**Touch targets ≥ 44×44 everywhere.** Hover effects gracefully degrade on touch.

---

## Phase 9 · Performance budget (1–2 days)

| Budget | Target |
|---|---|
| LCP | < 2.0s on Fast 3G |
| TBT | < 200ms |
| CLS | < 0.05 |
| JS bundle (initial) | < 180KB gz |
| Per-route chunk | < 60KB gz |
| Font load | Self-host, `font-display: swap`, preload Poppins 400/700 + Instrument Serif italic |

Tactics:
- Code-split per route via `React.lazy`.
- Preload the next likely route (e.g. `Home` → preload `PatientDetail`).
- Subset fonts to Latin only (drop Devanagari/Cyrillic from prototype).
- Inline critical CSS (tokens + base layout).
- `<img loading="lazy">` on all non-above-fold images.
- Audit Tailwind output — strip unused utilities.

---

## Phase 10 · Mock backend + states (2–3 days)

MSW handlers return realistic shapes for all endpoints. Every screen handles:
- **Loading** (skeleton, no spinner)
- **Empty** (designed EmptyState, never blank)
- **Error** (inline coral banner with retry)
- **Success**

Optimistic UI for:
- Dispense (row updates instantly, reverts on failure)
- Heart toggle (instant)
- Step navigation in prescribe wizard

This phase gives us a frontend that talks to a fake API in the exact shape we'll ship — so backend work later doesn't require UI rewrites.

---

# 9. Quality bars (every screen, always)

These are the non-negotiables. A screen is not "done" until every bar is green.

1. **Token discipline** — no hex, no magic numbers in styles.
2. **Type ramp** — only the defined scale.
3. **Focus-visible** rings everywhere.
4. **Tabular numerals** on all numbers.
5. **Skeleton + empty + error states** designed.
6. **44×44 touch targets**.
7. **AA contrast** verified.
8. **`prefers-reduced-motion`** respected.
9. **Keyboard-traversable** end to end.
10. **i18n** — no hard-coded strings in components.
11. **Responsive** at 360 / 768 / 1024 / 1440.
12. **Print stylesheet** for the Resibo.

# 10. Risks and open questions

| Risk | Mitigation |
|---|---|
| DOH SSO integration is unknown territory. | Build with a mock auth boundary; swap in SSO when DOH provides the spec. |
| Real PIN format may differ from prototype's `XXXX-XXXX-XXX`. | Make the PIN regex configurable via env. |
| BHWs may not have smartphones with QR scanners. | Already designed: BHW screen works without QR (manual lookup by barangay). |
| Pharmacy stock data may not be real-time available. | Pessimistic UI: show "as of last sync" timestamp on stock chips. |
| Network outages in rural barangays. | PWA + IndexedDB cache of patient records the user has touched in the last 7 days. *Defer to v2.* |
| Patient consent for data sharing across RHUs. | Out of frontend scope; needs a consent screen designed with legal. |

Open questions for the team:
- Is the brand officially "Pangasinan Rx" or "PangRx"?
- Province-wide rollout or pilot RHU first?
- Will the Resibo be printed at the clinic, or only kept digital + texted to the patient?
- Do we need SMS reminders for refills? (Probably yes for non-smartphone patients.)
- Is the QR payload signed (JWT) or just identifying (lookup-only)?

---

*This document is the source of truth for what we are building and why. Day-to-day execution lives in `progress.md`. Milestones and design discoveries live in `learnings.md`.*
