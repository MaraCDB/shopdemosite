# Demo Classic "Boutique" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ridisegnare la demo Classic (`/demo/classic`) come nel mockup approvato, con CSS isolato, tema unico e palette sostituibile da un solo blocco di variabili.

**Architecture:** Un file `src/demos/classic/classic.css` con tutte le regole sotto `[data-demo="classic"]`, importato in `src/styles.css` come le altre demo. Componenti React nuovi per le sezioni della home, un hook `useCarousel` condiviso dai due carousel. Header e Footer riscritti. Le pagine interne cambiano solo colori e font.

**Tech Stack:** TanStack Start + Router, React 19, Tailwind 4, TypeScript strict, lucide-react, sharp (solo per le immagini).

**Spec:** `docs/superpowers/specs/2026-11-26-classic-redesign-design.md`. Riferimento visivo e sorgente di CSS/HTML/JS da portare: `docs/mockups/classic-a-boutique.html` (non tracciato, mai da stageare).

## Global Constraints

- Repo `C:\Users\Mara\Workspace\shopdemosite`, branch `redesign/comic-continuity`. Nessun push, nessun merge. Nessun commit nei task 1-5: un solo commit locale nel task 6, dopo l'ok di Mara.
- Mai stageare `docs/mockups/`, `.playwright-mcp/`, `.superpowers/`. Stage solo con percorsi espliciti.
- Tema unico: nessuna variante chiara/scura, nessun toggle.
- Ogni regola CSS sotto `[data-demo="classic"]`; nessun selettore di elemento nudo (`header`, `nav`, `a`) che colpisca le pagine interne: usare classi (`.site-header`, `.site-nav`).
- Font: solo `public/fonts/jost.woff2` e `public/fonts/cormorant-garamond-600-italic.woff2`, `font-display: swap`. Nessun file font nuovo.
- Nessun commento nel codice. Nomi in inglese; testi visibili in italiano.
- Disclaimer nel footer: "Demo con dati fittizi. Le foto sono generate con l'intelligenza artificiale." Anno calcolato con `new Date().getFullYear()`.
- Le altre demo (`/`, nature, essential, osteria) non devono cambiare.
- Gate (tsc, build) e browser solo tramite gli agenti `gate-runner` e `browser`. Niente screenshot se Mara non li chiede: i controlli browser usano misure DOM e console.
- Il repo non ha test runner: nessuna infrastruttura di test nuova.

## Review Focus

- Carousel con una sola card visibile o contenuto più stretto del contenitore: le frecce non devono rompere lo scroll né dare NaN.
- `prefers-reduced-motion`: nessun auto-scroll.
- Prodotto senza `salePrice`: la card non mostra "Prezzo originario" né bandierina.
- Larghezza 390px: nessuno scroll orizzontale della pagina, menù hamburger apribile, fascia categorie scorrevole col tocco.
- Pagina Download: il PDF integrato resta presente e visibile con i nuovi colori.
- Fascia marchi: nessuno scatto a fine giro (due gruppi identici) e nessun overflow orizzontale della pagina.

---

### Task 1: Fondamenta (CSS, font, token, dati, immagine)

**Files:**
- Create: `src/demos/classic/classic.css`, `src/demos/classic/lib/formatPrice.ts`, `public/resources/classic_uomo.webp`
- Modify: `src/styles.css` (import dopo la riga 4; rimuovere il blocco `[data-demo="classic"]` alle righe 20-32), `src/demos/classic/data/products.ts`

**Interfaces:**
- Produces: `formatPrice(value: number): string` (es. `151,2` → `"151,20 €"`, via `Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' })`); campi opzionali su `Product`: `isNew?: boolean`, `salePrice?: number`, `lowestPrice30d?: number`; classi CSS base `.site-header`, `.site-nav`, `.wrap`, `.btn`, `.btn--ghost` e i token sotto.

- [ ] **Step 1: Baseline "prima".** Con l'agente `browser` su `http://localhost:3000` (dev server), per `/demo/classic`, `/demo/classic/products`, `/demo/classic/offers`, `/demo/classic/contact`, `/demo/classic/download` e per `/demo/nature` a 1440, 1024 e 390 px, registra: errori console, `document.documentElement.scrollWidth <= innerWidth`, `getComputedStyle(document.querySelector('[data-demo]')).fontFamily` e `backgroundColor`, presenza di un `iframe`/`embed`/`object` PDF in `/download`. Conserva la tabella: serve al task 6.
- [ ] **Step 2: Token e font in `classic.css`.** Blocco `[data-demo="classic"]` con i token della spec, palette "Attico in ardesia" (`--paper #F2EEE7`, `--ink #1C1F24`, `--marble #3A4452`, `--brass #C79C5A`, `--brass-soft #E2C08A`, `--oak #9AA3AD`, `--mute #5A6370`, `--line #D8D2C7`, `--sale #B3261E`), `--script`, `--page: 1360px`, `--m: clamp(16px,4vw,56px)`, e le variabili legacy `--bg`, `--surface`, `--text`, `--muted`, `--primary`, `--primary-contrast`, `--accent`, `--border`, `--font-head`, `--font-body` rimappate sui nuovi token. `@font-face` Jost (weight `100 900`) e Cormorant Garamond 600 italic con URL `/fonts/...`. Usare famiglie con nomi propri (`"Classic Jost"`, `"Classic Cormorant"`) per non collidere con le dichiarazioni di Nature.
- [ ] **Step 3: Import e pulizia in `src/styles.css`.** `@import "./demos/classic/classic.css" layer(components);` e rimozione del vecchio blocco classic.
- [ ] **Step 4: Dati.** Aggiungere i tre campi opzionali a `Product`. Marcare `isNew: true` i prodotti con id 1, 2, 5, 10, 11, 13. `salePrice` e `lowestPrice30d` (stesso valore) per id 1 → 151.2, id 5 → 55.2, id 11 → 103.2 (-20%). Nessun altro campo cambia.
- [ ] **Step 5: `formatPrice`** in `src/demos/classic/lib/formatPrice.ts` come da Interfaces.
- [ ] **Step 6: Immagine.** Da `C:\Users\Mara\Workspace\cuore-di-bosco\tools\images` convertire `C:\Users\Mara\Workspace\_materiale\demo\classic_uomo.jpg` in `public/resources/classic_uomo.webp` (larghezza 1600, qualità 80) con sharp. Annotare larghezza e altezza finali per l'uso nel task 4.
- [ ] **Step 7: Verifica.** `gate-runner`: `npx tsc --noEmit` PASS.

### Task 2: Hook `useCarousel` e componente frecce

**Files:**
- Create: `src/demos/classic/useCarousel.ts`

**Interfaces:**
- Produces: `useCarousel(options: { itemSelector: string; autoScroll: boolean }): { trackRef: RefObject<HTMLDivElement | null>; wrapperProps: { onMouseEnter: () => void; onMouseLeave: () => void }; scrollBy: (direction: 1 | -1) => void }`. Il chiamante mette `trackRef` sulla traccia, spalma `wrapperProps` sul contenitore e collega le frecce a `scrollBy`.

- [ ] **Step 1: Implementare l'hook** portando la logica di `setupCarousel` dal mockup (`docs/mockups/classic-a-boutique.html`, script in fondo) con questi vincoli: passo = larghezza del primo elemento che corrisponde a `itemSelector` + `(parseFloat(columnGap) || 0)`; "fine" = `scrollLeft + clientWidth >= scrollWidth - 2`; "inizio" = `scrollLeft <= paddingLeft + 2`; avanti alla fine → `scrollTo({ left: 0 })`, indietro all'inizio → `scrollTo({ left: scrollWidth })`; intervallo da 2200 ms avviato solo su `onMouseEnter` senza scroll immediato, fermato su `onMouseLeave` e allo smontaggio, riavviato a ogni `scrollBy` chiamato da una freccia; nessun intervallo se `autoScroll` è falso o `matchMedia('(prefers-reduced-motion: reduce)').matches`.
- [ ] **Step 2: Verifica.** `gate-runner`: `npx tsc --noEmit` PASS. Il comportamento si prova nel task 4.

### Task 3: Header, barra promo, Footer

**Files:**
- Modify: `src/demos/classic/components/Header.tsx`, `src/demos/classic/components/Footer.tsx`, `src/routes/demo/classic.tsx`, `src/demos/classic/classic.css`
- Create: `src/demos/classic/components/PromoBar.tsx`

**Interfaces:**
- Consumes: token e classi del task 1.
- Produces: `PromoBar()` (nessuna prop), fondo `--ink`.

- [ ] **Step 1: `PromoBar`.** Testo "Saldi di primavera: **-20% su tutto** con il codice SPRING20" (il grassetto in ottone chiaro `#E7C878`).
- [ ] **Step 2: `Header`.** Riscrittura con classe `.site-header` (sticky, z-index sopra al contenuto). Logotipo testuale `Small<i>.</i>Business` (punto in ottone) con `Link` a `/demo/classic`; menù Home, Prodotti, Offerte, Contatti, Download (stessi `to` di oggi) con voce attiva sottolineata in ottone tramite `activeProps`; a destra icone Facebook, Instagram, Twitter (lucide, link esterni come oggi, `aria-label`) e `Carrello` con badge `2` che porta a `/demo/classic/products`. Sotto i 900px: menù e social nascosti, hamburger (stato `menuOpen` come oggi) con pannello che elenca le 5 voci.
- [ ] **Step 3: `Footer`.** Su fondo `--ink` (testo `#CBD0D6`, titoli bianchi, riga legale `#9AA3AD` con filo `#4D5868`), stesso contenuto di oggi: nome "Small Business" in `--script`, blurb, Contatti (indirizzo, telefono, email, con le stesse icone lucide), Orari (Lun–Ven 9:00–18:00, Sabato 10:00–16:00, Domenica Chiuso), icone social, riga legale con il disclaimer dei vincoli. Tre colonne da 900px in su, una colonna sotto.
- [ ] **Step 4: Layout.** In `src/routes/demo/classic.tsx` l'ordine resta `DemoBar`, poi `PromoBar`, `Header`, `main`, `Footer`.
- [ ] **Step 5: CSS.** In `classic.css` regole per `.site-header`, `.site-nav`, `.promo`, `.cart`, `.site-social`, footer, hamburger e pannello mobile, portate dal mockup (righe CSS di `.top`, `header`, `nav`, `.cart`, `.hright`, `.hsocial`, `.foot`, `.legalbar`) con selettori scoped.
- [ ] **Step 6: Verifica.** `gate-runner`: `npx tsc --noEmit` PASS.

### Task 4: Sezioni della home

**Files:**
- Create: `src/demos/classic/components/{Hero,ServiceBand,CategoryStrip,NewArrivals,OffersBand,GiftBanner,VisitSection,BrandsMarquee}.tsx`
- Modify: `src/routes/demo/classic/index.tsx`, `src/demos/classic/classic.css`

**Interfaces:**
- Consumes: `useCarousel`, `formatPrice`, `Product.isNew/salePrice/lowestPrice30d`, `categories`, `offers` (default export di `data/offers.ts`), `public/resources/classic_uomo.webp`.
- Produces: otto componenti senza prop (`Hero`, `ServiceBand`, `CategoryStrip`, `NewArrivals`, `OffersBand`, `GiftBanner`, `VisitSection`, `BrandsMarquee`), le sezioni con titolo accessibile.

- [ ] **Step 1: `Hero` e `ServiceBand`.** `Hero`: due colonne 5fr/7fr, pannello testo `--ink` con contenuto allineato a destra (padding `44px 48px 44px var(--m)`; a sinistra sotto i 900px), titolo `--script` "Capi scelti con cura, per ogni stagione.", testo e due CTA (testi e link come nel mockup, verso `/demo/classic/products` e `/demo/classic/offers`), foto `/resources/shop3.png` con etichetta orari stazione FS. `ServiceBand`: fascia `--brass`, testo `--ink`, tre voci "Spedizione gratuita da 59 €", "Reso entro 30 giorni", "Ritiro in negozio alla stazione" separate da rombi (`◆`).
- [ ] **Step 2: `CategoryStrip`.** Titolo "Acquista per categoria", link "Tutti i prodotti", traccia con le 4 `categories` come pannelli da 1/3 di larghezza e 415px di altezza (gradiente, "Esplora ora", `Link` a `/demo/classic/products/category/$category`), frecce `‹ ›` con `aria-label`, `useCarousel({ itemSelector: '.cat', autoScroll: true })`, `scrollbar-width: none`, scroll-snap.
- [ ] **Step 3: `NewArrivals`.** Sfondo sfocato da `/resources/classic_uomo.webp`, pannello foto a sinistra (colonna al 26%) con maschera, fascia con `margin-left: max(var(--m), calc((100vw - var(--page))/2 + var(--m)))` e angoli arrotondati solo a sinistra, così arriva al bordo destro, binario con i prodotti `isNew` (ordine dell'array) come card: cuore decorativo, bandierina "OFFERTA" e blocco "Prezzo originario / Ultimo prezzo più basso" solo se c'è `salePrice`, categoria, nome, prezzo (rosso se in offerta), `Link` al dettaglio. `useCarousel({ itemSelector: '.card', autoScroll: true })`. `width`/`height` sull'immagine di sfondo come annotati nel task 1; `loading="lazy"`.
- [ ] **Step 4: `OffersBand`.** Fascia `--ink` a 3 colonne, una per offerta di `offers.ts`; cifra, titolo, testo breve e codice copiati dal mockup (righe 185-188) in una costante per codice offerta (SPRING20, B2G1FREE, NEWTEN).
- [ ] **Step 5: `GiftBanner`, `VisitSection`, `BrandsMarquee`.** `GiftBanner`: fascia con sfumatura `#E6D2AC` → `--paper` → `#E6D2AC`, testo "L'idea perfetta?", titolo `--script` "Small Business Gift Card", pulsante nero "Acquista ora →" (`Link` a `/demo/classic/offers`), due SVG di carta regalo ai lati (copiare dal mockup, nascosti sotto i 900px). `VisitSection`: foto `/resources/shop1.png` su fondo `--ink` con testo chiaro, bottone `Link` a `/demo/classic/contact` oro (`--brass`) con testo `--ink`, `margin-top: 0`. `BrandsMarquee`: fascia `--brass` con gli otto nomi (Nordlane, Casa Tessile, Maison Alba, Vettore, Lana & Filo, Atelier Nove, Boscaro, Terre Alte) in `--script` corsivo, due gruppi identici (il secondo `aria-hidden`) in una traccia con animazione CSS `translateX(-50%)` di 40 s lineare infinita, pausa all'hover, nessuna animazione con `prefers-reduced-motion`.
- [ ] **Step 6: Home.** `src/routes/demo/classic/index.tsx` rende nell'ordine Hero, ServiceBand, CategoryStrip, NewArrivals, OffersBand, GiftBanner, VisitSection, BrandsMarquee; rimuovere `Carousel`, `heroSlides` e il blocco titolo/griglia.
- [ ] **Step 7: CSS** della home portata dal mockup con selettori scoped, breakpoint a 900px come nel mockup (frecce nascoste, colonne impilate). Spazi come nel mockup: `section` con 16px sopra, titoli con 16px sotto.
- [ ] **Step 8: Verifica.** `gate-runner`: `npx tsc --noEmit` PASS. Poi agente `browser` a 1440 px sul dev server, solo misure: la fascia "Nuovi arrivi" tocca il bordo destro (`getBoundingClientRect().right === innerWidth`); la traccia marchi si sposta nel tempo; per entrambi i carousel frecce avanti/indietro con wraparound (`scrollLeft` prima/dopo), auto-scroll al passaggio dopo ~2,6 s e nessuno scroll a 300 ms, nessun errore in console.

### Task 5: Pagine interne

**Files:**
- Modify: `src/routes/demo/classic/{products/index.tsx,products/$productId.tsx,products/category/$category.tsx,offers.tsx,contact.tsx,download.tsx}`, `src/demos/classic/components/OfferCard.tsx`, `src/demos/classic/classic.css`

**Interfaces:**
- Consumes: token del task 1.

- [ ] **Step 1: Sostituire i colori fissi.** In questi file le classi Tailwind con colori fissi (`bg-white`, `text-gray-*`, `bg-gray-*`, `border-gray-*`, `*-blue-*`, `bg-blue-*`) passano ai token tramite utility con variabili (`bg-[var(--paper)]`, `text-[var(--ink)]`, `text-[var(--mute)]`, `border-[var(--line)]`, bottoni primari `bg-[var(--brass)]`) e i titoli di pagina a `font-[family-name:var(--script)]`. Struttura, testi e comportamenti invariati; nessuna classe layout cambia.
- [ ] **Step 2: Download.** Il PDF integrato resta com'è e visibile; verificare dopo la modifica che l'elemento esista ancora.
- [ ] **Step 3: Verifica.** `gate-runner`: `npx tsc --noEmit` PASS. Controllo con grep che in questi file non restino `blue-`, `gray-` o `bg-white`, tranne dove il colore è dentro un'immagine o un canvas del buono (`OfferCard`).

### Task 6: Anteprima, verifica finale, chiusura

**Files:**
- Modify: `public/resources/classic.webp`
- Update: `C:\Users\Mara\.claude\projects\c--Users-Mara-Workspace-PortfolioMara\memory\comic-redesign.md` e Archivist `comic-redesign`

- [ ] **Step 1: Gate.** `gate-runner`: `npx tsc --noEmit` e `npm run build` PASS (ESLint non è configurato nel repo: segnalarlo nel verdetto).
- [ ] **Step 2: Browser dopo.** Agente `browser`, stesse route, larghezze e misure dello step 1 del task 1, più: a 390 px menù hamburger apribile e nessuno scroll orizzontale; `/demo/nature` con `fontFamily` e `backgroundColor` identici alla baseline; `/download` ancora con il PDF integrato; nessun errore in console. Riportare la tabella prima/dopo.
- [ ] **Step 3: Anteprima.** Con sharp rifare `public/resources/classic.webp` a 1185x900 dal viewport della home (agente `browser` per la cattura, sharp per ritaglio e conversione).
- [ ] **Step 4: Approvazione.** Chiedere a Mara di provare la demo e approvare. Se vuole cambiare palette: sostituire solo il blocco di token del task 1, step 2.
- [ ] **Step 5: Chiusura.** Dopo l'ok di Mara: aggiornare MEMORY e Archivist, aggiornare PORT-7 (evidenze, DoD) e fare un solo commit locale con `git add` esplicito dei file toccati più spec e piano. Messaggio suggerito: `feat: redesign Classic demo with boutique style`. Nessun trailer Co-Authored-By. Nessun push.
