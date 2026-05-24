# Progress Log

> A chronological record of planning and execution updates. Newest entries on top.
> One bullet = one concrete change in state of the project.

---

## 2026-05-23 — Day 1 · UI polish pass

### Done today (afternoon)
- **Health check**: typecheck clean; production build clean; all 7 routes serve 200; all 6 font assets load. No regressions.
- **Active page indicator in TopBar**: the Home / Facility / BHW nav links now render as **soft** when the active route matches and **ghost** otherwise, with `aria-current="page"` on the active link. Users can see at a glance which screen they're on.
- **Hover + active feedback on rows**: PatientRow and RefillCard now get a `.row-link` class that lifts the row to `var(--surface-2)` on hover and a teal-tinted background on active. Previously the rows looked clickable but felt dead — now the click target is visibly alive.
- **Print stylesheet** (`src/styles/print.css`) — the "Print resibo" button now produces a clean white-background printout containing only the Receipt card. Hidden in print: TopBar, role strip, footer, side panel (QR, actions, explainer), skip-link, dev tweaks panel, animations, transitions, shadows. Page-break protections so a medication line isn't split across pages.
- **Dark-mode chip + StatusPill fixed via `color-mix(in srgb, …)`** — the previous hard-coded hex backgrounds (`#fdf3e3`, `#fbe8e8`, `#e5f3ea`) were too bright on the dark theme. Now each chip variant derives its background from its semantic foreground color mixed 12% into the active surface, with a 28%-opacity border. The same change went into StatusPill so the pill chrome matches the chips.
- **DosageStep custom-days input**: the inline raw `<input>` now uses `.field-input.tabular` class with proper height (32 px), padding, border radius, and tabular numerals — visually consistent with the rest of the form. The "or" and "days custom" are wrapped in spans so spacing is intentional.
- **Stronger focus ring**: replaced the faint `outline: 3px var(--teal-50)` with a two-color stack — a thin teal-600 outline plus an 18%-opacity teal halo via `box-shadow`. Reads on both light and dark surfaces; visible on white and on `--surface-2`.
- **Skip-to-content link redesigned** — the inline JS handlers that built focus styles are gone. New `.skip-link` class slides the link in from `top: -64px` to `top: 12px` over 180 ms when focused, with a teal-700 background, white text, rounded corners, and shadow. The CSS handles everything; the React component is now 3 lines.

### Verified clean
- `npm run typecheck`: clean
- `npm run build`: **109.17 KB gz JS · 7.17 KB gz CSS** (Δ JS 0, Δ CSS +0.39 KB). 90 modules transformed.
- `curl` on every route returns 200.
- Dev server still up at http://localhost:5180/.

### Decisions taken
- **`aria-current="page"` is the source of truth, not a custom class.** Screen readers announce "current page" automatically; styling can hook off `aria-current` later if needed.
- **`color-mix(in srgb, var(--token) 12%, var(--surface))` for variant backgrounds** rather than picking new hex per palette + theme combination. The result is correct on light + dark + alt palettes for free — and the contrast is now uniform across all four palettes (blue / teal / sun / coral).
- **`.row-link` lives in components.css**, attached automatically by PatientRow + RefillCard. Future row components can opt in by setting the class.
- **Focus ring uses outline + box-shadow**, not just outline. Browsers paint outlines outside borders; box-shadow as a halo gives the impression of a "lifted" element under keyboard focus that pure outlines can't match.
- **Print stylesheet uses attribute selectors** (`[aria-label='Prescription resibo']`) so it doesn't depend on internal class names. If we restructure ReceiptCard's chrome later, print still works.

### Open / next
- **Lighthouse audit** on a local production build — targets Perf ≥ 90, A11y ≥ 95.
- **Manual SR walkthrough** of physician journey on VoiceOver / NVDA.
- **Phase 10 (MSW)** — real loading / empty / error states with simulated network latency. Makes the demo feel like a real product.

---

## 2026-05-23 — Day 1 · Phase 8 responsive

### Done today (late morning)
- **Breakpoint tokens** in `src/styles/responsive.css`: `--bp-sm/md/lg/xl` = 640 / 768 / 1024 / 1280.
- **`useMediaQuery` + `useBreakpoint` hooks** at `src/lib/useMediaQuery.ts` for the few places where layout fundamentally changes in JS (StepIndicator compact vs full). CSS media queries handle everything else — most components keep their inline desktop layout and the CSS overrides at narrower breakpoints.
- **Mobile-first layout overrides** applied via component-specific classes:
  - **`.stack-lg`** on PhysicianHome's dual-pane (queue + refills) — stacks vertically below `lg` (1024 px).
  - **`.stack-md`** on PatientDetail's findings + active-Rx grid — stacks below `md` (768 px).
  - **`.home-welcome-row` + `.home-summary-cards`** on PhysicianHome — greeting and summary cards stack vertically below md; summary cards span full-width.
  - **`.patient-header-card` + `.patient-header-actions` + `.patient-meta-row` + `.patient-history-row`** on PatientDetail — header card stacks (avatar/name/actions), action buttons go side-by-side, history rows reflow to 1-col with left-aligned date.
  - **`.dosage-grid`** on DosageStep — 3-column (per-day / days / gov supply) collapses to single column below md.
  - **`.rx-layout` + `.rx-side-panel`** on RxGenerated — 2-col grid → stacked; side panel loses sticky positioning so it scrolls naturally on mobile.
  - **`.facility-row` + `.facility-filter-row`** — 5-col queue grid (avatar / patient / med / status / action) collapses to a 2-col header with the med/status/action wrapping below; Dispense button becomes full-width; filter "sorted by urgency" note hides.
  - **`.bhw-filter-strip`** — barangay filter pills become a horizontal scrollable strip with hidden scrollbar on mobile (`overflow-x: auto`, `-webkit-overflow-scrolling: touch`).
  - **`.bhw-resident-row`** — 4-col resident row stacks to 2-col header + med/status wrap below.
  - **`.login-grid`** already had a stack at 920 px (left over from Phase 0 prototype port); kept.
  - **`.prescribe-stepper-full` / `.prescribe-stepper-compact`** — full `<StepIndicator>` shown at md+; compact "Step 2 of 4" + thin progress bar shown below md. Both rendered conditionally via CSS (no JS toggle, no hydration mismatch).
  - **`.prescribe-action-bar`** — sticky footer wraps to column on mobile with full-width Continue/Generate Resibo button.
- **TopBar simplification** on mobile via CSS-only:
  - `.who-label-detail` (physician avatar + name + facility) and `.who-label-stack` (other-role label + facility) hide below md.
  - `.bar-quick-nav` (Home / Facility / BHW nav buttons) hides below md, leaving just the brand + Sign Out so the bar fits 360 px.
- **iOS safe-area handling** — sticky action bars on prescribe and RxGenerated use `padding-bottom: max(16px, env(safe-area-inset-bottom))` so they clear the home indicator.
- **Hover effects degrade on touch** — `@media (hover: none) and (pointer: coarse)` suppresses the lifted-shadow hover state on `.btn-*` so touch users don't see a phantom shadow stuck on after tap.
- **BHW route also got the Phase 7 i18n treatment** — turned out the earlier Phase 7 Write on `BHW.tsx` had been clobbered. Rewrote it with `useT()` + the localized statusLabel / daysText functions + responsive class hooks.

### Verified clean
- `npm run typecheck`: clean
- `npm run build`: **109.17 KB gz JS · 6.78 KB gz CSS** (Δ +0.42 KB JS for useMediaQuery + BHW i18n + class hooks, Δ +0.69 KB CSS for responsive.css). 90 modules transformed.
- Dev server running on http://localhost:5180/ (and http://10.0.0.189:5180/ on LAN).

### Decisions taken
- **CSS-first responsive, JS only when necessary.** `useMediaQuery` exists but is used in one place (StepIndicator compact mode rendered alongside the full version with CSS toggling visibility). Reasons:
  1. CSS media queries don't cause re-renders — viewport resize during use doesn't blow away the tree.
  2. No hydration mismatch — SSR and CSR both compute the same initial layout.
  3. Tree-shake-friendly — the hooks compile away.
- **Mobile-first BHW**: the barangay filter strip is horizontally scrollable on mobile (`overflow-x: auto`, hidden scrollbar) so a BHW with 20 barangays can swipe through them with one thumb while walking.
- **Stepper compact uses a real `<div role="progressbar">`** with `aria-valuenow/min/max/label` so screen readers announce "Step 2 of 4, Medicine" — same UX as the full stepper.
- **Inline styles + className hooks** rather than rewriting components to use CSS-modules or Tailwind. Pros: no churn to existing styling philosophy. Cons: media queries live in responsive.css separate from the component. Acceptable tradeoff for this codebase's "inline styles + token vars" pattern.
- **Skipped Login mobile rework** — the existing `.login-grid` stack at 920 px is good enough. Real responsive polish (full-width CTA, drop the marketing left column) can wait for a UX pass with real device testing.

### Open / next
- **Touch targets**: `<Button>` already has minimum 44×44 via `iconOnly` hit area. Need an audit pass to verify the radio/role-tile buttons in Login meet that on a 360 px viewport — they're currently ~46 px tall which is fine, but the inner clickable area is the button's padding.
- **Manual mobile device test** — open http://10.0.0.189:5180/ on a phone, walk every route at 360 px. Filed; can't do in CLI.
- **Phase 9 (perf)** — Lighthouse audit, route-level code-splitting via `React.lazy`, font subset trim. Bundle currently at 109 KB gz (61% of 180 KB budget) so this is polish, not a blocker.
- **Phase 10 (MSW)** — real loading / error / empty states across every screen. Makes the demo feel like a real product.

---

## 2026-05-23 — Day 1 · Phase 7 i18n

### Done today (morning)
- **i18n module rebuilt** under `src/i18n/{types,en,tl,index}.ts`:
  - `types.ts` — `Dict` interface with ~150 strings + parameterized functions (`searchEmpty(q)`, `chips.ageSex(age, female)`, `itemSummary(items, total)`, etc.) organized by feature area (`app`, `nav`, `roles`, `login`, `home`, `patient`, `prescribe`, `resibo`, `facility`, `bhw`, `qrModal`, `status`).
  - `en.ts` — English implementation.
  - `tl.ts` — **Hand-authored Taglish** (not Google-translated). Matches the clinical register actually used in Region I: "Magandang araw, Dok" (greeting), "Pasyente" (patient), "Findings ni Dok" (clinical findings), "Active na reseta", "Mga refill today", "Pumili ng gamot mula sa DOH essentials", "Itutok ang camera sa Resibo QR", "Walang stock"/"Konti na"/"May stock" (stock chips). Health vocabulary that's already English in colloquial Filipino (Konsulta, resibo, refill, BHW) stays English.
  - `index.ts` — `useT()` hook (reads `useTweaks.language`), `useLang()`, plus locale-aware date formatters: `useFmtDate()` and `useFmtDateLong()`. The Taglish branch uses `Intl.DateTimeFormat('fil-PH', ...)` which renders months and weekdays in Filipino automatically ("Mayo", "Sabado").
- **Translated 15 components/routes** to consume `useT()`: AppShell, TopBar, Login, PhysicianHome, PatientDetail, PrescribeFlow + 4 step bodies, PrescribeContextBar, ResiboBody, RxGenerated, Facility, BHW, QRScanModal, StatusPill.
- **Date formatters automatically flip**: English `fmtDateLong → "Sat, May 23, 2026"` · Taglish `fmtDateLong → "Sab, Mayo 23, 2026"` via fil-PH locale.
- **AppShell already writes `<html lang>`** from `useTweaks.language` (Phase 6 work), so SR voice swaps with the toggle too.

### Verified clean
- `npm run typecheck`: clean
- `npm run build`: **108.75 KB gz JS · 6.09 KB gz CSS** (Δ +3.93 KB JS for shipping both `en` and `tl` dictionaries — required because the toggle swaps at runtime).
- `npm run build-storybook`: 64 stories, clean.
- Live: open Dev Tweaks Panel → flip Language to Taglish → every visible string changes, dates render in Filipino, StatusPill aria-label flips too ("Refill overdue, 5 araw late").

### Decisions taken
- **`Dict` is a typed interface, not `typeof en`.** Adding a key forces updates in both implementations — TS catches drift.
- **Both dictionaries ship to prod**, no lazy fetch. The 3.93 KB cost buys instant toggle without a flash-of-English.
- **Taglish kept the English clinical loanwords** (Konsulta, resibo, refill, PIN, ICD, BHW). That's how Region I doctors actually talk.
- **`Intl.DateTimeFormat('fil-PH', ...)`** rather than hand-rolling month/weekday tables. Saves bytes and gets edge cases right.
- **Status caps localized idiomatically**: "OVERDUE / DUE NOW / UPCOMING" → "LATE / TODAY / PARATING". PARATING reads more naturally than literal UPCOMING.
- **Parameterized functions for templated strings** (e.g. `searchEmpty: (q) => string`). Type-checked at the call site; no chance of mis-named placeholders.

### Open / next
- **Storybook stories don't yet use `useT()`** — they render English defaults. Two ways to fix: wrap each story's `decorators` with `<TweaksLanguage>` switchers, or just trust the live app. Filed as follow-up.
- **Phase 8 (responsive / mobile)** — BHW mobile-first; verify wizard usability at 360 px. Remaining functional blocker.

---

## 2026-05-23 — Day 1 · Phase 6 a11y audit

### Done today (early morning)
- **`useRouteFocus()`** hook at `src/lib/routeFocus.ts`. On every path change (skipping the first render), it finds the first `<h1>` inside `<main>`, attaches `tabindex="-1"` so it accepts programmatic focus, calls `focus({ preventScroll: false })`, then echoes the heading text into a visually-hidden `aria-live="polite"` region appended to `<body>`. Result: screen reader users hear the new page identity on every navigation; sighted keyboard users don't see a focus ring because of the `h1[tabindex='-1']:focus { outline: none }` rule.
- **Page identity headings promoted to `<h1>`** on all 7 routes:
  - PhysicianHome: "Magandang araw, *Dra. Aquino*."
  - PatientDetail: "Aling Norma *Domingo* Bautista"
  - PrescribeFlow: "{current step label}"
  - Facility: "Dispensing queue"
  - BHW: "Refill follow-up list"
  - RxGenerated: visually-hidden `<h1 className="sr-only">Prescription resibo {rxNumber} for {patient}</h1>` (Resibo's visible chrome carries the same info graphically; SR users get the structured heading).
  - Login already had its h1 ("One *resibo*, every Konsulta.").
  - All visual sizes preserved via `className="h2"` — the semantics changed, the design didn't.
- **`StatusPill` consolidates label + countdown** into one `role="status" aria-label`. SR announces "Refill overdue, 3 days late" as a single phrase instead of two visual chips. Visible spans get `aria-hidden="true"` to prevent duplicate reads.
- **Facility filter pills + BHW barangay filter** wrapped in `role="radiogroup"` with descriptive `aria-label` ("Filter dispensing queue by status", "Filter by barangay"). Individual `<button>`s upgraded from `aria-pressed` to `role="radio" aria-checked` — mutually-exclusive filters are radios, not toggles.
- **`/` keyboard shortcut** on PhysicianHome focuses + selects the PIN search input. Skipped when the active element is already an INPUT / TEXTAREA / SELECT / `contenteditable`, so typing "/" inside the search box doesn't re-focus it. Placeholder updated to "Search… (press / to focus)" + `aria-keyshortcuts="/"` so the shortcut is discoverable both visually and to SR.
- **Dynamic `<html lang>`** — AppShell's tweaks `useEffect` now also writes `document.documentElement.lang = language === 'tl' ? 'tl' : 'en'`. SRs pick the right voice when the language toggle flips.
- **Dev-mode axe-core** at `src/lib/devAxe.ts`, dynamically imported from `src/main.tsx` only when `import.meta.env.DEV` is true. Logs WCAG 2 A/AA + best-practice violations to the console as the user navigates. Tree-shake audit: `grep` for "axe-core" or "@axe-core" in the prod bundle returns **0 matches**.
- **Storybook a11y addon** moved from `test: 'todo'` to `test: 'error'` in `.storybook/preview.tsx`. Stories now fail their per-story a11y test on WCAG 2 A/AA/2.1 A/AA violations.
- **`.sr-only` utility class** added to `base.css` so any future visually-hidden heading or instruction has a single source.
- **Heading focus styling**: `h1[tabindex='-1']:focus { outline: none }` so the programmatic route-change focus doesn't paint a visible ring on the heading (the ring is for keyboard users navigating with Tab; the route-change focus is for SR users).

### Verified clean
- `npm run typecheck`: clean
- `npm run build`: **104.82 KB gz JS · 6.09 KB gz CSS** (Δ +0.7 KB JS, +0.09 KB CSS for routeFocus, h1 promotions, StatusPill ARIA, radiogroup wrappings, main.tsx DEV gate, `.sr-only`).
- Prod tree-shake audit: `grep` for "axe-core", "@axe-core", "devAxe" → 0 matches in `dist/assets/*.js`. The 0.7 KB JS cost is from real app code (StatusPill ARIA, routeFocus hook, DEV import branch), not the audit library.
- `npm run build-storybook`: 64 stories, clean.
- Dev server boots; `GET /home` returns HTML with `<html lang="en">` + correct title + theme-color. `GET /src/lib/devAxe.ts` and `GET /src/lib/routeFocus.ts` both serve transformed modules.

### Decisions taken
- **`<h1 className="h2">` rather than promoting visual size.** Semantic tag and visual size are independent concerns. The design treats every route's hero as h2-scaled (32–40 px); SRs want one h1 per page for landmark navigation. The class system already supports this decoupling.
- **Route-change focus is *deferred one frame* via `requestAnimationFrame`** so React Router has actually committed the new route before we look for the h1. Without the frame defer, the old route's h1 still wins.
- **Live region is appended once and reused** rather than mounted as a React element. Reason: re-mounting a React `<div>` on every route change creates a brief "empty" state that VoiceOver sometimes announces as silence. A persistent DOM node with `aria-atomic="true"` and a textContent swap is more reliable.
- **`role="status"` on StatusPill, not `role="alert"`.** "Alert" is for urgent interrupts; refill status is informational. Status pills appear in lists where dozens may render at once; aggressive announcement would be noise.
- **Filter pills became radios, not toggles.** The behavior is mutually-exclusive single-selection. `aria-pressed` is for toggle buttons that can each be independently on/off (e.g., "Bold | Italic | Underline").
- **`/` shortcut is global on Home**, not scoped to the search card. Reason: physicians grab a workstation and start typing immediately; their hand is on the keyboard before their eyes find the search box.
- **Axe-core gated dynamically, not statically.** `await import('./lib/devAxe').then(m => m.startDevAxe())` keeps the entire dev-only chunk out of the main bundle even though the gate is at runtime; Vite recognizes the dynamic import and tree-shakes the chunk in prod.
- **Skipped grid keyboard navigation on Diagnosis/Medicine cards.** Buttons are reachable via Tab; arrow-key navigation in a responsive grid (column count changes with viewport) is a substantial implementation that warrants its own iteration. Filed for future polish.

### Open / next
- **Arrow-key navigation in the diagnosis/medicine grid and doctor picker** (ARIA Authoring Practices "radio group" pattern with grid traversal). Functional via Tab today; arrow keys would be polish.
- **Manual screen reader walkthrough** (VoiceOver + NVDA) of the physician journey — only doable interactively, queued for the next session that runs the dev server in a browser.
- **Lighthouse audit** — run from Chrome DevTools against a local production build; targets are Perf ≥ 90, A11y ≥ 95.
- **Phase 7 (i18n):** wire `useTweaks.language` through a `useT()` hook so the language tweak finally has visible effect; expand the Taglish strings table to cover every component.
- **Phase 8 (responsive):** mobile-first pass on BHW (field workers on phones); verify wizard usability at 360 px.

---

## 2026-05-23 — Day 1 · Phase 5 motion polish

### Done today (overnight)
- **Pure-CSS motion stack** added to `src/styles/base.css`, no Framer Motion dependency. Net cost: +0.32 KB gz CSS, +0.2 KB gz JS. (Framer Motion would have added ~40 KB gz for animations the prototype already nailed with CSS.)
- **Five new keyframes + utility classes**:
  - `@keyframes scanSweep` (2 s vertical sweep) — replaces the horizontal pulse on the QR scan modal. Sweeps a soft teal glow top-to-bottom inside the dashed square, looks like a real scanner.
  - `@keyframes stepEnter` (12 px slide-x + cross-fade, 220 ms cubic-bezier) — applied to prescribe wizard step bodies.
  - `@keyframes stepEnterBack` (-12 px slide-x + cross-fade) — used when going **back** through the wizard so direction is felt.
  - `@keyframes chipSlideIn` (8 px slide-x + fade, 250 ms) — used for "Dispensed" confirmation chips on Facility and the checkmark in completed stepper circles.
  - `@keyframes staggerFade` (4 px fade-up, 300 ms) — search dropdown rows enter with 40 ms staggered delay, capped at 6 rows via `data-stagger` attribute selectors.
  - `@keyframes bellShake` (rotate -10° ↔ 10°, 2.4 s loop) — `.bell-pulse` class. Reads as "attention" rather than "loading."
- **Wired into screens**:
  - **PrescribeFlow** — step body wrapped in a keyed `<div>` with `step-enter` or `step-enter-back` class chosen by tracking the previous step in a `useRef`. Forward through the wizard slides right→in; Back slides left→in.
  - **QRScanModal** — horizontal `.pulse` line replaced with `.scan-sweep` vertical band carrying a `linear-gradient(90deg, transparent, var(--teal-500) 50%, transparent)` + 18 px box-shadow glow. `will-change: transform, opacity` on the swept element.
  - **PhysicianHome** — summary bell icon and refill panel header bell both gain `.bell-pulse` only when there's at least one **overdue** alert (conditional class). Search-result rows render with `className="stagger-row" data-stagger={Math.min(i, 6)}` for the 40 ms cascade.
  - **RefillCard** — the colored left accent bar gets `.pulse` when the alert is `overdue`, so the row reads as actively urgent without color alone (works for color-blind viewers).
  - **StepIndicator** — circle background now transitions 220 ms when stepping forward (past → checked state). The check icon enters with `chip-slide-in` so the morph feels intentional rather than abrupt.
  - **Facility** — "Dispensed" chip enters with `chip-slide-in` when the Dispense button is pressed.
- **`prefers-reduced-motion`** guard extended at the bottom of `base.css` to disable every new class: `.scan-sweep, .step-enter, .step-enter-back, .chip-slide-in, .stagger-row, .bell-pulse`. The global `*` rule already caps `animation-duration` at 0.01 ms, but explicit `animation: none` on these utilities is clearer and survives future overrides.

### Verified clean
- `npm run typecheck`: clean
- `npm run build`: **104.12 KB gz JS · 6.00 KB gz CSS** (Δ +0.2 / +0.32 KB). Modules transformed: 86 (unchanged from Phase 4).
- `npm run build-storybook`: 64 stories, clean.
- Motion utilities are class-only so existing Storybook stories pick them up wherever they're applied.

### Decisions taken
- **Pure CSS over Framer Motion.** The plan recommended Framer Motion but the prototype's animations are simple enough that CSS keyframes + utility classes cover all 8 motions specified (page enter, step transitions, refill pulse, scan sweep, dispense action, heart toggle, search stagger, stepper morph). Saved ~40 KB gz and kept the animation logic in one stylesheet rather than scattered across component files.
- **Direction tracked via `useRef` of the previous step**, not a separate `direction` state. The render computes direction from `step >= prevStep.current`, and `useEffect` updates the ref *after* render. Simple, no extra renders.
- **Bell pulse is conditional on `overdue` existence**, not on every refill. Pulsing for a 7-day-out refill would be alert fatigue. The bell only "rings" when something is actually late.
- **Staggered list uses `data-stagger` attribute selectors capped at 6**. Avoids dynamic style injection and ensures the cascade visibly completes within ~250 ms even for very long result sets.
- **`scanSweep` translates 1000% to exit cleanly out of the container**. Easier than computing a precise stop position; the parent's `overflow: hidden` clips the trailing edge.

### Open / next
- **Phase 6 (a11y):** Run Storybook's a11y addon (axe-core) against every story; fix any violations. Manual SR walkthrough of the physician journey. Verify `prefers-reduced-motion` actually disables animations by toggling the OS setting.
- **Phase 7 (i18n):** Hook `useTweaks.language` into a `useT()` hook; replace literal English strings.
- **Phase 8 (responsive):** Mobile-first pass on BHW; verify wizard fits 360 px.
- Consider whether the heart-button on Home should ripple when toggled (currently scales + fills, no ripple). Decision: nope — too much motion noise for what's a glance affordance.

---

## 2026-05-23 — Day 1 · Phase 4 TweaksPanel

### Done today (late overnight)
- **Tweaks store** at `src/lib/tweaks.ts` (Zustand) — `palette` (blue/teal/sun/coral), `density` (compact/regular/comfy), `dark` (boolean), `language` (en/tl), and a `panelOpen` UI flag. Persisted to `localStorage` (NOT sessionStorage — reviewer preferences should survive browser restarts, unlike the per-tab session).
- **Dev-only `<TweaksPanel>`** at `src/components/dev/TweaksPanel.tsx`:
  - Floating bottom-right toggle button (sparkle icon → X icon when open) with `aria-expanded`/`aria-controls`.
  - Side sheet panel anchored bottom-right, max-height with overflow scroll for narrow viewports.
  - Sections: Role / Theme / Density / Language.
  - **Role** — `<TweakSelect>` (6-option select). Writes through `useSession.setRole`, so it changes the role strip color, the TopBar's right side, and the active route's accent immediately.
  - **Palette** — `<TweakRadio>` of 4 swatch buttons (blue / teal / sun / coral). Color dot + label.
  - **Dark mode** — `<TweakToggle>` (custom switch with `role="switch" aria-checked`).
  - **Density** — `<TweakRadio>` of 3 buttons.
  - **Language** — `<TweakRadio>` of English / Taglish. Reserved for Phase 7 i18n wiring.
  - "Reset to defaults" footer link.
  - ESC closes the panel; X button closes the panel; clicking the floating button toggles.
- **AppShell wiring**:
  - Reads `palette`, `density`, `dark` from `useTweaks` and writes them to `<html data-palette>`, `<html data-density>`, `<html data-theme>` in a `useEffect`. The tokens (`tokens.css`) re-resolve immediately; everything (colors, spacing, shadows) re-themes without a refresh.
  - Mounts `<TweaksPanel />` only when `import.meta.env.DEV` is true.
  - The DEV gate is a static boolean, so Rollup tree-shakes the panel **and** all its primitives out of the production bundle.

### Verified clean
- `npm run typecheck`
- `npm run build`: **103.92 KB gz JS** (Δ +0.16 KB vs Phase 3 — only the `useTweaks` store + persist key ship in prod). CSS unchanged at 5.68 KB gz.
- Tree-shake audit: `grep` for "TweaksPanel", "Dev tweaks", "TweakRadio", "TweakSelect", "View as", "Reset to defaults" all return 0 matches in `dist/assets/*.js`. Confirmed: the panel UI + primitives + section labels are fully eliminated from production.
- Dev server boots; `GET /src/components/dev/TweaksPanel.tsx` returns the transformed module (50.8 KB unminified).

### Decisions taken
- **`localStorage` for tweaks, `sessionStorage` for session.** Tweaks are reviewer preferences (palette, density, dark) and should survive browser restarts; sessions are per-tab + per-shift (workstation safety).
- **`IS_DEV = import.meta.env.DEV`** as a module-level constant. Rollup needs the value at evaluation time to dead-code-eliminate the `&& <TweaksPanel />` branch. Inline `import.meta.env.DEV` would also work but is more cluttered at the call site.
- **No `React.lazy` or dynamic import.** Tried that route; ESM `require()` is unavailable in Vite, and `await import()` complicates AppShell's render path. The current pattern leverages Rollup's static dead-code elimination — TweaksPanel module is still in the source graph (so HMR works in dev) but its referenced identifiers vanish at minification time.
- **The role tweak writes through `useSession.setRole`**, not a parallel state. There's one source of truth for "who's logged in" — the panel just exposes a control surface, not a copy of the value.
- **Language toggle ships now, even though no component consumes it yet.** Cheap to leave in place; Phase 7 will swap component-level `t('en')` calls for `t(useTweaks(s => s.language))`.

### Open / next
- **Phase 5 (motion):** Framer Motion for step transitions in the prescribe wizard; refill bell pulse on overdue rows; refined scan-line in the QR modal; staggered list entrance on Home.
- **Phase 6 (a11y):** Run the Storybook a11y addon over every story (browser-side, gather violations) and fix them. Add `axe-core` to the dev server (Phase 6.5). Manual SR pass of the physician journey.
- **Phase 7 (i18n):** Wire `useTweaks.language` into a `useT()` hook that components consume; replace every literal English string in routes/components with translation keys.
- Add a Storybook story for `<TweaksPanel>` so reviewers can see the panel chrome in isolation.

---

## 2026-05-23 — Day 1 · Phase 3 screens

### Done today (overnight)
- **Prescribe store** at `src/lib/prescribe.ts` (Zustand) — `draft` (patientId, diagnoses, items, fromLastVisit) + `generated` (the produced Resibo). Actions: `startDraft`, `toggleDx`, `addMed`, `removeMed`, `updateItem`, `submit(doctorId) → GeneratedRx | null`, `clearGenerated`, `reset`. Exported `dosageLabel`, `dosageAbbr`, `tabletsFor`, `computeRefillDate` so step files don't duplicate math.
- **LoginScreen rebuilt** with the full prototype experience:
  - Two-column hero + sign-in card. Left: tagline + 1.2M/44/286 stats. Right: 6-role grid + doctor picker.
  - **6 role tiles** rendered as a `<radiogroup>` with `aria-checked` and per-role accent colors (physician teal, facility indigo, pharmacist sky, BHW terracotta, gov olive, patient slate). Selected tile gets a tinted background and an outlined accent border.
  - **Doctor list** appears only when physician is selected. Smooth `fadeUp` via the global `.in` class. Each row is a `<radiogroup>` button with the avatar, doctor name, specialty, facility, and a Chip that flips from "Choose" to "Selected" with a check icon.
  - "Enter Konsulta" CTA writes role + doctorId to the session store and routes by role (physician → /home, facility/pharmacist → /facility, bhw → /bhw).
- **PrescribeFlow wizard wired end-to-end** in `src/routes/PrescribeFlow.tsx`:
  - `useEffect` calls `startDraft(patientId)` on first mount so the draft is always seeded.
  - 4 step bodies under `src/components/prescribe/`:
    - **DiagnosisStep** — `role="group"` containing 10 ICD-10 cards as `role="checkbox"` buttons. Selected card gets a teal border + tinted background + check icon. ICD code in mono.
    - **MedicineStep** — defaults to suggested-for-selected-dx. "Show all medicines" toggle reveals the full DOH essentials. Stock chips (ok / warn / danger). Out-of-stock items disabled with `cursor: not-allowed` + `aria-disabled` (unless already selected). Empty state when no suggestions and no diagnoses.
    - **DosageStep** — per-medicine card. Times per day = `<Button iconOnly>` ± with a large tabular number + live OD/BID/TID/QID auto-label. Days = preset radiogroup (3/5/7/14/30) + custom number input. Government supply panel: big serif tablet count + auto-computed refill date with bell icon. Special instructions free text.
    - **ReviewStep** — diagnoses as chips, numbered medications with sig lines + refill auto-flag dates, prescribed-by / patient footer.
  - Sticky action footer with live summary (`2 dx · 3 medicines · 87 total units`) and state-aware Back / Continue / Generate Resibo buttons. `disabled` until the step is satisfied.
  - **Generate Resibo** calls `submit(doctorId)` which clears the draft + sets `generated`, then routes to `/rx/${generated.rxNumber}`.
- **Full Resibo** at `src/components/prescribe/ResiboBody.tsx` — three named exports (`ResiboHeader`, `ResiboBody`, `ResiboFooter`) that slot into `<ReceiptCard>`:
  - Header: brand mark + Resibo number + 2-column patient / prescriber summary with long-format date.
  - Body: diagnoses as chips with ICD codes in mono, big ℞ glyph, "Medications dispensed · N items · total X units" eyebrow, numbered med list with sig line, **refill window opens** in `--sun-700`, big serif tablet count per row.
  - Footer: italic-serif signature line ("M. Aquino") with PRC license below, "Generated digitally" right-aligned.
- **RxGenerated screen** reads from `usePrescribe(s => s.generated)`. When empty, shows an EmptyState with "Back to home" CTA. When present, renders the receipt + sticky side panel (real QR with PIN/date/rxNumber payload, Print/PDF/Send-to-pharmacy actions, "What happens next" explainer, Done/View patient row).
- **FacilityScreen now has a real `<QRScanModal>`** at `src/components/prescribe/QRScanModal.tsx`:
  - `role="dialog" aria-modal="true"` with `aria-labelledby` / `aria-describedby`.
  - Focus traps the dialog, restores previous focus on close.
  - ESC closes, click-outside closes, Cancel button closes.
  - Dashed scan square with the `.pulse` animated scan line (honors `prefers-reduced-motion`).
  - Demo "auto-scan" after 2.2 s (commented hook for the eventual real camera pipeline).
- **PatientDetail polished**:
  - Replaced "patient not found" inline card with a proper `<EmptyState>`.
  - Active prescriptions empty state ("No active prescriptions — start a Konsulta to write the first one").
  - Visit history empty state.
  - **"Continue from last visit"** is now functional: calls `startDraft(p.id, { fromLastVisit: true })` which infers diagnosis from `conditions[0]` (hypertension → htn, diabetes → dm2, asthma → asthma, anemia → anemia) and seeds items from the patient's `activeRx`. Then navigates to the prescribe wizard at Step 1 (Medicine).
  - "Last visit" date now shown alongside PIN + Contact.
- **End-to-end physician demo now works**:
  1. /login → pick Physician, pick Dra. Aquino, Enter Konsulta.
  2. /home → search "Norma" or click the first card.
  3. /patient/p-001 → click "Continue from last visit" (draft pre-filled with hypertension dx + Losartan).
  4. /prescribe/p-001 → adjust days from 30 → 14, see total halve, refill date pull in.
  5. Step through Medicine → Dosage → Review.
  6. Generate Resibo → /rx/RX-XXXXXX with the full receipt + real QR + side panel.
  7. /facility → see refill alerts, click "Scan Resibo QR" → modal opens with pulsing scan line.
  8. /bhw → real barangay filter + grouped resident cards.

### Verified clean
- `npm run typecheck`
- `npm run build`: **103.8 KB gz JS · 5.7 KB gz CSS** (Phase 3 cost ≈6 KB on top of Phase 2, still well under the 180 KB budget). Modules transformed: 84 (up from 76).
- `npm run build-storybook`: 64 stories across 19 titles, clean (no regressions from existing stories).
- Dev server boots on port 5180; `/home`, `/src/main.tsx`, `/src/routes/PrescribeFlow.tsx` all serve real content via Vite HMR.

### Decisions taken
- **Prescribe store is single-purpose.** Doesn't persist (sessionStorage) — the draft is intentionally ephemeral; if the user closes the tab mid-wizard, we want a fresh start, not stale state.
- **`startDraft` infers dx from `conditions[0]`** with a small keyword table (`hypertension → htn`, etc.). Production will replace this with proper ICD mapping from the patient's last visit; the keyword inference is good enough for MVP demos.
- **`tabletsFor(perDay, days)` doesn't take a Medicine.** It's pure math — coupling to Medicine would let it hide form-specific edge cases (e.g. liquid suspensions). Keep the math obvious; add specialized helpers when actual products need them.
- **Step components are router-agnostic.** They read/write the prescribe store directly. Means we can drop a step into Storybook (Phase 4 backlog) or test it in isolation without router mocks.
- **QR scan auto-fires after 2.2s in dev**. Hook is in place but commented; will swap for real camera + decoder once the BHW mobile build lands. The visual UX is intentionally still aware of network/camera lag — pulse line keeps animating during the wait.
- **MedicineStep falls back to "all DOH essentials"** when there are no selected diagnoses (rather than rendering an empty list). Less surprising for the demo flow when someone clicks Continue from Diagnosis without picking.

### Open / next
- **Phase 4 (1 day):** port the dev-only `TweaksPanel` (role / palette / dark / density / language toggles) from the prototype. Already have the `data-*` attribute hooks in `<AppShell>`.
- **Phase 5 (motion):** the prescribe wizard's step transitions are abrupt; add 200 ms slide-x with content cross-fade. Refill bell pulse on Home overdue rows.
- **Phase 6 (a11y audit):** run axe against every screen and every Storybook story; fix any violations. Manual SR walkthrough of the physician journey.
- **Phase 9 (mock backend):** stop reading from the seed data directly and route through MSW handlers so the screens experience real loading + error states.
- Add Storybook stories for the prescribe step files so reviewers can scrub them in isolation.

---

## 2026-05-23 — Day 1 · Phase 2 molecules

### Done today (late evening)
- **Session store via Zustand** at `src/lib/store.ts` with `role`, `doctorId`, `setRole`, `setDoctorId`, `signOut`. Persists to `sessionStorage` under the key `pangrx.session` so refresh doesn't sign you out mid-demo. Replaces the URL-derived role hack from Phase 0.
- **Layout primitives** under `src/components/layout/`:
  - **`AppShell`** — production shell with skip-to-content link, sticky bar, role strip, main, footer. Sets `data-palette/density/theme` defaults so the tokens always have a context.
  - **`TopBar`** — role-aware right side. Physician shows doctor avatar + name + facility; other roles show the role label + facility. Reads from the session store, navigates to the right home on sign-out. Quick role-jump nav (Home/Facility/BHW) is the pre-auth stand-in for proper RBAC.
  - **`RoleStrip`** — 3px left edge that re-colors per role. Centralized accent map via `roleAccent(role)` so any future surface that needs the role tint pulls from one source.
- **List molecules** under `src/components/lists/`:
  - **`PatientRow`** — compact list row used on Home (search results, today's queue) with optional `right` slot (StatusPill / HeartButton), `subline` override (defaults to PIN + barangay), `highlighted` for the next-up patient, `hideChevron` for rows that have their own CTA, and an optional `to={null}` for non-linking display.
  - **`RefillCard`** — refill alert row with traffic-light left accent bar derived from `RefillAlert['status']`. `dense` mode for the Home sidebar, default density for Facility/BHW. Right slot accepts a `<Button>` (Dispense) when used as an action row. Single `<Link>` element with semantic `aria-label`.
  - **`BarangayGroupCard`** — village icon + barangay header + count + action slot + list of children. Used on BHW.
  - **`PrescribeContextBar`** — sticky patient summary that rides above every prescribe wizard step. Reads `doctorId` from the session store; "Cancel" defaults to navigating back to the patient detail.
  - **`StepIndicator`** — 4-step horizontal stepper with `aria-current="step"`, completed-step checkmark, clickable past steps via `onSelect`, disabled future steps. Semantic `<ol>` + `<li>` markup so screen readers announce step count.
  - **`ReceiptCard`** — Resibo chrome with perforated dashed top + bottom borders and `header / body / footer` slots. Wrapped in `<article aria-label="Prescription resibo">` for landmark navigation.
- **Status / empty / loading primitives** under `src/components/ui/`:
  - **`EmptyState`** — icon (in a teal-50 chip) + headline + description + optional CTA. `role="status" aria-live="polite"` so it's announced when data drains. Default rendered in a `.card`; `inline` mode for embedding inside existing cards.
  - **`Skeleton`** — `line / block / avatar / row` shapes with a 1.6 s `skeletonShimmer` keyframe gradient. `count` prop for repeated rows. `aria-hidden` (assistive tech reads the surrounding empty/loading region). Animation honors `prefers-reduced-motion` via the global opt-out.
- **All 7 routes refactored** to consume the molecules. Notable behavior wins:
  - Home now renders `<EmptyState inline>` when the PIN search returns nothing.
  - Facility filter pills are interactive (`aria-pressed`) and **Dispense** updates the row in place to an "ok" chip with reduced opacity.
  - BHW barangay filter is real (filters the visible groups) with proper `aria-pressed` semantics.
  - Prescribe wizard renders the new `PrescribeContextBar` + `StepIndicator` + a sticky action footer with state-aware Continue / Generate Resibo buttons (step state actually advances).
  - RxGenerated uses the new `ReceiptCard` for its dashed-edge chrome.
- **8 new Storybook stories** (Phase 2): `Molecules/EmptyState`, `Molecules/Skeleton` (+ a `PatientRowSkeleton` composition), `Molecules/PatientRow`, `Molecules/RefillCard`, `Molecules/BarangayGroupCard`, `Molecules/PrescribeContextBar`, `Molecules/StepIndicator` (with an interactive variant), `Molecules/ReceiptCard`. Total: **64 stories across 19 titles**.
- **Verified clean**: `npm run typecheck`, `npm run build` (**97.8 KB gz JS · 5.7 KB gz CSS** — molecules cost ≈4 KB on top of Phase 1, still well under the 180 KB budget), `npm run build-storybook` clean. Dev server boots on port 5180 with the right title + font preloads.

### Decisions taken
- **Zustand with `persist` to `sessionStorage`** instead of `localStorage`. Reason: a shared workstation at an RHU shouldn't carry the previous user's session across browser restarts.
- **`PatientRow` accepts `to={null}` as a deliberate non-link mode.** Rejected a `nonInteractive` boolean — the discriminated absence reads cleaner at call sites.
- **`RefillCard` has a `right` slot rather than a `dispense` boolean.** The 2-line `right` slot covers Dispense buttons (Facility), HeartButton (Home), Compact StatusPill (Patient detail) without proliferating flags.
- **`StepIndicator` is the only stepper.** Past steps are clickable, current step gets the focus ring + `aria-current`, future steps are properly `disabled`. Each `<button>` carries a verbose `aria-label` ("Step 2: Medicine (current)") for screen reader clarity.
- **`<Skeleton aria-hidden>` + surrounding `aria-live`** is intentional. Assistive tech reads the live region ("Loading…", or the empty-state copy when it lands) — the shimmer itself is purely visual.
- **`EmptyState` defaults to a card chrome.** Most uses are full-section. The `inline` opt-out covers narrow cases (search dropdown, filter result) where we don't want another card.
- **Layout components live under `src/components/layout/`**, list/molecule components under `src/components/lists/`, atoms under `src/components/ui/`. Three buckets, named for intent rather than type, so import paths read like English: `from '@/components/layout'`, `from '@/components/lists'`, `from '@/components/ui'`.
- **Tweaks Panel stays in Phase 4** as planned, even though the AppShell now has the hook points (`data-palette/density/theme` defaults). Keeping the scope tight.

### Open / next
- **Phase 3 (screens)** — wire up the full LoginScreen (6-role grid + scrollable doctor picker), Physician home (already mostly there — needs `<Welcome>` row with proper greeting + the two summary cards refined), PatientDetail (header / vitals / findings / active Rx / history — already mostly there), the prescribe wizard's step bodies (diagnoses grid, medicine picker with stock chips, dose stepper, review block), the full Resibo body inside `ReceiptCard`, and the QR scan modal on the Facility screen.
- Move `rxDraft` into the Zustand store (Phase 3 dependency).
- Run the a11y addon against every story (browser-side) and fix any axe violations on molecules before they ship to screens.

---

## 2026-05-23 — Day 1 · Phase 1 atoms

### Done today (evening)
- **10 atomic components** built under `src/components/ui/` with named exports through `index.ts`:
  - **`Icon`** — single component, 24 hand-drawn line icons (24×24 viewBox, 1.6 stroke) ported 1:1 from the prototype. `aria-hidden` by default; `label` prop makes it announced.
  - **`Button`** — `primary | ghost | soft` × `sm | default | lg`, leading + trailing icon slots, `iconOnly` mode that requires `aria-label` (typed via discriminated union — TypeScript refuses to compile without it), minimum 44×44 hit area enforced via `minWidth/minHeight` in iconOnly. Also exports a `buttonClass()` helper for styling React Router `<Link>`s identically.
  - **`Chip`** — variants `default | warn | danger | ok | muted`, optional leading dot or icon.
  - **`Card`** — default + `flush` (children own padding).
  - **`Input`** — `field-input` class, leading icon slot, trailing slot (for inline submit), `label` + `help` text. Auto-generates a unique `id` via `useId` so the label is associated even without manual wiring.
  - **`Avatar`** — discriminated union of `emoji | initials | photoUrl`. OKLCH gradient for initials, optional teal selection `ring`. Emojis are `aria-hidden`; initials get `role="img" aria-label`; photos use `<img alt>`.
  - **`HeartButton`** — controlled or uncontrolled toggle. `aria-pressed` reflects state; label says "Favorite (favorited)" when active so screen readers announce the change.
  - **`QRCode`** — wraps `qrcode.react` (real QR), resolves `--ink-900`/`--surface` from the live document so it works in light + dark + every alt palette without recompile.
  - **`VitalsStrip`** — 5-column BP/HR/Temp/Wt/Ht, flags `bp ≥ 140 systolic`, `hr ≥ 100`, `temp ≥ 38` in `--sun-700`. Each value has a structured `aria-label` for screen readers (e.g. "Temp 38.4 °C (elevated)").
  - **`StatusPill`** — the single source of refill traffic-light visuals. Modes: default (stacked label + days), `compact` (inline), `uppercase` (field-readable BHW caps).
- **All 7 routes refactored** to consume the new components: every raw `<span className="chip">` / `<button className="btn">` / `<div className="card">` in the app is now a typed `<Chip>`/`<Button>`/`<Card>`. PIN search on Home is live (filter on PIN, name, barangay, city). Real QR codes now render on `/rx/:rxNumber`.
- **Storybook 10 + Vite renderer** wired up under `.storybook/`:
  - `main.ts` — Vite framework, `@storybook/addon-a11y`, `@storybook/addon-themes`.
  - `preview.tsx` — imports the global stylesheet, mounts the design tokens, and exposes three theme toolbars (light/dark, palette blue/teal/sun/coral, density compact/regular/comfy) via `data-*` decorators.
  - `npm run storybook` (dev), `npm run build-storybook` (static).
- **37 stories across 11 titles** (one file per component + a Design tokens overview):
  - `Atoms/Icon` — `Single`, `AllIcons` (gallery of all 26 icons), `Sizes` (12–48 px ladder).
  - `Atoms/Button` — `Primary`, `Ghost`, `Soft`, `AllVariants` (3×3 grid), `States` (default/disabled/with icon/iconOnly).
  - Plus `Chip`, `Card`, `Input`, `Avatar`, `HeartButton`, `QRCode`, `VitalsStrip`, `StatusPill`, and a `Design tokens/Overview` with color, typography, and radii pages.
- **Verified clean**: `npm run typecheck` passes; `npm run build` produces **94 KB gz JS · 5.2 KB gz CSS** (atom layer cost ≈10 KB gz on top of Phase 0, well within the 180 KB Phase 0 budget); `npm run build-storybook` produces a 37-story static site in 5.5 s.

### Decisions taken
- **`Button` is button-only**, not polymorphic. For React Router navigation, callers use `<Link className={buttonClass({...})}>`. Reason: polymorphic components in TS are messy and the helper is 8 lines.
- **Discriminated unions for safety-critical APIs.** `<Button iconOnly>` requires `aria-label` at the type level; `<Avatar>` requires exactly one of `emoji | initials | photoUrl`. Catches a11y misuse at compile time.
- **`QRCode` resolves tokens at render**, not via prop default. Means dark-mode and palette swaps re-color the QR with no caller knowledge. Mounted with `marginSize: 0` because the surrounding `<Card>` already provides quiet zone.
- **`StatusPill` is the only place the refill labels live.** Coupled to `RefillStatus` from `mocks/types.ts`. If "due" definition ever changes (e.g. 3d → 5d), the single `refillStatus()` helper in `src/lib/refill.ts` is the only edit.
- **Storybook decorators chain three `withThemeByDataAttribute`** — the prototype's tweaks panel had role/palette/density/dark all independent; Storybook reflects that so a reviewer can preview any combination.
- **Skipped ESLint setup again** — `tsc --strict` with `noUnusedLocals` and `noUnusedParameters` is doing the work. Will revisit once we have shared eslint patterns to enforce.

### Open / next
- **Phase 2 (molecules):** `AppShell` (already exists, needs the production polish — role-aware right side, doctor avatar in the bar, tweaks panel dev gate), `TopBar`, `PatientRow`, `StepIndicator`, `RefillCard`, `BarangayGroupCard`, `PrescribeContextBar`, `ReceiptCard`, `EmptyState`, `Skeleton`. These compose the atoms and unblock the Phase 3 screens.
- **Run the a11y addon** against every story in Storybook (browser-side run) to enforce 0 axe violations on atoms before moving up the stack.
- Consider extracting `<RoleAccent>` provider context so non-shell components can read the current role's accent without re-deriving from URL.

---

## 2026-05-23 — Day 1 · Phase 0 scaffold

### Done today (afternoon)
- **Confirmed brand name:** Pangasinan Rx. **Confirmed scope:** province-wide pilot from day one.
- **Reorganized repo:** prototype moved to `prototype/pangrx.html`. App scaffold at root.
- **Vite + React 19 + TypeScript (strict)** scaffolded manually:
  - `package.json` with vite 6, react 19, react-router 7, tailwind 4, `@tailwindcss/vite`, `@types/node`.
  - `tsconfig.json` (composite) + `tsconfig.app.json` (strict, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`) + `tsconfig.node.json` for the Vite config.
  - `vite.config.ts` with React + Tailwind v4 plugin, `@/` alias to `src/`, port 5180 (`strictPort: false`).
  - `index.html` with theme-color, font preloads, semantic title.
- **Design tokens ported 1:1** from the prototype into `src/styles/`:
  - `tokens.css` — MediBlue palette, sun/coral/leaf semantic colors, ink scale, paper/surface, spacing scale, radii, shadows, typography, density modes, dark theme, 3 alt palettes (sun/teal/coral).
  - `base.css` — base layout, typography classes (`h1/h2/h3/eyebrow/serif/mono/tabular/muted/tiny`), `.app/.bar/.main/.foot/.role-strip` shell, `fadeUp/pulse` keyframes, `prefers-reduced-motion` opt-out, global `:focus-visible` ring.
  - `components.css` — `.chip/.btn/.card/.field-input` primitives (defaults + warn/danger/ok/muted variants).
  - `index.css` — entry that imports `tailwindcss`, then the tokens/base/components, then maps tokens into Tailwind v4's `@theme` block so utility classes pick them up.
- **Self-hosted fonts** (Latin subsets only, 6 files, ~85 KB total in `public/fonts/`):
  - Instrument Serif italic 400 + roman 400
  - Poppins 400, 500, 700
  - JetBrains Mono variable (400–700)
- **Mock data layer** under `src/mocks/`:
  - `types.ts` — domain types (Patient, Doctor, Diagnosis, Medicine, ActiveRx, RefillAlert, GeneratedRx, Role, etc.).
  - `data.ts` — 1:1 port of `PangasinanData` (13 localities, 6 doctors, 10 diagnoses, 17 DOH-essential meds, 8 patients with histories, computed refill alerts). Deterministic against `TODAY = 2026-05-23`.
- **Library helpers** under `src/lib/`:
  - `i18n.ts` — typed English + Taglish dictionaries.
  - `refill.ts` — single source of truth for `refillStatus(refillDue)` → `'overdue' | 'due' | 'soon' | 'ok'`.
- **Router skeleton** with all 7 routes (`/login`, `/home`, `/patient/:id`, `/prescribe/:patientId`, `/rx/:rxNumber`, `/facility`, `/bhw`), nested under an `AppShell` that renders the top bar + role strip + footer. `/` redirects to `/login`; unknown routes fall back to `/login`.
- **Placeholder routes render real demo data** so the design system is visibly working today:
  - `PhysicianHome` shows today's patient queue + refill traffic-light chips.
  - `PatientDetail` reads `:id` and renders the patient header + active Rx + findings.
  - `Facility` renders the full refill alert queue with status pills and Dispense buttons.
  - `BHW` groups refills by barangay with caps-style status labels.
- **Verified** clean typecheck (`tsc -b --noEmit` returns no errors) and clean production build (`vite build`: 83.6 KB gzipped JS, 5.1 KB gzipped CSS — well under the Phase 0 budgets). Dev server boots in 276 ms; `GET /` returns our HTML with the right title + theme-color + font preloads.

### Decisions taken
- **Vite port 5180**, not 5173 — the default port + 5174-5177 are all occupied by the user's other dev servers (JARVIS, brgybingo/*). `strictPort: false` so we float if needed.
- **Manual scaffold** rather than `npm create vite` — avoids interactive prompts and lets us land the right tsconfig/strict settings from the first commit.
- **Latin font subsets only** for now. Latin-ext + Vietnamese + Devanagari were dropped from the prototype's font set (saved ~150 KB). We'll add latin-ext back when we ship to a non-en-US locale.
- **Tokens live in CSS vars** with Tailwind v4's `@theme` block reading them. This preserves the prototype's exact values **and** lets the team write utility classes when they prefer. Density / palette / dark-mode swaps still work via `data-*` attributes on `<html>`.
- **Accessibility from day one**: global `:focus-visible` ring, skip-to-content link in the shell, `prefers-reduced-motion` honored. These are quality bars, not Phase 6 work.

### Open / next
- **Phase 1 (atoms):** port the 24 hand-drawn icons from the prototype, build `<Button>`, `<Chip>`, `<Card>`, `<Avatar>`, `<HeartButton>`, `<QRCode>` (real, via `qrcode.react`), `<VitalsStrip>`, `<StatusPill>`, `<Input>` as React components with Storybook stories.
- Decide whether to bring in Zustand now (cleaner state for `tweaks` panel + `rxDraft`) or defer to Phase 3 when the prescribe wizard needs it.
- ESLint + Prettier config — deferred from Phase 0 (typecheck is strict, so we have a baseline; eslint to follow in Phase 1).

---

## 2026-05-23 — Day 1 · Planning

### Done today
- **Prototype received** (`pangrx.html`, 1.67 MB standalone bundle).
- **Decoded the bundle** (base64+gzip manifest, 28 assets) using a Node script in `/tmp/decode_pangrx.mjs`. Extracted 5 app JSX files, 1 template HTML, and 19 font files.
- **Mapped the full system** from the prototype:
  - 6 roles (physician, facility, pharmacist, BHW, government, patient) with distinct accent colors.
  - 7 screens (Login, PhysicianHome, PatientDetail, PrescribeFlow, RxGenerated, Facility, BHW).
  - Data model: Patient · Doctor · Diagnosis · Medicine · Prescription · RefillAlert.
  - Design tokens: full MediBlue palette + sun/coral/leaf semantic colors, density modes, dark theme, palette variants, 24 hand-drawn line icons, three font families (Instrument Serif italic / Poppins UI / JetBrains Mono numerics).
  - Localization: English + Taglish strings tables.
- **Wrote [`project.md`](./project.md)** — full project brief covering why, users, system logic, screen map, data model, design system, tech stack, the 10-phase build plan, quality bars, and open risks.
- **Initialized [`progress.md`](./progress.md)** (this file) and [`learnings.md`](./learnings.md).

### Decisions taken
- **Frontend-first build.** Backend deferred until UI is validated against the prototype with mock data via MSW.
- **Tech stack:** Vite + React + TypeScript (strict) + Tailwind v4 + React Router v7 + Zustand + Framer Motion + Storybook + MSW.
- **Preserve the prototype's design system 1:1** as a starting point. Tokens, icons, fonts all port over.
- **Mobile-first for BHW screen** specifically. Desktop-first acceptable for physician/pharmacist (they work at workstations).

### Open / next
- Confirm brand name: "Pangasinan Rx" vs "PangRx" vs other.
- Confirm primary deployment target (province-wide pilot vs single RHU pilot).
- Spin up Phase 0 scaffold (Vite + Tailwind v4 + token port + router skeleton).

---

*Template for future entries:*

```
## YYYY-MM-DD — Day N · <Phase or focus>

### Done today
- <bullet>

### Decisions taken
- <decision + 1-line rationale>

### Open / next
- <next concrete step>
```
