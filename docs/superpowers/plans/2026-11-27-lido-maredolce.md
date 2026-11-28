# Demo Lido Maredolce — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** nuova demo `/demo/lido` (Lido Maredolce: spiaggia, bar, ristorante) con cinque pagine, hero video con barra di prenotazione e prenotazione dell'ombrellone per zona, tutto lato client con dati finti.

**Architecture:** stesso schema di Nature: layout route `src/routes/demo/lido.tsx` con `<div data-demo="lido">`, pagine figlie in `src/routes/demo/lido/`, componenti, dati e logica in `src/demos/lido/`, CSS dedicato `src/demos/lido/lido.css` importato in `src/styles.css` come `layer(components)`. La logica di stagione, prezzi, disponibilità, parametri dell'indirizzo e validazione dei moduli sta in moduli `.ts` puri con test Vitest. Foto, video e font vengono preparati una volta sola da uno script usa e getta fuori dalla repo.

**Tech Stack:** React 19 + TanStack Router/Start (file routes, `routeTree.gen.ts` rigenerato dal router plugin), zod 4, lucide-react, CSS puro, Vitest (ambiente node, solo `*.test.ts`), pnpm. Solo nello script temporaneo: `sharp`, `ffmpeg-static`, `@fontsource/dancing-script`, `@fontsource-variable/montserrat`.

**Spec:** `docs/superpowers/specs/2026-11-27-lido-maredolce-design.md`. Mockup di riferimento (non tracciati, assenti nel worktree: si leggono in sola lettura dal checkout principale `C:\Users\Mara\Workspace\shopdemosite\.superpowers\brainstorm\135772-1795799880\content\`): `home-preview.html` (home approvata da Mara), `beach-map.html` (scheda "B. Scegli la zona"), `palette.html`.

**Board:** epica PORT-10. Task 1 = PORT-13; Task 2 e Task 8 = PORT-15; Task 3–7 e Task 9 = PORT-14. Spec e piano = PORT-11.

## Global Constraints

- Lavoro in un worktree `C:\Users\Mara\Workspace\shopdemosite-lido` sul ramo `feature/lido-maredolce`, creato da `redesign/comic-continuity`. Il checkout principale (con le modifiche non committate di PORT-9) non si tocca. Niente merge su `main`: prima va su `main` il restyle a fumetto, poi il Lido, sempre con l'OK di Mara.
- Fuori da `src/demos/lido/`, `src/routes/demo/lido*`, `public/resources/lido*` e `public/fonts/` si modificano solo: una riga `@import` in `src/styles.css`, una voce nell'array `demos` di `src/routes/index.tsx`, e `src/routeTree.gen.ts` (generato). Le altre demo restano identiche.
- Componenti condivisi ammessi: solo `DemoBar` e `DemoCard`. Niente import da `src/demos/osteria` o `src/demos/nature`: se serve lo stesso schema (foto, dock WhatsApp, form) si riscrive dentro `src/demos/lido/`.
- Ogni selettore di `lido.css` ha il prefisso `[data-demo="lido"]`, tranne `@font-face` e `@keyframes`. Nessuna utility Tailwind nei componenti della demo.
- Un solo tema chiaro, nessun toggle, nessun `prefers-color-scheme`.
- Token colore: `--petrol: #16343F` (testi, menu, footer), `--gold: #C08A2E` (solo decorazioni e testi ≥ 24px), `--gold-dark: #9A6A1C` (pulsanti con testo bianco, 4,7:1), `--gold-text: #8A5E16` (testo piccolo oro su sabbia, 5,2:1), `--gold-light: #D9A54A` (testo oro su petrolio, 5,9:1), `--sand-light: #FBF6EC` (sfondo), `--sand: #EBDCC0` (fasce), `--turquoise: #2A8F95` (solo decorativo: mai testo bianco sopra, 3,9:1), `--free-bg: #E3F2F1` con `--free-text: #1F6E73` per i badge "posti liberi", `--wa: #25B860` per WhatsApp.
- Font: Dancing Script 700 per i titoli grandi (`--font-script`), Montserrat variabile 400–700 per tutto il resto (`--font-sans`). Self-hosted woff2, `font-display: swap`.
- Contrasto di testi e pulsanti almeno 4,5:1.
- Footer con il testo esatto: "Demo con dati fittizi. Le foto e il video sono generati con l'intelligenza artificiale."
- Nessuna chiamata di rete, nessun servizio esterno (niente Google Fonts, niente mappe esterne, niente cookie banner).
- Codice, nomi e commenti in inglese; testi a schermo in italiano. Commenti solo come JSDoc delle funzioni esportate.
- Dati di contatto finti, in `src/demos/lido/contact.ts`: indirizzo "Lungomare dei Gabbiani 12, Marina di Fantasia", telefono "000 000 0000", email "ciao@lidomaredolce.example", WhatsApp `https://wa.me/390000000000`.
- Orari: spiaggia 8:30–19:30; bar 8:00–20:00, venerdì e sabato fino alle 24 con aperitivo e DJ set dalle 18:30; ristorante 12:30–15:00. Stagione dal 1° giugno al 15 settembre, tutti i giorni.
- Gate per ogni task, lanciati dall'agente `gate-runner`: `pnpm build` (rigenera `src/routeTree.gen.ts`), poi `pnpm exec tsc --noEmit`, e i soli test collegati (`pnpm exec vitest related --run --passWithNoTests <file sorgente toccati>` più i nuovi `*.test.ts`). La suite completa (`pnpm test`) solo nel Task 9. I controlli visivi li fa l'agente `browser` su `pnpm dev` (`http://localhost:3000`).

## Review Focus

1. **Bordi della stagione e cambio d'anno:** 31 maggio e 16 settembre non prenotabili, 1° giugno e 15 settembre sì; se oggi è dopo il 15 settembre la prima data è il 1° giugno dell'anno dopo. Test nel Task 2.
2. **Indirizzi sporchi:** `?data=2027-02-30`, `?data=ieri`, una data passata o fuori stagione, `?zona=vip` vengono ignorati senza errori a schermo. Test nel Task 2 (`parseBookingSearch`, `resolveBookingStart`) e verifica nel browser nel Task 8.
3. **Zona piena:** una zona con 0 posti (prima fila ad agosto nel weekend) non si può scegliere, nemmeno se arriva già scelta dall'indirizzo. Test nel Task 2 (`resolveBookingStart`), verifica nel browser nel Task 8.
4. **Pagine prerenderizzate e data di oggi:** "oggi" si calcola solo dopo il montaggio; prima i campi data sono disabilitati. Nessun avviso di idratazione nella console. Verifica nel browser nei Task 4, 6 e 8.
5. **Dati del cliente:** "+39 333 123 4567" e "0831 123456" sono telefoni validi; "abc", "12" e uno spazio no; un nome di soli spazi è vuoto. Test nel Task 2 (`form.ts`).

---

### Task 0: Worktree e documenti

Stato: fatto (commit 2e41129)

- [ ] **Step 1:** dal checkout principale `C:\Users\Mara\Workspace\shopdemosite`: `git worktree add ..\shopdemosite-lido -b feature/lido-maredolce redesign/comic-continuity`.
- [ ] **Step 2:** copiare nel worktree `docs/superpowers/specs/2026-11-27-lido-maredolce-design.md` e `docs/superpowers/plans/2026-11-27-lido-maredolce.md` (oggi non tracciati nel checkout principale), poi `pnpm install` nel worktree.
- [ ] **Step 3: Commit** `docs: add Lido Maredolce spec and plan`. Dopo il commit nel worktree, cancellare dal checkout principale le copie non tracciate di spec e piano. Da qui in poi tutto si fa nel worktree.

### Task 1: Foto, video, logo e font (PORT-13)

Stato: fatto (commit b9334ff)

**Files:**
- Create: `public/resources/lido/<name>-600.webp` e `<name>-1200.webp` per `spiaggia-prima-fila`, `spiaggia-lettini`, `spiaggia-servizi`, `bar-bancone`, `bar-colazione`, `bar-cocktail`, `ristorante-veranda`, `piatto-vongole`, `piatto-frittura`, `piatto-insalata`, `aperitivo-tramonto`, `menu` (sorgente `menù.jpg`)
- Create: `public/resources/lido/hero-960.webp`, `hero-1376.webp` (desktop e poster), `hero-mobile-480.webp`, `hero-mobile-768.webp`
- Create: `public/resources/lido/hero.mp4`, `hero.webm`
- Create: `public/resources/lido/logo-600.webp`
- Create: `public/fonts/dancing-script-700.woff2`, `public/fonts/montserrat-variable.woff2`

**Interfaces:**
- Produces: i percorsi sopra, senza altri file nella repo. Altezze delle varianti 1200 e dimensioni reali di hero e logo nel report del task: i Task 3–7 le usano come `height`.

- [ ] **Step 1: Script.** In `%TEMP%\lido-assets\` (mai nella repo): `npm init -y && npm i sharp ffmpeg-static @fontsource/dancing-script @fontsource-variable/montserrat`. Sorgenti in `C:\Users\Mara\Workspace\_materiale\demo\LIDO\`. Nota: `hero-spiaggia.jpg` è in realtà un WebP: sharp lo legge lo stesso.
- [ ] **Step 2: Foto.** Le 12 foto a larghezza 600 e 1200, webp `quality: 80`, `withoutEnlargement: true`. Stampare le altezze reali.
- [ ] **Step 3: Hero.** `hero-spiaggia.jpg` (1376×768) a larghezza 960 e 1376, `quality: 78`. `hero-spiaggia-mobile.jpg` (768×1376) a larghezza 480 e 768.
- [ ] **Step 4: Video.** Da `hero-video.mp4`, con il binario di `ffmpeg-static`: senza audio (`-an`), larghezza 1280, `+faststart`. MP4 H.264 (`-crf 28 -preset slow -pix_fmt yuv420p`) e WebM VP9 (`-crf 38 -b:v 0`). Ciascun file sotto i 2 MB; se no, alzare il `crf` di 2 alla volta. Stampare durata e peso.
- [ ] **Step 5: Logo.** `LOGO.jpg` a larghezza 600, webp `quality: 90` (sfondo bianco tenuto: in pagina si toglie con `mix-blend-mode: multiply`).
- [ ] **Step 6: Font.** Copiare `@fontsource/dancing-script/files/dancing-script-latin-700-normal.woff2` e `@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2` in `public/fonts/` con i nomi della lista Files.
- [ ] **Step 7: Verifica.** `git status` mostra solo file sotto `public/resources/lido/` e `public/fonts/`; nessun file sopra 2 MB (`Get-ChildItem public/resources/lido | Where Length -gt 2MB` vuoto).
- [ ] **Step 8: Commit** `feat(lido): add optimized photos, hero video, logo and fonts`.

### Task 2: Logica di prenotazione (PORT-15, parte pura)

**Files:**
- Create: `src/demos/lido/booking/season.ts`, `season.test.ts`
- Create: `src/demos/lido/booking/pricing.ts`, `pricing.test.ts`
- Create: `src/demos/lido/booking/availability.ts`, `availability.test.ts`
- Create: `src/demos/lido/booking/search.ts`, `search.test.ts`
- Create: `src/demos/lido/booking/form.ts`, `form.test.ts`

**Interfaces (Produces):**
- `season.ts`: `type IsoDate = string` (AAAA-MM-GG); `type Period = 'low' | 'mid' | 'high'`; `todayIsoDate(): IsoDate` (ora locale, come `src/demos/osteria/components/BookingForm.tsx:10`, non testata); `isValidIsoDate(value: string): boolean` (formato e data di calendario reale); `isInSeason(date: IsoDate): boolean`; `seasonStart(year: number): IsoDate`; `seasonEnd(year: number): IsoDate`; `firstBookableDate(today: IsoDate): IsoDate`; `isBookable(date: IsoDate, today: IsoDate): boolean` (in stagione e non prima di oggi, anche in un anno futuro); `bookableRange(today: IsoDate): { min: IsoDate; max: IsoDate }` (dalla prima data prenotabile alla fine di quella stagione); `nextBookableDates(today: IsoDate, count: number): IsoDate[]` (giorni consecutivi da `firstBookableDate`, mai oltre la fine stagione); `periodOf(date: IsoDate): Period`; `isWeekend(date: IsoDate): boolean`; `formatDateIt(date: IsoDate): string`.
- `pricing.ts`: `type ZoneId = 'prima-fila' | 'centrali' | 'ultime'`; `type SpotType = 'umbrella-2' | 'umbrella-1' | 'sunbed'`; `ZONES: readonly { id: ZoneId; label: string; rows: string; capacity: number }[]`; `SPOT_TYPES: readonly { id: SpotType; label: string }[]`; `priceFor(zone: ZoneId, spot: SpotType, period: Period): number` (euro interi).
- `availability.ts`: `hashString(value: string): number`; `freeSpots(date: IsoDate, zone: ZoneId): number`; `totalFreeSpots(date: IsoDate): number`; `bookingCode(parts: string[]): string`.
- `search.ts`: `bookingSearchSchema` (zod) e `type BookingSearch = { data?: IsoDate; zona?: ZoneId }`; `parseBookingSearch(raw: Record<string, unknown>): BookingSearch`; `resolveBookingStart(search: BookingSearch, today: IsoDate): { date: IsoDate; zone?: ZoneId; adjusted: boolean }`.
- `form.ts`: `isFilled(value: string): boolean`; `isValidPhone(value: string): boolean`.

Valori fissati dalla spec:
- Zone: `prima-fila` "Prima fila", file "1", 8 postazioni; `centrali` "File centrali", file "2–3", 16; `ultime` "Ultime file", file "4–6", 24.
- Tipi: `umbrella-2` "Ombrellone + 2 lettini"; `umbrella-1` "Ombrellone + 1 lettino"; `sunbed` "Solo lettino".
- Periodi: `low` = giugno e 1–15 settembre; `mid` = luglio; `high` = agosto.
- Prezzi `umbrella-2`: prima fila 25/32/40, centrali 20/26/32, ultime 16/20/25 (low/mid/high). `umbrella-1` = stesso meno 5. `sunbed` = 8/10/12 in qualunque zona.

- [ ] **Step 1: Test.** Scrivere i cinque file di test con almeno questi casi:

```ts
// season.test.ts
expect(isInSeason('2027-05-31')).toBe(false)
expect(isInSeason('2027-06-01')).toBe(true)
expect(isInSeason('2027-09-15')).toBe(true)
expect(isInSeason('2027-09-16')).toBe(false)
expect(firstBookableDate('2026-11-27')).toBe('2027-06-01')
expect(firstBookableDate('2027-03-10')).toBe('2027-06-01')
expect(firstBookableDate('2027-07-13')).toBe('2027-07-13')
expect(firstBookableDate('2027-09-16')).toBe('2028-06-01')
expect(isBookable('2027-07-12', '2027-07-13')).toBe(false)
expect(bookableRange('2026-11-27')).toEqual({ min: '2027-06-01', max: '2027-09-15' })
expect(nextBookableDates('2027-09-13', 4)).toEqual(['2027-09-13', '2027-09-14', '2027-09-15'])
expect(nextBookableDates('2026-11-27', 2)).toEqual(['2027-06-01', '2027-06-02'])
expect(periodOf('2027-06-30')).toBe('low'); expect(periodOf('2027-07-01')).toBe('mid')
expect(periodOf('2027-08-31')).toBe('high'); expect(periodOf('2027-09-01')).toBe('low')
expect(isValidIsoDate('2027-02-30')).toBe(false); expect(isValidIsoDate('2028-02-29')).toBe(true)
expect(isValidIsoDate('13/07/2027')).toBe(false)
expect(isWeekend('2027-07-10')).toBe(true); expect(isWeekend('2027-07-12')).toBe(false)
expect(formatDateIt('2027-07-13')).toBe('martedì 13 luglio 2027')

// pricing.test.ts
expect(priceFor('prima-fila', 'umbrella-2', 'high')).toBe(40)
expect(priceFor('centrali', 'umbrella-2', 'mid')).toBe(26)
expect(priceFor('ultime', 'umbrella-1', 'low')).toBe(11)
expect(priceFor('prima-fila', 'sunbed', 'high')).toBe(12)
expect(ZONES.map((zone) => zone.capacity)).toEqual([8, 16, 24])

// availability.test.ts
// stabile: due chiamate uguali danno lo stesso numero
// sempre 0 ≤ freeSpots ≤ capacity per tutte le date della stagione 2027 e tutte le zone
// media dei posti liberi ad agosto < media di giugno (stessa zona)
// media nei weekend < media nei giorni feriali (stagione 2027, zona centrali)
// almeno una data di agosto 2027 con freeSpots(d, 'prima-fila') === 0
// nessuna data di giugno 2027 con freeSpots(d, 'ultime') === 0
// totalFreeSpots(d) === somma delle tre zone
// bookingCode(['2027-07-13','centrali','umbrella-2','Anna']) inizia con 'MD-', è lungo 9 ed è stabile

// search.test.ts
expect(parseBookingSearch({ data: '2027-07-13', zona: 'centrali' })).toEqual({ data: '2027-07-13', zona: 'centrali' })
expect(parseBookingSearch({ data: '2027-02-30', zona: 'vip' })).toEqual({})
expect(parseBookingSearch({ data: 42 })).toEqual({})
expect(resolveBookingStart({}, '2026-11-27')).toEqual({ date: '2027-06-01', zone: undefined, adjusted: true })
expect(resolveBookingStart({ data: '2027-05-20' }, '2026-11-27')).toEqual({ date: '2027-06-01', zone: undefined, adjusted: true })
expect(resolveBookingStart({ data: '2027-07-13', zona: 'ultime' }, '2027-07-01')).toEqual({ date: '2027-07-13', zone: 'ultime', adjusted: false })
expect(resolveBookingStart({ data: '2028-07-13' }, '2027-07-01')).toEqual({ date: '2028-07-13', adjusted: false })
// zona piena: trovare con freeSpots una data di agosto 2027 con prima-fila a 0 e verificare zone === undefined
// data passata in stagione ('2027-07-02' con oggi '2027-07-10') → date === '2027-07-10'

// form.test.ts
expect(isValidPhone('+39 333 123 4567')).toBe(true); expect(isValidPhone('0831 123456')).toBe(true)
expect(isValidPhone('abc')).toBe(false); expect(isValidPhone('12')).toBe(false); expect(isValidPhone(' ')).toBe(false)
expect(isFilled('   ')).toBe(false); expect(isFilled(' Anna ')).toBe(true)
```

- [ ] **Step 2:** `pnpm exec vitest run src/demos/lido/booking` → FAIL (moduli mancanti).
- [ ] **Step 3: Implementazione.** Date sempre come stringhe; giorno della settimana e formattazione via `Date.UTC` e `timeZone: 'UTC'` (niente ora locale tranne `todayIsoDate`). `adjusted` è `true` quando la data dell'indirizzo manca o è stata scartata/spostata. `isValidPhone`: dopo `trim`, solo `+` iniziale, cifre e spazi, da 6 a 13 cifre. `parseBookingSearch` usa `bookingSearchSchema` con `.catch(undefined)` su ciascun campo e toglie le chiavi `undefined`. Disponibilità deterministica, senza `Math.random`:

```ts
// hashString: FNV-1a 32 bit, risultato senza segno
// occupancy = base[periodOf(date)] + (isWeekend(date) ? 0.15 : 0) + (zone === 'prima-fila' ? 0.1 : 0)
//             + ((hashString(`${date}|${zone}`) % 21) - 10) / 100
// base = { low: 0.35, mid: 0.6, high: 0.8 }
// freeSpots = capacity - Math.round(capacity * clamp(occupancy, 0, 1))
// bookingCode = 'MD-' + hashString(parts.join('|')).toString(36).toUpperCase().padStart(6, '0').slice(-6)
```

- [ ] **Step 4:** `pnpm exec vitest run src/demos/lido/booking` → PASS; poi `pnpm exec tsc --noEmit`.
- [ ] **Step 5: Commit** `feat(lido): add season, pricing, availability and booking search logic`.

### Task 3: Guscio della demo (CSS base, intestazione, footer, WhatsApp)

**Files:**
- Create: `src/demos/lido/lido.css`
- Modify: `src/styles.css` (una riga dopo l'import di `classic.css`: `@import "./demos/lido/lido.css" layer(components);`)
- Create: `src/demos/lido/contact.ts`, `src/demos/lido/hours.ts`
- Create: `src/demos/lido/components/LidoPhoto.tsx`, `Header.tsx`, `Footer.tsx`, `WhatsAppDock.tsx`, `NotFound.tsx`
- Create: `src/routes/demo/lido.tsx`, `src/routes/demo/lido/index.tsx` (pagina provvisoria con solo un `h1`, riscritta nel Task 4)
- Create: `src/routes/demo/lido/spiaggia.tsx`, `bar-ristorante.tsx`, `contatti.tsx`, `prenota.tsx` (pagine provvisorie con solo un `h1`, riscritte nei Task 5–8)
- Modify: `src/routeTree.gen.ts` (generato da `pnpm build`, da committare)

**Interfaces:**
- Consumes: Task 1 (logo, font, foto); Task 2 (`parseBookingSearch`). Dimensioni reali del Task 1: le varianti 1200 sono larghe 1200 e alte 805 (`spiaggia-prima-fila`, `spiaggia-servizi`, `bar-bancone`, `ristorante-veranda`), 896 (`spiaggia-lettini`, `bar-colazione`, `bar-cocktail`, `piatto-vongole`, `piatto-frittura`, `piatto-insalata`) e 670 (`aperitivo-tramonto`); `menu-1200` è 864×1152; `logo-600` è 600×257.
- Produces: `LidoPhoto({ name, alt, width?, height, sizes, className?, eager? })` che costruisce `/resources/lido/${name}-600.webp` e `-1200.webp` (stesso schema di `src/demos/osteria/components/Photo.tsx`, con `eager` → `loading="eager"` e `fetchPriority="high"`); `width` (predefinito 1200) va nell'attributo `width` e nel descrittore della variante grande dello `srcset` (`menu` si usa con `width={864}`); `contact.ts` esporta `lidoContact = { address, phone, phoneHref, email, whatsappUrl }`; `hours.ts` esporta `lidoHours: { label: string; value: string }[]` e `seasonLabel = 'Aperti tutti i giorni dal 1° giugno al 15 settembre'`; classi base `.lido-container`, `.lido-btn`, `.lido-btn--dark`, `.lido-btn--ghost`, `.lido-kicker`, `.lido-section`, `.lido-title` (corsivo) usate dalle pagine.

- [ ] **Step 1: `lido.css` base.** `@font-face` per i due font del Task 1 (Montserrat `font-weight: 100 900`), token dei Global Constraints su `[data-demo="lido"]`, tipografia, pulsanti, focus visibile (`outline: 2px solid var(--gold-dark); outline-offset: 2px`), `scroll-margin-top` per le ancore sotto l'intestazione fissa. In `@media (prefers-reduced-motion: reduce)` nessuna animazione né transizione.
- [ ] **Step 2: Layout route.** `src/routes/demo/lido.tsx` come `src/routes/demo/nature.tsx`: `<div data-demo="lido">` con `DemoBar`, `Header`, `<main><Outlet /></main>`, `Footer`, `WhatsAppDock`; `notFoundComponent: LidoNotFound`. Le quattro pagine provvisorie hanno solo un `h1`; `bar-ristorante.tsx` ha anche un elemento con `id="tavolo"`; `prenota.tsx` dichiara già `validateSearch: parseBookingSearch`. Così i `Link` tipizzati dei Task 3–5 passano `tsc`.
- [ ] **Step 3: Header.** Logo `logo-600.webp` (altezza 58px desktop, 44px sotto 820px, `mix-blend-mode: multiply`, link a `/demo/lido`), link Spiaggia, Bar & Ristorante, Contatti, pulsante `--gold-dark` con testo bianco sempre visibile (`--gold` solo per le decorazioni) e intestazione `position: sticky`. Il pulsante, letto da `useLocation().pathname`: sotto `/demo/lido/bar-ristorante` è "Prenota un tavolo" e porta all'ancora `#tavolo` della stessa pagina; altrove è "Prenota" e porta a `/demo/lido/prenota` con `search={{}}`. Sotto 820px i link vanno in un pannello aperto da un pulsante con `aria-expanded` e `aria-controls`; Esc chiude e riporta il focus sul pulsante; il cambio di pagina chiude il pannello.
- [ ] **Step 4: Footer.** Fondo petrolio. Al posto del logo: "Maredolce" in `--font-script` color `--sand-light` e sotto "RELAX BEACH FOOD & DRINK" in `--gold-light`. Colonne orari (`lidoHours`), contatti (`lidoContact`), link alle pagine. Ultima riga: il disclaimer esatto dei Global Constraints.
- [ ] **Step 5: WhatsAppDock.** Pulsante fisso in basso a destra, `--wa`, link `lidoContact.whatsappUrl` con `?text=` "Ciao, vorrei informazioni sul Lido Maredolce" codificato, `target="_blank" rel="noopener"`, `aria-label`. Non copre il footer su 390px (spazio in fondo alla pagina).
- [ ] **Step 6: Verifica.** Gate verdi. L'agente browser su `/demo/lido` a 1440 e 390: logo senza riquadro bianco, pannello mobile da tastiera (Tab, Invio, Esc), su `/demo/lido/bar-ristorante` (per ora la pagina provvisoria) il pulsante dice "Prenota un tavolo". `/demo/osteria`, `/demo/nature` e `/` identici a prima (screenshot a confronto con il ramo di partenza).
- [ ] **Step 7: Commit** `feat(lido): add demo shell with header, footer and WhatsApp dock`.

### Task 4: Home

**Files:**
- Modify: `src/routes/demo/lido/index.tsx`
- Create: `src/demos/lido/components/HeroMedia.tsx`, `HeroBookingBar.tsx`, `SeasonStrip.tsx`
- Create: `src/demos/lido/data/menu.ts` (serve anche al Task 6)
- Create: `src/demos/lido/useTodayIsoDate.ts` (serve anche ai Task 6 e 8)
- Modify: `src/demos/lido/lido.css`

**Interfaces:**
- Consumes: Task 1 (`hero-960` 960×536, `hero-1376` 1376×768, `hero-mobile-480` 480×860, `hero-mobile-768` 768×1376, video 1280×732, foto con le dimensioni del Task 3), Task 2 (`todayIsoDate`, `bookableRange`, `firstBookableDate`, `isInSeason`, `totalFreeSpots`, `ZONES`), Task 3.
- Produces: `useTodayIsoDate(): IsoDate | undefined` (hook con JSDoc: `undefined` prima del montaggio, poi `todayIsoDate()`). `data/menu.ts` esporta `type MenuItem = { name: string; description?: string; price: number }`, `type MenuCategory = { id: string; title: string; groups: { title: string; items: MenuItem[] }[] }`, `lidoMenu: MenuCategory[]` con le categorie `colazione`, `pranzo` (gruppi Primi, Secondi di mare, Insalate e friselle), `bar` (gruppi Caffetteria, Cocktail, Analcolici), `aperitivo`, e `menuHighlights: MenuItem[]` (4 voci per la home, riferimenti alle voci di `lidoMenu`, non copie); `allergenNote: string`.

- [ ] **Step 1: HeroMedia.** Prima del montaggio e sotto 768px: `<picture>` con `hero-mobile-480/768.webp` sotto 768px e `hero-960/1376.webp` sopra, `eager`. Dopo il montaggio, solo se `matchMedia('(min-width: 768px)')` è vero e `prefers-reduced-motion: reduce` è falso: `<video autoPlay muted loop playsInline poster="/resources/lido/hero-1376.webp">` con sorgenti `hero.webm` e `hero.mp4`, `aria-hidden="true"`. Video e poster con `object-fit: cover` (il poster ha proporzioni un po' diverse dal video). Sfumatura come nel mockup: `linear-gradient(180deg, rgba(22,52,63,.05) 30%, rgba(22,52,63,.65))`. Altezza `78vh`, minimo 520px.
- [ ] **Step 2: HeroBookingBar.** Testi sopra il video: occhiello "RELAX · BEACH · FOOD & DRINK", `h1` "Il tuo posto al mare" in corsivo. Barra bianca con campo data (`min`/`max` da `bookableRange` sulla data di `useTodayIsoDate()`, disabilitato e vuoto finché non c'è la data di oggi, poi preimpostato a `firstBookableDate`), select zona (le tre `ZONES`, predefinita `centrali`) e pulsante "Vedi posti liberi" che naviga a `/demo/lido/prenota` con `search={{ data, zona }}`. Etichette visibili sui campi.
- [ ] **Step 3: SeasonStrip.** Fascia `--sand`: a sinistra `seasonLabel` e l'orario della spiaggia letto da `lidoHours`; a destra un badge (`--free-bg`/`--free-text`), calcolato dopo il montaggio con `useTodayIsoDate()`: in stagione "Oggi {totalFreeSpots(oggi)} posti liberi", fuori stagione "Apriamo il 1° giugno".
- [ ] **Step 4: Sezioni.** Come `home-preview.html`: tre card (Spiaggia → `/demo/lido/spiaggia`, foto `spiaggia-prima-fila`; Il bar → `/demo/lido/bar-ristorante`, foto `bar-bancone`; Il ristorante → `/demo/lido/bar-ristorante` con hash `tavolo`, foto `piatto-vongole`, testo link "Prenota un tavolo →"); fascia aperitivo con sfondo `aperitivo-tramonto` (occhiello "VENERDÌ E SABATO", titolo "Aperitivo al tramonto", testo con gli orari letti da `lidoHours`, pulsante "Scrivici su WhatsApp"); blocco menu con foto `menu` (`width={864}`), le 4 `menuHighlights` e il pulsante "Sfoglia il menu" verso `/demo/lido/bar-ristorante` con hash `menu`. Scrivere `data/menu.ts` completo (piatti e prezzi realistici a scelta del builder) e la `allergenNote`.
- [ ] **Step 5: Verifica.** Gate verdi. L'agente browser su `/demo/lido` a 1440, 1024 e 390: il video parte muto a 1440; a 390 c'è la foto verticale e nessuna richiesta a `hero.mp4`/`hero.webm` nella rete; con `reducedMotion: 'reduce'` a 1440 nessun `<video>`; la barra porta a `/demo/lido/prenota?data=…&zona=centrali` (per ora la pagina provvisoria del Task 3); console senza avvisi di idratazione; confronto con `home-preview.html`.
- [ ] **Step 6: Commit** `feat(lido): add home with hero video, booking bar and highlights`.

### Task 5: Pagina Spiaggia

**Files:**
- Modify: `src/routes/demo/lido/spiaggia.tsx` (pagina provvisoria del Task 3)
- Create: `src/demos/lido/components/PriceTable.tsx`
- Create: `src/demos/lido/data/beach.ts`
- Modify: `src/demos/lido/lido.css`
- Modify: `src/routeTree.gen.ts` (generato da `pnpm build`, da committare se cambia)

**Interfaces:**
- Consumes: Task 1 (`spiaggia-lettini` 1200×896, `spiaggia-servizi` 1200×805), Task 2 (`ZONES`, `SPOT_TYPES`, `priceFor`), Task 3.
- Produces: `data/beach.ts` esporta `beachServices: { icon: LucideIcon; title: string; text: string }[]` (8 servizi della spec: ombrelloni e lettini, docce calde, cabine, bagnino, wifi, servizio bar all'ombrellone, parcheggio, accesso per carrozzine) e `beachRules: string[]`.

- [ ] **Step 1:** pagina con intro (foto `spiaggia-lettini` con `eager`, titolo, testo), griglia dei servizi con icone lucide, `PriceTable`, regole in breve (lista, nessun PDF), foto `spiaggia-servizi`, e il pulsante "Prenota l'ombrellone" verso `/demo/lido/prenota` con `search={{}}`.
- [ ] **Step 2: PriceTable.** Tabella vera (`<table>`, `<caption>`, `<th scope>`) generata da `ZONES` × periodi con `priceFor` per `umbrella-2`, i periodi scritti come "Giugno e 1–15 settembre", "Luglio", "Agosto". Sotto, una riga con "Ombrellone + 1 lettino: 5 € in meno. Solo lettino: 8 / 10 / 12 €.", con gli importi calcolati da `priceFor` (differenza tra `umbrella-2` e `umbrella-1`, prezzi di `sunbed` per periodo), e "Abbonamenti settimanali e stagionali su richiesta." A 390px la tabella si legge senza zoom (scorrimento orizzontale del solo contenitore ammesso).
- [ ] **Step 3: Verifica.** Gate verdi. L'agente browser a 1440 e 390: i prezzi della tabella coincidono con la spec (prima fila agosto 40 €, ultime giugno 16 €).
- [ ] **Step 4: Commit** `feat(lido): add beach page with services and price list`.

### Task 6: Pagina Bar & Ristorante e prenotazione del tavolo

**Files:**
- Modify: `src/routes/demo/lido/bar-ristorante.tsx` (pagina provvisoria del Task 3)
- Create: `src/demos/lido/components/MenuList.tsx`, `TableBookingForm.tsx`
- Modify: `src/demos/lido/lido.css`
- Modify: `src/routeTree.gen.ts` (generato da `pnpm build`, da committare se cambia)

**Interfaces:**
- Consumes: Task 1 (`bar-colazione`, `bar-cocktail`, `piatto-frittura`, `piatto-insalata` 1200×896; `bar-bancone`, `ristorante-veranda` 1200×805; `aperitivo-tramonto` 1200×670; `menu` 864×1152), Task 2 (`bookableRange`, `firstBookableDate`, `isBookable`, `formatDateIt`, `isFilled`, `isValidPhone`), Task 4 (`lidoMenu`, `allergenNote`, `useTodayIsoDate`).

- [ ] **Step 1: Pagina.** Sezioni: bar e colazioni (foto `bar-colazione` con `eager`, `bar-bancone`, orari del bar), pranzo in veranda (foto `ristorante-veranda`, `piatto-frittura`, `piatto-insalata`), aperitivo al tramonto (foto `aperitivo-tramonto`; `bar-cocktail` come seconda immagine), menu completo (`id="menu"`, copertina `menu` con `width={864}`, `MenuList`), prenotazione del tavolo (`id="tavolo"`). La pagina deve funzionare da sola per chi ha solo un bar: niente testi che diano per scontata la spiaggia.
- [ ] **Step 2: MenuList.** Una scheda per categoria (pulsanti con `role="tab"`, `aria-selected`, frecce sinistra/destra tra le schede), voci con nome, descrizione e prezzo `€ 16`, `allergenNote` in fondo.
- [ ] **Step 3: TableBookingForm.** Campi: data (stessi limiti e stessa logica "dopo il montaggio" della barra dell'hero, con `useTodayIsoDate()`), ora (`12:30`, `13:00`, `13:30`, `14:00`), persone (1–10), nome, telefono. All'invio: se `!isFilled` o `!isValidPhone` o `!isBookable(data, oggi)` → messaggio in `role="alert"` "Controlla data, nome e telefono."; altrimenti conferma con `formatDateIt`, ora e persone, e la riga "Demo: nessuna prenotazione reale". Nessun invio di dati.
- [ ] **Step 4: Verifica.** Gate verdi. L'agente browser a 1440, 1024 e 390: dalla home "Prenota un tavolo →" arriva a `#tavolo` non coperto dall'intestazione; il pulsante dell'intestazione qui dice "Prenota un tavolo"; il form con telefono "abc" mostra l'errore, con dati validi mostra la conferma; schede del menu da tastiera.
- [ ] **Step 5: Commit** `feat(lido): add bar and restaurant page with menu and table booking`.

### Task 7: Pagina Contatti

**Files:**
- Modify: `src/routes/demo/lido/contatti.tsx` (pagina provvisoria del Task 3)
- Create: `src/demos/lido/components/ContactForm.tsx`, `MapSketch.tsx`
- Modify: `src/demos/lido/booking/form.ts`, `form.test.ts`
- Modify: `src/demos/lido/lido.css`
- Modify: `src/routeTree.gen.ts` (generato da `pnpm build`, da committare se cambia)

**Interfaces:**
- Consumes: Task 2 (`isFilled`), Task 3 (`lidoContact`, `lidoHours`, `seasonLabel`).
- Produces: in `form.ts`, `isValidEmail(value: string): boolean` (dopo `trim`: un solo `@`, parte locale e dominio non vuoti). Casi in `form.test.ts`: `'anna@example.it'` e `' anna@example.it '` validi; `'anna'`, `'@example.it'`, `'anna@'`, `'a@b@c.it'` e `' '` non validi.

- [ ] **Step 1:** pagina con orari di stagione, indirizzo, telefono (`tel:`), WhatsApp, email (`mailto:`) e `MapSketch`: SVG inline disegnato a mano (linea di costa, lungomare, segnaposto del lido, scritta "Lido Maredolce"), con `role="img"` e `aria-label`, nessun servizio esterno.
- [ ] **Step 2: ContactForm.** Nome, email, messaggio; obbligatori con `isFilled`, email con `type="email"` e `isValidEmail`; errore in `role="alert"`, conferma finta "Grazie, ti rispondiamo entro un giorno. (Demo: nessun messaggio inviato)".
- [ ] **Step 3: Verifica.** Gate verdi; agente browser a 1440 e 390.
- [ ] **Step 4: Commit** `feat(lido): add contact page with sketch map and form`.

### Task 8: Pagina Prenota (PORT-15, interfaccia)

**Files:**
- Modify: `src/routes/demo/lido/prenota.tsx` (pagina provvisoria del Task 3)
- Create: `src/demos/lido/components/BeachBooking.tsx` (ed eventuali sotto-componenti `BookingDayPicker.tsx`, `ZonePicker.tsx`, `BookingSummary.tsx` nella stessa cartella)
- Modify: `src/demos/lido/booking/season.ts`, `season.test.ts`
- Modify: `src/demos/lido/lido.css`
- Modify: `src/routeTree.gen.ts` (generato da `pnpm build`, da committare se cambia)

**Interfaces:**
- Consumes: tutto il Task 2; Task 3 (`lidoContact.whatsappUrl`); Task 4 (`useTodayIsoDate`).
- Produces: in `season.ts`, `formatShortDateIt(date: IsoDate): string` (via `Date.UTC`, es. "sab 10/7"). Caso in `season.test.ts`: `expect(formatShortDateIt('2027-07-10')).toBe('sab 10/7')`.
- Route: `createFileRoute('/demo/lido/prenota')({ validateSearch: parseBookingSearch, component })`.

- [ ] **Step 1: Stato iniziale.** Dopo il montaggio, con la data di `useTodayIsoDate()`: `resolveBookingStart(Route.useSearch(), oggi)`. Prima: uno scheletro con i titoli dei passi e nessuna data. Se `adjusted` e la data di oggi è fuori stagione, riga in evidenza: "La stagione apre il 1° giugno {anno}: puoi già scegliere il tuo posto." (`anno` da `firstBookableDate`).
- [ ] **Step 2: Passi** in un'unica pagina, ognuno con un titolo numerato:
  1. Giorno: 4 scorciatoie da `nextBookableDates` (testo breve da `formatShortDateIt`, es. "sab 10/7") più un campo data con `bookableRange`; se la data risolta è oltre `bookableRange(oggi).max`, il `max` del campo è `seasonEnd(anno della data risolta)`; date non prenotabili rifiutate.
  2. Zona: tre schede (`ZONES`) con righe, `freeSpots` e prezzo `priceFor(zona, 'umbrella-2', periodo)` con l'etichetta "Ombrellone + 2 lettini", come in `beach-map.html` (es. "€ 40"); con 0 posti la scheda è disabilitata e dice "Completo".
  3. Postazione: tre opzioni (`SPOT_TYPES`) con il prezzo per data e zona scelte.
  4. Riepilogo: data (`formatDateIt`), zona, postazione, totale; campi nome e telefono (`isFilled`, `isValidPhone`, errore in `role="alert"`); riga "Siete in tanti? Scriveteci su WhatsApp" con link; pulsante "Invia richiesta".
  5. Conferma (sostituisce il form): codice `bookingCode([data, zona, postazione, nome])`, riepilogo, "Il numero dell'ombrellone lo assegna il lido all'arrivo." e "Demo: nessuna prenotazione reale". Pulsante "Nuova prenotazione" che riparte dal passo 1.
  Cambiando giorno, una zona diventata piena si deseleziona. Il cambio di data o zona aggiorna l'indirizzo con `navigate({ search, replace: true })`.
- [ ] **Step 3: Accessibilità.** Scorciatoie, zone e postazioni sono gruppi di radio (`fieldset`/`legend`, input radio nativi stilizzati). Il passaggio a conferma sposta il focus sul titolo della conferma.
- [ ] **Step 4: Verifica.** Gate verdi. L'agente browser a 1440, 1024 e 390, con il flusso completo dalla data alla conferma, e questi indirizzi: `/demo/lido/prenota` (fuori stagione: riga "La stagione apre…", data 1° giugno); `?data=2027-02-30&zona=vip` (nessun errore, come senza parametri); una data di agosto 2027 con prima fila piena (scheda "Completo" non selezionabile, anche con `zona=prima-fila`); `?data=2027-07-13&zona=ultime` (preselezionati). Console senza avvisi di idratazione. Su 390 nessuno zoom necessario.
- [ ] **Step 5: Commit** `feat(lido): add umbrella booking page by zone`.

### Task 9: Card nella home demo e verifica finale

**Files:**
- Modify: `src/routes/index.tsx` (array `demos`, dopo la voce `/demo/osteria`)
- Create: `public/resources/lido.webp`

- [ ] **Step 1: Anteprima.** L'agente browser fotografa `/demo/lido` a 1185×900 (solo la prima schermata, video fermo sul primo fotogramma o poster). Se `%TEMP%\lido-assets\` manca, ricrearlo (`npm init -y && npm i sharp`). Lo script in `%TEMP%\lido-assets\` la converte in `public/resources/lido.webp` 1185×900, `quality: 80`.
- [ ] **Step 2: Card.** Voce `{ to: '/demo/lido', title: 'Lido Maredolce — Spiaggia, bar e ristorante', description: 'Sito per uno stabilimento balneare con bar e ristorante: prenotazione dell’ombrellone per zona, menu, tavolo e aperitivo al tramonto.', image: '/resources/lido.webp' }`.
- [ ] **Step 3: Gate completo** tramite `gate-runner`: `pnpm test` (tutta la suite), `pnpm build`, poi `pnpm exec tsc --noEmit`.
- [ ] **Step 4: Verifica finale.** L'agente browser: home demo `/` con la nuova card e griglia in ordine a 1440 e 390; tutte e cinque le pagine del Lido a 1440, 1024 e 390; contrasto di pulsanti e testi piccoli (controllo con gli strumenti del browser sui colori calcolati); `/demo/classic`, `/demo/nature`, `/demo/essential`, `/demo/osteria` identiche al ramo di partenza.
- [ ] **Step 5: Commit** `feat(lido): add Lido Maredolce card to the demo home`, poi push del ramo `feature/lido-maredolce` (nessuna PR e nessun merge senza l'OK di Mara).
