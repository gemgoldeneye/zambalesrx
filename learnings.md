# Learnings & Milestones

> Captures **breakthroughs**, **non-obvious insights**, and **completed milestones**.
> Distinct from `progress.md` (daily log) and `project.md` (the plan).
> An entry belongs here if you'd want it explained to a teammate joining in Month 3.

---

## 2026-05-23 · Milestone — Phase 8 responsive: CSS-first, BHW mobile-ready, +1.1 KB total

**What:** Mobile-first responsive layout across all 7 screens via component-tagged CSS classes in `responsive.css` + a small `useMediaQuery` hook for the one screen where layout changes in JS (PrescribeFlow stepper). BHW's barangay filter became a horizontal scroll strip, the dispensing queue stacks vertically with full-width Dispense buttons, and the prescribe wizard collapses to a compact progress bar below 768 px. Bundle delta: **+0.42 KB JS, +0.69 KB CSS**.

**Why this matters:** A Konsulta Network pilot starts with BHWs walking houses with phones. If the BHW screen doesn't work at 360 px wide, the product doesn't ship. The CSS-first approach (with one tiny JS escape hatch) means no hydration mismatch, no re-renders on resize, and no library cost — three things that would have followed a `<MediaQuery>` component pattern.

**Non-obvious design choices worth keeping:**
- **CSS media queries before JS hooks.** The hook exists, gets used in exactly one place (PrescribeFlow's full-stepper-vs-compact-stepper render). Everything else is class-based. Reasons: no re-renders on resize, no hydration mismatch, tree-shakable.
- **The compact stepper is real, not just a visual collapse.** It uses `<div role="progressbar" aria-valuenow="2" aria-valuemax="4" aria-label="Medicine">` so screen readers announce "Step 2 of 4, Medicine" — same affordance as the full stepper. The full stepper is hidden via CSS on mobile; the compact stepper is hidden on desktop. Both exist in the DOM; CSS toggles `display`.
- **BHW filter is horizontally scrollable on mobile with hidden scrollbar.** A BHW with 20 barangays needs to swipe through them one-handed. Hidden scrollbar (`scrollbar-width: none` + `-webkit-overflow-scrolling: touch`) feels native; visible scrollbar would feel like a desktop accident.
- **iOS safe-area inset on sticky bars.** `padding-bottom: max(16px, env(safe-area-inset-bottom))`. Without this, the home indicator overlaps the Continue button on iPhone X+. Tiny win, big quality signal.
- **`@media (hover: none) and (pointer: coarse)` cancels hover shadows.** On a touch device, the hover state sticks after tap, leaving a phantom shadow until the next interaction. Disable it for touch.
- **Component classes own one breakpoint behavior each.** `.stack-lg` only stacks at lg; `.stack-md` only at md; `.facility-row` reflows at md; `.bhw-resident-row` reflows at md. No magic combinator classes that try to do everything — each class is named after what it owns.

## 2026-05-23 · Milestone — Phase 7 i18n: hand-authored Taglish, fil-PH dates, every screen flips

**What:** Rebuilt the i18n module around a typed `Dict` interface with ~150 strings + parameterized functions, hand-authored Taglish, hooked into a `useT()` hook that reads `useTweaks.language`. Date formatters use `Intl.DateTimeFormat('fil-PH', …)` so weekdays and months auto-translate. Bundle at **108.75 KB gz JS** (+3.93 KB for both dictionaries shipping). The language toggle in the Dev Tweaks Panel now actually changes every visible string on every route.

**Why this matters:** Taglish isn't a translation; it's a register. The prototype already understood this: "Findings ni Dok" reads naturally because that's how clinicians and patients speak together in Region I. A literal Tagalog UI ("Mga natuklasan ng manggagamot") would feel like a textbook, not a clinic. The dictionary captures the actual idiom the Konsulta network uses, which is the difference between "this looks Filipino" and "this is for us."

**Non-obvious design choices worth keeping:**
- **`Dict` is a typed interface, not `typeof en`.** Otherwise `tl` strings can't satisfy the literal types `typeof en` derives. Interface decoupling means adding a key forces updates in both implementations.
- **Both dictionaries ship to prod, no lazy fetch.** The 3.93 KB cost buys instant language toggle. Lazy fetch would flash English on the first switch.
- **Health vocabulary stays English** — Konsulta, resibo, refill, BHW, PIN, ICD. That's how Filipino clinicians and patients actually speak.
- **`Intl.DateTimeFormat('fil-PH', ...)`** beats a hand-rolled month/weekday table. Gets "Sabado, Mayo 23, 2026" right, costs zero bytes.
- **Status caps differ idiomatically**: "OVERDUE / DUE NOW / UPCOMING" → "LATE / TODAY / PARATING". PARATING ("coming") reads more naturally than UPCOMING.
- **Parameterized functions** (e.g. `searchEmpty: (q: string) => string`) over placeholder strings (`"{q}"`). Type-checked at the call site.
- **`useFmtDate()` is a hook, not a pure helper.** It closes over `useTweaks.language`. Pure helpers would force language to thread through every prop.

## 2026-05-23 · Milestone — Phase 6 a11y audit: route focus, SR-correct headings, dev axe-core

**What:** Real route-change focus management with a live region announcement, every page hero promoted to `<h1>` (visual size preserved), StatusPill compressed into a single spoken phrase, filter pills upgraded from toggles to proper radio groups, `/` keyboard shortcut on Home, dynamic `<html lang>`, dev-mode axe-core in the console. Production at **104.82 KB gz JS** (+0.7 KB cost is real app code, not the audit library — axe is fully tree-shaken).

**Why this matters:** Healthcare UIs are used by clinicians who may have accessibility needs themselves (eye strain, RSI, low vision) and by patients who definitely do. Getting the heading semantics, focus order, and SR announcements right is not optional — it's the difference between "the system works for me" and "the system works for whoever happens to be holding the mouse." The 0.7 KB cost is among the cheapest accessibility wins per byte in the codebase.

**Non-obvious design choices worth keeping:**
- **`<h1 className="h2">` decouples semantics from visuals.** The design wants every route hero to render at the h2 visual size. The DOM wants exactly one `<h1>` per page for landmark nav. We get both by separating the tag from the class.
- **Route-change focus deferred via `requestAnimationFrame`.** React Router commits the new route in the same render tick, but the DOM hasn't reflected it yet when our effect first runs. One rAF later, the new h1 is queryable. Skip the rAF and you focus the old page's heading.
- **Visually-hidden live region is a persistent DOM node**, not a React-mounted component. Re-mounting a `<div role="status">` on every route change introduces an empty announcement that some SRs read as silence. Persist + swap text + `aria-atomic="true"` is reliable.
- **StatusPill's role + aria-label vs. its visible spans.** The pill speaks "Refill overdue, 3 days late" once via `aria-label`; the two visible spans (label + countdown) are `aria-hidden`. Without that, SR users hear "overdue 3d late" — two truncated phrases that don't match how the chip reads visually.
- **Filter pills are *radios*, not toggles.** `aria-pressed` is for buttons that independently turn on/off (Bold/Italic/Underline). For mutually-exclusive filters, `role="radio" aria-checked` is the correct pattern. Got the bug wrong in Phase 3; corrected here.
- **`/` shortcut is global on Home**, not scoped to a search container. Physicians work at the keyboard before they look at the screen. Discoverability via placeholder text + `aria-keyshortcuts` attribute.
- **`axe-core` dynamically imported.** Static gate (`if (import.meta.env.DEV)`) keeps the entire module out of the prod bundle — Vite/Rollup recognizes the dynamic import and emits no chunk. Static import even behind a runtime flag still ships the code (just inert); dynamic import doesn't.

## 2026-05-23 · Milestone — Phase 5 motion polish in pure CSS, no Framer Motion

**What:** All 8 motion specs from the plan (page enter, wizard step transitions, refill bell pulse, QR scan sweep, dispense chip slide-in, heart toggle, search dropdown stagger, stepper morph) implemented as 5 new keyframes + utility classes. Bundle delta: +0.2 KB gz JS, +0.32 KB gz CSS. Framer Motion would have cost ~40 KB.

**Why this matters:** Motion is functional, not decorative — it tells you *what just happened* and *where you are* in a flow. A 40 KB animation library is the wrong tax for that. The prescribe wizard's slide direction (forward vs back), the bell that only pulses for overdue (not "due soon"), and the conditional pulse on the left accent bar are all real semantics, not flourishes. Doing them in CSS keeps the animation contract co-located with the design tokens; doing them in JS would have meant six imports per screen.

**Non-obvious design choices worth keeping:**
- **Direction-aware step transitions via `useRef(prevStep)`.** No extra render, no flag prop, no animation library. Forward swipes right, back swipes left. The `useEffect` updates the ref *after* render so the active render still sees the "old" prev.
- **Bell only pulses when something is actually overdue.** Pulsing on "due soon" would be alert fatigue. The conditional `className={hasOverdue ? 'bell-pulse' : undefined}` is dead simple and self-explanatory.
- **`scan-sweep` translates 1000%** to exit. Precise math would be `100% + size`; rounding to 10× is correct and clearer. The parent clips it.
- **Stagger uses `data-stagger` attribute selectors capped at 6.** No inline `style={{ animationDelay: `${i * 40}ms` }}`, no React-style-tag injection. The CSS owns the timing; the component owns the index.
- **`will-change` only on the swept QR line.** The temptation is to slap it on every animated element; that hands the GPU a queue of layers it doesn't need. Reserve it for the one element that animates continuously on a critical surface.

## 2026-05-23 · Milestone — Phase 4 TweaksPanel (DEV-only) shipped, 0.16 KB cost in prod

**What:** Dev-only floating control panel that toggles role, palette, dark mode, density, and language live without rebuilding. Wired through a persisted Zustand store; mounted in `<AppShell>` only when `import.meta.env.DEV` is true. Production build at **103.92 KB gz JS** (+0.16 KB vs Phase 3); the panel UI + primitives + section copy all tree-shake out.

**Why this matters:** Demo reviews now happen without a build cycle. A reviewer can switch from physician → BHW, flip to dark mode, and see how the refill traffic-light reads on terracotta — all in 3 clicks, on the same Resibo. That changes the loop with stakeholders from "let me deploy" to "let me show you in your browser." For a multi-role product this is non-trivial.

**Non-obvious design choices worth keeping:**
- **`localStorage` for tweaks vs `sessionStorage` for session.** They're not the same lifecycle. Session belongs to a shift; preferences belong to a reviewer. Conflating them would either lose the reviewer's palette choice across browser restarts, or carry someone else's session into yours.
- **The DEV gate uses `import.meta.env.DEV` as a module-level constant.** That's what Vite/Rollup statically evaluate. `{IS_DEV && <TweaksPanel />}` becomes `{false && <TweaksPanel />}` becomes nothing — and because nothing reaches `<TweaksPanel>`, the whole module is unreachable and Rollup drops it. The audit (grep for "TweaksPanel", "TweakRadio", "Reset to defaults" → all 0 matches in prod) confirmed it.
- **The role tweak writes through the existing `useSession.setRole`** rather than maintaining a parallel value. One source of truth. The tweak is a control surface, not a state.
- **The panel ships with all four palette swatches as visible colored dots in the radio.** Reviewers don't have to remember which palette is which; the chip carries the answer. Tiny detail, real ergonomics win.

## 2026-05-23 · Milestone — Phase 3 end-to-end physician flow shipped

**What:** Full physician journey works from /login through /rx/:rxNumber. Real role picker, real 4-step prescribe wizard with diagnoses → medicines → dosage → review, real Resibo with QR, QR scan modal on Facility with focus trap, "Continue from last visit" prefill from active Rx. Bundle at **103.8 KB gz JS** — Phase 3 cost ~6 KB on top of Phase 2.

**Why this matters:** The demo story is now end-to-end. A reviewer can pick Dra. Aquino, find Aling Norma, continue from her last visit, watch the wizard pre-fill with Losartan, drop the days to 14, see the refill date jump from June 22 to June 6, and generate a real Resibo with a scannable QR. That's the load-bearing moment that proves the system isn't a stack of mocks — it's a coherent product.

**Non-obvious design choices worth keeping:**
- **Prescribe store is intentionally non-persisted.** Mid-wizard tab closes shouldn't resume — the visit is short and a fresh start is the safer default. (Compare: session store persists role + doctor across refresh because that's a different lifecycle.)
- **Step components read/write the store directly, not props.** Means each step is testable in isolation, droppable into Storybook, and reorderable without prop-threading through PrescribeFlow.
- **`startDraft(p.id, { fromLastVisit: true })` infers the dx from `conditions[0]`** with a small keyword table. Looks naïve but correct for the MVP set (hypertension/diabetes/asthma/anemia cover most chronic patients). Production swaps in real ICD lineage.
- **The "Generate Resibo" → /rx route handoff goes through Zustand**, not URL state or query params. Rationale: the GeneratedRx is too rich for the URL, and we don't want a refreshable Resibo URL to leak PHI in browser history. If the user lands on /rx without a generated Rx in the store, we show an EmptyState instead of trying to fetch.
- **`tabletsFor(perDay, days)` is pure math, no Medicine arg.** Resisted the urge to couple the function to a domain object — the math is obviously perDay × days. Form-specific edge cases get specialized helpers when (if) needed.
- **QRScanModal restores focus to the trigger button on close.** Standard a11y pattern but easy to forget; codified here means every future modal that subclasses this gets it for free.
- **MedicineStep falls back to "all DOH essentials" if no diagnoses are selected.** Less surprising than rendering an empty list. Important for the demo flow where someone might rush through Diagnosis without picking anything.

## 2026-05-23 · Milestone — Phase 2 molecule library + session store shipped

**What:** 8 new molecules (`PatientRow`, `RefillCard`, `BarangayGroupCard`, `PrescribeContextBar`, `StepIndicator`, `ReceiptCard`, `EmptyState`, `Skeleton`) + 3 layout primitives (`AppShell`, `TopBar`, `RoleStrip`) + Zustand session store. All 7 routes refactored to consume them. **64 stories** in Storybook. Production bundle at **97.8 KB gz JS**, still under the 180 KB budget.

**Why this matters:** The screens for Phase 3 can now be assembled almost entirely by composition. Every reusable visual pattern from the prototype has a typed, single-source implementation: the BHW barangay grouping, the Facility filter pills + dispense action, the prescribe-wizard stepper + sticky context bar, the Resibo's perforated chrome. Visual drift is now impossible without explicit intent.

**Non-obvious design choices worth keeping:**
- **`RefillCard`'s `right` slot beats a `mode` enum.** Dispense buttons, HeartButtons, compact StatusPills all slot in without code changes. The component owns the row chrome; callers own the affordance.
- **`PatientRow` accepts `to={null}` for non-link rows.** A discriminated absence reads cleaner than a `nonInteractive` boolean and TypeScript reminds you to pick a mode.
- **Session in `sessionStorage`, not `localStorage`.** Shared workstations at RHUs are the norm — persistence across browser restarts is the wrong default.
- **`Skeleton` is `aria-hidden`**; the surrounding region is `aria-live`. The shimmer is decorative; the announcement should be the empty/loaded copy that follows.
- **The folder split (`layout/`, `lists/`, `ui/`)** is by intent, not type. Import paths read like English: "from layout", "from lists", "from ui".
- **Three Storybook decorators chain `withThemeByDataAttribute`** for theme × palette × density. Reviewers can preview all 24 combinations (2 themes × 4 palettes × 3 densities) without writing a line of code.

## 2026-05-23 · Milestone — Phase 1 atomic component library shipped

**What:** 10 typed React components (`Icon`, `Button`, `Chip`, `Card`, `Input`, `Avatar`, `HeartButton`, `QRCode`, `VitalsStrip`, `StatusPill`) + 37 Storybook stories + all 7 routes refactored to consume the components. Production build at **94 KB gz JS**, Storybook static at 37 stories in 5.5 s.

**Why this matters:** Phase 1 done in a single day means the visual contract from the prototype is now a typed, testable surface — adding the 8 molecules in Phase 2 and the 7 screens in Phase 3 won't drift visually because they all read from the same atoms and the same `--*` token variables. The `<StatusPill>` + `refillStatus()` pairing in particular is load-bearing: it'll be referenced from 4 different screens (Home, PatientDetail, Facility, BHW) and now changes propagate from one definition.

**Non-obvious design choices worth keeping:**
- **Discriminated unions for accessibility-critical props.** `<Button iconOnly>` forces `aria-label` at compile time; `<Avatar>` enforces exactly one of `{emoji, initials, photoUrl}`. The TypeScript compiler is the first reviewer.
- **`QRCode` resolves CSS variables at render**, not at prop default. So dark mode and palette swaps work without prop drilling.
- **`Button` stays button-only**; navigation styling uses `<Link className={buttonClass({...})}>`. Avoiding polymorphism kept the types simple.
- **`buttonClass()` is the only public escape hatch from "use the Button component"** — exported next to `<Button>` so it's discoverable.

## 2026-05-23 · Milestone — Prototype decoded, system fully mapped

**What:** Reverse-engineered the standalone `pangrx.html` bundle into a complete spec for the production build.

**How:**
- The bundle is a Claude/Anthropic artifact-style file: a single HTML with two embedded `<script type="__bundler/manifest">` and `<script type="__bundler/template">` tags. The manifest is base64+gzip; the template is the actual page HTML referencing asset UUIDs.
- Wrote a 50-line Node script to base64-decode + `zlib.gunzipSync` each asset, write them out with inferred extensions (`.jsx`, `.html`, `.woff2`).
- 5 source files extracted: `data.jsx` (PangasinanData seed), `common.jsx` (UI primitives), `screens.jsx` (Login, Home, PatientDetail), `screens2.jsx` (Prescribe, RxGenerated, Facility, BHW), `app.jsx` (root + routing + tweaks panel).

**Why this is a breakthrough:** Without decoding the bundle, the plan would have been speculative. With it, every screen, every state, every label, every animation, and every color is grounded in something already validated visually. The build plan can be specific rather than aspirational.

## 2026-05-23 · Insight — This is *not* a generic pharmacy app

The prototype reveals a much more specific product than "Filipino GoodRx":

- **PhilHealth Konsulta context** — built around the primary-care benefit, not retail pharmacy.
- **Province-wide** — anchored to DOH Region I (Pangasinan), not a single chain.
- **Multi-role chain** — the same Resibo flows through 4 distinct hands (physician → pharmacist → BHW → patient), each with a tailored UI.
- **Barangay-level granularity** — the BHW (Barangay Health Worker) is a first-class user. No other Philippine e-Rx product I'm aware of reaches this layer.
- **Stock-aware prescribing** — the medicine picker disables out-of-stock items and warns on low stock. This forces honest prescribing against actual facility supply.

**Why this matters for design:** The product is a **chain of custody for a Resibo**, not a database with screens. Every visual decision in the prototype reinforces that the Resibo is a real artifact that travels: receipt-style card, perforated dashed borders, big italic "℞" glyph, QR for scan-to-dispense, prominent physician signature in italic serif. Lose that metaphor and the product becomes generic.

## 2026-05-23 · Insight — The traffic-light refill system is the load-bearing UX pattern

Four statuses are computed from `refillDue` vs today:
- `overdue` (< 0 days) — coral `#e11d48`
- `due` (0–3 days) — sun `#b45309`
- `soon` (4–7 days) — muted ink
- `ok` (> 7 days) — not shown

This same status appears on **PhysicianHome** (refill alerts pane), **PatientDetail** (active Rx countdown), **FacilityScreen** (queue order + filter pills), and **BHWScreen** (per-resident status in caps).

**Implication:** A single `useRefillStatus(refillDue)` hook + a single `<StatusPill status={…} />` component must be the only place this logic lives. If "due" definition changes (e.g. from 3 days to 5), it changes in one place and propagates everywhere.

## 2026-05-23 · Insight — Localization is structural, not cosmetic

The prototype's Taglish mode isn't a translation layer — it's a different voice:
- English: "Refills due"
- Taglish: "Mga refill para today"
- English: "Findings"
- Taglish: "Findings ni Dok"

This means literal machine translation will not produce the right Taglish. The strings table must be hand-authored by someone who speaks the register clinicians actually use in Region I. Plan accordingly: i18n is a content task, not just engineering.

## 2026-05-23 · Insight — The "Tweaks Panel" is a force multiplier for stakeholder review

The prototype ships with a dev-only floating panel that lets a reviewer swap role / palette / dark-mode / density / language live. Without writing a line of code, a DOH reviewer can see:
- "How does this look on a tablet at the RHU? (density: comfy)"
- "Can we ship this in our facility's coral branding? (palette: coral)"
- "Show me the BHW screen on dark mode." (role: bhw + dark: true)

**Decision:** Port this verbatim into the production build, gated behind `import.meta.env.DEV`. Cost: 1 day. Value: shortens every demo review cycle.

---

*Template for future entries:*

```
## YYYY-MM-DD · <Milestone | Insight | Breakthrough | Pivot> — <one-line headline>

**What:** <one paragraph>

**Why this matters:** <one paragraph explaining the load-bearing implication>
```
