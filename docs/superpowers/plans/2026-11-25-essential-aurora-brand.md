# Demo Essential — logo, foto hero e palette Studio Aurora — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** dare alla demo `/demo/essential` il logo di Studio Aurora, una foto nell'hero e la palette neutra con accento rosso.

**Architecture:** due asset webp generati una tantum da uno script Node usa e getta fuori dal repo; palette ridefinita sui custom property esistenti di `essential.css` più poche regole puntuali; header e hero toccati solo nel markup necessario.

**Tech Stack:** React + TanStack Router (Vite), CSS puro isolato sotto `[data-demo="essential"]`, `sharp` (solo nello script temporaneo, mai dipendenza del repo).

**Spec:** `docs/superpowers/specs/2026-11-25-essential-aurora-brand-design.md` (riferimento visivo: `docs/mockups/essential-palette.html`, colonna B).

**Task board:** PORT-3 (Workspace, progetto PORT).

## Global Constraints

- Repo `C:\Users\Mara\Workspace\shopdemosite`, branch `redesign/comic-continuity`. Solo commit locali: **mai push né merge**.
- Mai stageare `docs/mockups/`. Mai committare il materiale grezzo di `C:\Users\Mara\Workspace\_materiale\`.
- Dev server di Mara su `http://localhost:3000`: **non ucciderlo mai**, non avviarne un altro sulla stessa porta. Se Vite non vede una modifica, `touch` sul file.
- Palette ammessa: `#FFFFFF`, `#F3F4F6`, `#D1D5DB`, `#111827`, `#EF4444`. Bottoni: fondo `#EF4444`, testo bianco (scelta di Mara, contrasto noto).
- Disclaimer nel footer invariato: "Demo con dati fittizi. Le foto sono generate con l'intelligenza artificiale."
- Testi, sezioni e animazioni della demo invariati.
- Nessun commento nel codice; identificatori in inglese.
- File CRLF nel working tree e LF nel repo: prima di ogni commit `git diff --stat` non deve mostrare il file intero cambiato; se succede, riconvertire a LF.
- Il repo non ha test runner né lint: i gate sono `npx tsc --noEmit` e `npm run build` (eseguiti dall'agente `gate-runner`), più il controllo in browser (agente `browser`). Python non è installato.

## Review Focus

1. Mobile 390px: header con logo + hamburger senza overflow orizzontale e senza logo schiacciato. Verifica: screenshot 390px, `document.documentElement.scrollWidth === 390`.
2. Header nello stato `header--scrolled` (dopo 60px di scroll): logo ancora leggibile e non tagliato. Verifica: screenshot dopo scroll.
3. Logo su fondo chiaro semitrasparente dell'header: nessun alone bianco o grigio attorno alle lettere. Verifica: zoom sullo screenshot del logo.
4. Menu mobile aperto: il pannello resta leggibile con la nuova palette. Verifica: screenshot 390px con menu aperto.
5. Residui di verde: nessun colore vecchio in `essential.css`. Verifica: grep del Task 2 vuoto.

---

### Task 1: Asset logo e foto hero

**Files:**
- Create: `public/resources/essential/logo.webp`
- Create: `public/resources/essential/hero-photo.webp`
- Script usa e getta in una cartella nuova fuori dal repo, es. `%TEMP%\aurora-assets\` (con `npm i sharp` lì dentro). Mai nel repo.

**Interfaces:**
- Produces: `/resources/essential/logo.webp` (fondo trasparente, margini rifilati, altezza naturale ~170px) e `/resources/essential/hero-photo.webp` (~420×390, risoluzione nativa, nessun ingrandimento).

- [ ] **Step 1: Logo.** Input `C:\Users\Mara\Workspace\_materiale\demo\studio_aurora_logo_red.jpg` (1024×338). Rendere trasparente il bianco con "color to alpha", poi `trim()`, poi webp con alpha (`quality: 90`, `alphaQuality: 100`). Algoritmo per pixel (r, g, b in 0–255):

```js
const alpha = Math.max(255 - r, 255 - g, 255 - b)
const unmix = (channel) => alpha === 0 ? 0 : Math.round(255 - ((255 - channel) * 255) / alpha)
output = [unmix(r), unmix(g), unmix(b), alpha]
```

Prima di applicarlo, portare a 255 i canali ≥ 245 per eliminare il rumore JPEG del fondo.

- [ ] **Step 2: Foto hero.** Input `C:\Users\Mara\Workspace\_materiale\demo\studio_aurora_banner.jpg` (1792×592). Estrarre la foto delle due persone alla scrivania (zona indicativa x 1280–1700, y 100–490), webp `quality: 85`. Il ritaglio non deve includere il bordo oro della card, la curva blu né le icone a sinistra della foto.

- [ ] **Step 3: Controllo visivo.** Aprire i due webp (Read dell'immagine) e verificare: logo senza alone e senza margini, testo "STUDIO AURORA" e "CONSULENZA FISCALE E CONTABILE" intatti; foto senza bordi o elementi grafici del banner. Riportare le dimensioni finali in pixel e il peso dei file (logo atteso < 30 KB, foto < 60 KB).

- [ ] **Step 4: Commit**

```bash
git add public/resources/essential/logo.webp public/resources/essential/hero-photo.webp
git commit -m "feat: add Studio Aurora logo and hero photo assets for the Essential demo"
```

---

### Task 2: Palette neutra con accento rosso

**Files:**
- Modify: `src/demos/essential/essential.css` (token alle righe 1–32, regole puntuali sotto)

**Interfaces:**
- Produces: custom property `--color-accent` (`#EF4444`) e `--color-border` (`#D1D5DB`) sotto `[data-demo="essential"]`, usate anche dal Task 3.

- [ ] **Step 1: Token.** Nuovi valori: `--color-primary: #111827`, `--color-secondary: #111827`, `--color-light: #F3F4F6`, `--color-text: #111827`, `--color-bg: #FFFFFF`; aggiungere `--color-accent: #EF4444`, `--color-border: #D1D5DB`. Ombre `--shadow-*`: stessa opacità, colore base `rgba(17, 24, 39, …)` al posto di `rgba(31, 61, 43, …)`.

- [ ] **Step 2: Regole puntuali.**
  - `.header::before`: fondo `rgba(255, 255, 255, 0.92)`; `.header--scrolled` ombra con `rgba(17, 24, 39, 0.08)`.
  - `.header__link::after` (sottolineatura): `--color-accent`.
  - `.header__link--cta` e `.btn--primary`: fondo `--color-accent`, testo bianco; hover fondo `--color-primary` (sparisce `#2a5239`); ombre del bottone con `rgba(239, 68, 68, …)`.
  - `.card`: fondo `--color-light`, `border: 1px solid var(--color-border)`, `border-top: 4px solid var(--color-accent)`.
  - `.problema`: fondo `--color-primary`; `.problema__text` colore `--color-border`; `.problema__text--evidenza` colore `--color-accent`.
  - `.cta-finale`: fondo `--color-primary` (via il gradiente); `.cta-finale__title` bianco; `.cta-finale__text` colore `--color-border`.
  - `.footer`: resta su `--color-primary` (ora `#111827`), nessun'altra modifica.

- [ ] **Step 3: Nessun residuo.**

Run (Grep su `src/demos/essential/essential.css`): `1F3D2B|7C9A87|DCE8E2|2a5239|F7F8F6|4A4A4A|31, 61, 43|247, 248, 246` (case-insensitive)
Expected: nessuna corrispondenza.

- [ ] **Step 4: Controllo in browser** (agente `browser`, `http://localhost:3000/demo/essential`, 1280px): hero grigio chiaro, fascia "Scadenze, moduli…" scura con frase rossa, card con bordo superiore rosso, CTA finale scura con bottone rosso, footer scuro con disclaimer.

- [ ] **Step 5: Commit**

```bash
git add src/demos/essential/essential.css
git commit -m "feat: switch the Essential demo to a neutral palette with red accent"
```

---

### Task 3: Logo nell'header e foto nell'hero

**Files:**
- Modify: `src/demos/essential/components/Header.tsx:19-22`
- Modify: `src/routes/demo/essential/index.tsx:46-55`
- Modify: `src/demos/essential/essential.css` (regole `.header__brand`, `.header__name`, `.header__tagline`, `.hero__inner`, media query `min-width: 900px` e `max-width: 599px`)

**Interfaces:**
- Consumes: asset del Task 1, `--color-primary` / `--color-border` del Task 2.

- [ ] **Step 1: Header.** Dentro `<a className="header__brand">` sostituire i due `<span>` con `<img className="header__logo" src="/resources/essential/logo.webp" alt="Studio Aurora – Consulenza fiscale e contabile" width={W} height={H} />` (W, H = dimensioni reali del webp del Task 1). CSS: rimuovere `.header__name` e `.header__tagline`; `.header__logo` alta `48px` (`width: auto`), `40px` in `.header--scrolled`, `36px` sotto 600px.

- [ ] **Step 2: Hero.** In `.hero__inner` avvolgere titolo, sottotitolo e bottone in `<div className="hero__content">` e aggiungere dopo `<img className="hero__photo" src="/resources/essential/hero-photo.webp" alt="Due consulenti dello studio esaminano documenti con un cliente" width={W} height={H} />` (dimensioni reali). CSS:
  - `.hero__inner`: `display: grid; gap: 2.5rem; align-items: center; max-width: var(--container-max)`; una colonna sotto 900px (foto sotto il testo, centrata).
  - da 900px: `grid-template-columns: 1.1fr 1fr`.
  - `.hero__photo`: `width: 100%; max-width: 420px; height: auto; border: 3px solid var(--color-primary); border-radius: var(--radius)`.

- [ ] **Step 3: Gate.** Agente `gate-runner` nel repo: `npx tsc --noEmit` e `npm run build`. Expected: entrambi exit 0.

- [ ] **Step 4: Controllo in browser** (agente `browser`, `http://localhost:3000/demo/essential`): screenshot a 1280px e a 390px; a 390px anche dopo 100px di scroll e con il menu aperto. Verificare i 5 punti della Review Focus e che `document.documentElement.scrollWidth` sia uguale alla larghezza del viewport.

- [ ] **Step 5: Commit**

```bash
git add src/demos/essential/components/Header.tsx src/routes/demo/essential/index.tsx src/demos/essential/essential.css
git commit -m "feat: show the Studio Aurora logo in the header and a photo in the Essential hero"
```

---

### Chiusura (sessione principale)

- [ ] Commit di spec e piano: `git add docs/superpowers/specs/2026-11-25-essential-aurora-brand-design.md docs/superpowers/plans/2026-11-25-essential-aurora-brand.md` (mai `docs/mockups/`).
- [ ] PORT-3 in `in-review` con evidenze (commit, file, browserCheck), poi `done` con la DoD spuntata.
- [ ] Aggiornare MEMORY.md (`comic-redesign.md`) e Archivist (`comic-redesign`) prima dell'ultimo commit. Nessun push.
