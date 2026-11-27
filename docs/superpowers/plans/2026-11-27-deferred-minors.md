# PORT-8 Deferred Minors Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Close the six minors deferred by PORT-5 (Essential) and PORT-7 (Classic) on branch `redesign/comic-continuity`.

**Architecture:** Pure logic (cart quantity, canvas font loading) moves into small testable modules with Vitest unit tests; visual and focus fixes are CSS/JSX edits verified in the browser at the stated viewports.

**Tech Stack:** TanStack Start, React 19, TypeScript strict, plain CSS per demo, pnpm 10, Vitest (added by Task 1).

**Spec:** board task PORT-8 (Workspace, project PORT). Sources: `.superpowers/sdd/2026-11-26-classic-redesign/progress.md`, `fix-wave-review.md:21`, `task-7-review.md:99-100`.

## Global Constraints

- Work only on branch `redesign/comic-continuity`; local commits only, never push.
- Gate after every task: `npx tsc --noEmit`, `pnpm build`, `pnpm test` (from Task 1 on).
- Before any check, grep `src/routes` for `Hello "/demo`: the TanStack dev server can overwrite a route file with that stub. Restore it with `git checkout -- <file>` if found.
- No code comments except on exported functions. English identifiers.
- Do not touch the Osteria photos or comic images (out of scope).
- Snapshot/diff with `git -c core.autocrlf=input`.

## Review Focus

1. `setQuantity` called with `NaN`, a decimal, a string or a negative number must never leave a non-integer quantity in state (covered: Task 1 tests).
2. `+` pressed at the quantity cap must not exceed `MAX_CART_QUANTITY` (covered: Task 1 test + disabled button).
3. Voucher download when a font fails to load must still produce the PNG with fallback fonts (covered: Task 2 rejecting-loader test).
4. Second submit of the contact form must move focus to the status message again, not stay on the button (covered: Task 3 browser step).
5. Essential drawer opened after scrolling (header in `--scrolled` state) must keep the 40/36px logo fully visible (covered: Task 4 browser step).

---

### Task 1: Vitest setup and cart quantity normalisation

**Files:**
- Modify: `package.json` (devDependency `vitest`, script `"test": "vitest run"`)
- Create: `vitest.config.ts`
- Create: `src/demos/classic/cart/quantity.ts`
- Create: `src/demos/classic/cart/quantity.test.ts`
- Modify: `src/demos/classic/cart/CartContext.tsx:75-90` (`addItem`, `setQuantity`)
- Modify: `src/routes/demo/classic/cart.tsx:81` (plus button)

**Interfaces:**
- Produces: `export const MAX_CART_QUANTITY = 99` and `export function normalizeQuantity(value: unknown): number` in `quantity.ts`.

- [ ] **Step 1: Install Vitest and add config**

Run: `pnpm add -D vitest`. `vitest.config.ts` must NOT reuse `vite.config.ts` (TanStack Start plugins): `defineConfig({ test: { include: ['src/**/*.test.ts'], environment: 'node' } })` from `vitest/config`. Add script `"test": "vitest run"`.

- [ ] **Step 2: Write the failing tests** in `quantity.test.ts`

```ts
import { describe, expect, it } from 'vitest'
import { MAX_CART_QUANTITY, normalizeQuantity } from './quantity'

describe('normalizeQuantity', () => {
  it('keeps a valid integer', () => expect(normalizeQuantity(3)).toBe(3))
  it('floors decimals', () => expect(normalizeQuantity(2.7)).toBe(2))
  it('maps NaN, Infinity and non-numbers to 0', () => {
    expect(normalizeQuantity(Number.NaN)).toBe(0)
    expect(normalizeQuantity(Number.POSITIVE_INFINITY)).toBe(0)
    expect(normalizeQuantity('4')).toBe(0)
    expect(normalizeQuantity(null)).toBe(0)
  })
  it('maps negatives to 0', () => expect(normalizeQuantity(-2)).toBe(0))
  it('caps at MAX_CART_QUANTITY', () => expect(normalizeQuantity(150)).toBe(MAX_CART_QUANTITY))
})
```

- [ ] **Step 3: Run** `pnpm test` — Expected: FAIL, module `./quantity` not found.

- [ ] **Step 4: Implement `normalizeQuantity`** in `quantity.ts` (number + `Number.isFinite` check, `Math.floor`, clamp to `[0, MAX_CART_QUANTITY]`). JSDoc on both exports.

- [ ] **Step 5: Use it in the cart**

`setQuantity`: normalise first, then `0` removes the line, otherwise store the normalised value. `addItem`: new quantity is `normalizeQuantity(line.quantity + 1)`. `cart.tsx:81` plus button gets `disabled={quantity >= MAX_CART_QUANTITY}` (same pattern as the minus button at :69).

- [ ] **Step 6: Gate** — `pnpm test` PASS (5 tests), `npx tsc --noEmit` PASS, `pnpm build` PASS.

- [ ] **Step 7: Commit** — `git commit -m "fix(classic): normalise cart quantities and add vitest"`

---

### Task 2: Canvas voucher waits for web fonts

**Files:**
- Create: `src/demos/classic/components/canvasFonts.ts`
- Create: `src/demos/classic/components/canvasFonts.test.ts`
- Modify: `src/demos/classic/components/OfferCard.tsx:46-117` (`handleDownloadVoucher`)

**Interfaces:**
- Produces: `export async function loadCanvasFonts(fontSpecs: string[], fontSet: Pick<FontFaceSet, 'load'> = document.fonts): Promise<void>` — resolves after every `fontSet.load(spec)` settles; never rejects.

- [ ] **Step 1: Write the failing tests** in `canvasFonts.test.ts` (fake `fontSet` objects, node env)

- `loads every spec`: fake `load` records its argument; after `await loadCanvasFonts(['italic 600 48px "Classic Cormorant"', '16px "Classic Jost"'], fake)` the recorded list equals the two specs.
- `resolves when a font fails`: fake `load` returns `Promise.reject(new Error('network'))`; `await expect(loadCanvasFonts(['16px "Classic Jost"'], fake)).resolves.toBeUndefined()`.

- [ ] **Step 2: Run** `pnpm test` — Expected: FAIL, module not found.

- [ ] **Step 3: Implement** with `Promise.allSettled`, return `undefined`.

- [ ] **Step 4: Wire into `OfferCard.tsx`**

`handleDownloadVoucher` becomes `async`. Before the first `ctx.font` assignment, `await loadCanvasFonts([\`italic 600 48px ${scriptFont}\`, \`16px ${bodyFont}\`])`. The rest of the drawing and the `link.click()` stay unchanged.

- [ ] **Step 5: Gate** — `pnpm test` PASS (7 tests), tsc PASS, build PASS.

- [ ] **Step 6: Browser check** (agent `browser`, model explicit): hard reload `/demo/classic/offers`, click the voucher download before any other interaction; open the PNG and confirm the title is Cormorant italic (not Georgia). One line of evidence, no screenshot unless Mara asks.

- [ ] **Step 7: Commit** — `git commit -m "fix(classic): wait for web fonts before drawing the voucher"`

---

### Task 3: Focus after form submit (Classic)

**Files:**
- Modify: `src/routes/demo/classic/contact.tsx:10,73-79,~117`
- Modify: `src/routes/demo/classic/checkout.tsx:26-42`

**Interfaces:** none shared.

- [ ] **Step 1: Contact form** — the `role="status"` paragraph gets `tabIndex={-1}` and a ref; a `useEffect` on `isSubmitted` focuses it. To refocus on a second submit, replace the boolean with a counter `submitCount` (`setSubmitCount(c => c + 1)`) and focus when it changes and is `> 0`.

- [ ] **Step 2: Checkout** — the confirmation `<h1 className="cart-title">` gets `tabIndex={-1}` and a ref; a `useEffect` on `confirmation` focuses it when not null.

- [ ] **Step 3: Gate** — tsc PASS, build PASS, `pnpm test` PASS.

- [ ] **Step 4: Browser check** at 1440: submit contact twice, `document.activeElement` is the status paragraph both times; complete checkout, `document.activeElement` is the confirmation h1. Keep a visible focus indicator: do not add `outline: none`.

- [ ] **Step 5: Commit** — `git commit -m "fix(classic): move focus to confirmation after submit"`

---

### Task 4: CSS fixes (Essential cards and drawer, Classic footer token)

**Files:**
- Modify: `src/demos/essential/essential.css:380-385` and the `@media (min-width: 900px)` block at `:638`
- Modify: `src/demos/essential/essential.css` `@media (max-width: 1023px)` block at `:686-731`
- Modify: `src/demos/classic/classic.css:22` (token block), `:207`, `:231`

**Interfaces:** new CSS token `--ink-text-faint: #9aa3ad` in the Classic token block.

- [ ] **Step 1: Essential card text** — inside `@media (min-width: 900px)` set `[data-demo="essential"] .card__text { text-align: left; }`. Justify stays below 900px and on `.chi-sono__content`.

- [ ] **Step 2: Essential drawer keeps the header bar on top** — in the `max-width: 1023px` block: `.header::before` gets `z-index: 1000` (above the nav at 999, same header stacking context), and `.header__brand` gets `position: relative; z-index: 1001` (toggle is already 1001). The drawer then slides under a clean white header bar.

- [ ] **Step 3: Classic legal footer token** — add `--ink-text-faint: #9aa3ad;` next to `--ink-text-soft`; `.site-footer__contacts svg` (:207) and `.site-footer__legal` (:231) use `var(--ink-text-faint)`. Other `--oak` uses (surfaces, OfferCard) stay. Rendered colour is unchanged.

- [ ] **Step 4: Gate** — tsc, build, test PASS; stub grep clean.

- [ ] **Step 5: Browser check** (one line each):
  - `/demo/essential` at 1024x768: service cards show left-aligned text, no wide word gaps.
  - `/demo/essential` at 390x844: open the menu at the top and after scrolling 600px; logo fully visible over a white header bar, close button works, menu items readable.
  - `/demo/classic` at 1440: legal footer and contact icons look identical to before (computed colour `rgb(154, 163, 173)`).

- [ ] **Step 6: Commit** — `git commit -m "fix: essential card text and drawer header, classic footer token"`

---

### Final

- [ ] Full gate: `pnpm test`, `npx tsc --noEmit`, `pnpm build`, stub grep.
- [ ] Whole-branch review of the PORT-8 commits.
- [ ] Update MEMORY.md and Archivist `comic-redesign`, then move PORT-8 to in-review with commit shas and browser evidence.
