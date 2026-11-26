# Demo Nature: foto vere e restyling — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** dare alla demo Nature (`/demo/nature`) foto vere, il nuovo logo, un aspetto originale (barra laterale + menù a pannello, hero a carosello, home a blocchi) e una nuova pagina Ordina.

**Architecture:** un CSS dedicato `src/demos/nature/nature.css`, importato in `src/styles.css` come `layer(components)` e tutto prefissato `[data-demo="nature"]`, come `osteria.css` ed `essential.css`. I componenti Nature vengono riscritti con classi di quel file (niente utility Tailwind nei file Nature toccati). Le foto sono webp generate una tantum da uno script Node usa e getta fuori dal repo.

**Tech Stack:** React + TanStack Router (Vite, file routes, `routeTree.gen.ts` rigenerato dal router plugin), CSS puro, `sharp` e pacchetti `@fontsource` solo nello script temporaneo (mai dipendenze del repo), pnpm.

**Spec:** `docs/superpowers/specs/2026-11-26-nature-restyle-design.md`. Mockup di riferimento: `docs/mockups/nature/home-v4.html` (aprirlo nel browser; non tracciato).

## Global Constraints

- Branch `redesign/comic-continuity`, solo commit locali. Mai push, mai merge.
- Mai in stage: `docs/mockups/`, `.playwright-mcp/`, `.superpowers/`. Usare `git add` con percorsi espliciti, mai `git add -A` o `.`.
- File CRLF nella copia di lavoro e LF nel repo: prima di ogni commit `git diff --cached --stat` deve mostrare solo i file del task, senza file con tutte le righe cambiate.
- Messaggi di commit in inglese, Conventional Commits, senza trailer `Co-Authored-By`.
- Il dev server di Mara su `:3000` non va mai fermato o riavviato. I controlli nel browser usano quello.
- Tema unico: nessuna variante chiaro/scuro, nessun `prefers-color-scheme`.
- Ogni selettore di `nature.css` è prefissato `[data-demo="nature"]`, a parte `@font-face`, `@keyframes` e il contenuto delle `@media`, che resta prefissato. `/`, `/demo/classic`, `/demo/essential` e `/demo/osteria` non devono cambiare.
- `nature.css` deve definire `--bg`, `--text` e `--font-body` su `[data-demo="nature"]`, perché la regola globale `[data-demo]` di `src/styles.css` li legge.
- Palette: carta `#F4F1E6`, verde bosco `#2F4F34`, terracotta decorativa `#C8683A`, fondo della targhetta `#A9522B` (testo `#FBF3E4`, contrasto ≥ 4.5:1), miele `#E2A64B` (bottoni, testo inchiostro), inchiostro `#1F2E22`, pannello menù `#FBF1EA`, testo menù `#5E5547`, bottone WhatsApp `#1B7F45` con testo bianco.
- Font: Cormorant Garamond (titoli, corsivo), Special Elite (menù, etichette, numeri, targhette), Jost (testo). Tutti in `public/fonts/`, `font-display: swap`.
- Contatti fittizi: WhatsApp `390000000000`. Il testo precompilato è "Buongiorno, che prodotti sono disponibili oggi?".
- Il disclaimer nel footer resta "demo con dati fittizi. Le foto sono generate con l'intelligenza artificiale.". "e video" si aggiunge nel task futuro del video, non qui.
- Tutto il testo visibile è in italiano. Identificatori, nomi di file e classi sono in inglese. Nessun commento nel codice, salvo JSDoc di una riga sui componenti esportati.
- Gate per ogni task: `npx tsc --noEmit` e `pnpm build` verdi, eseguiti dall'agente `gate-runner`. Il repo non ha test runner né ESLint (decisione nello spec). I controlli visivi passano dall'agente `browser`.

## Review Focus

1. **Riduzione del movimento.** Con `prefers-reduced-motion: reduce` si fermano marquee, zoom della foto formaggio, avanzamento automatico del carosello e inclinazione al passaggio del mouse. Il controllo è nel Task 3, Step 4.
2. **Menù da tastiera.** Il pannello si apre con Invio, si chiude con Esc e con la ×, e il focus torna all'icona. A pannello chiuso i link non si raggiungono con Tab. Il controllo è nel Task 2, Step 5.
3. **Scroll orizzontale a 390px.** La marquee e le forme ad arco non devono allargare la pagina: `document.documentElement.scrollWidth` deve essere uguale a `clientWidth` su ogni pagina Nature. Il controllo è nel Task 6, Step 3.
4. **Dettaglio prodotto caricato direttamente.** `/demo/nature/prodotti/miele-montagna` mostra il dettaglio, non l'elenco. Oggi `prodotti.tsx` non ha `<Outlet>`, quindi il dettaglio non si vede mai. Un id inesistente deve dare la pagina not found. Il controllo è nel Task 4, Step 4.
5. **Link WhatsApp.** Il messaggio va codificato con `encodeURIComponent` (virgola, punto di domanda, spazi) e il numero è quello fittizio. Il controllo è nel Task 4, Step 4.

---

### Task 1: Asset (foto webp, logo, font)

**Files:**
- Create: `public/resources/nature/{miele,formaggio,olio,verdure,marmellata,pasta}-{600,1200}.webp`
- Create: `public/resources/nature/hero-{benvenuti,prodotti,contattaci}-{960,1584}.webp`, `public/resources/nature/cassa-{600,1200}.webp`
- Create: `public/resources/nature/logo.webp` (simbolo + "Nature"), `public/resources/nature/logo-mark.webp` (solo simbolo)
- Create: `public/fonts/cormorant-garamond-500-italic.woff2`, `cormorant-garamond-600.woff2`, `cormorant-garamond-600-italic.woff2`, `special-elite.woff2`, `jost.woff2`
- Script usa e getta in `%TEMP%\nature-assets\` (`npm i sharp @fontsource/cormorant-garamond @fontsource/special-elite @fontsource-variable/jost` lì dentro). Mai nel repo.

**Interfaces:**
- Produces: i percorsi sopra; altezze delle varianti 1200, da registrare: miele 655, formaggio 655, olio 670, verdure 675, marmellata 675, pasta 675 (calcolate da 1408×768, 1376×768, 1344×756; lo script stampa quelle reali e sono queste a fare fede). Larghezze e altezze reali di hero e cassa stampate dallo script, da riportare nel report del task.

- [ ] **Step 1: Foto prodotti.** Sorgenti in `C:\Users\Mara\Workspace\_materiale\demo\`: `Bio_miele.jpg`, `Bio_formaggio.jpg`, `bio_olio.jpg`, `bio_verdure.jpg`, `bio_marmellata.jpg`, `bio_pasta.jpg`. Ridimensionare a larghezza 600 e 1200, webp `quality: 80`. Stampare le altezze.
- [ ] **Step 2: Hero e cassa.** Sorgenti `public/resources/002_green_{benvenuti,prodotti,contattaci}.png`: generare webp a larghezza 960 e 1584 (`quality: 78`, `withoutEnlargement: true`). Da `002_green_cassa.png` generare 600 e 1200. Stampare le dimensioni reali: se una sorgente è più stretta di 1584, il file "1584" ha la larghezza della sorgente, e il Task 3 usa quella come descrittore srcset.
- [ ] **Step 3: Logo.** Sorgente `bio_logo.jpg` (1408×768). `logo.webp`: ritaglio `left 455, top 165, width 490, height 385`, che è sopra la scritta "BOTTEGA BIOLOGICO", ridotto a larghezza 320, `quality: 90`. `logo-mark.webp`: ritaglio del solo cerchio `left 572, top 165, width 266, height 262`, ridotto a 160×160 (`fit: cover`). Il fondo crema resta: è vicino alla carta `#F4F1E6` e niente trasparenza. Controllare a occhio che il simbolo non sia tagliato e che nel logo non resti traccia della scritta sotto.
- [ ] **Step 4: Font.** Copiare in `public/fonts/` i file latin: `@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2`, `…-latin-600-normal.woff2`, `…-latin-600-italic.woff2`, `@fontsource/special-elite/files/special-elite-latin-400-normal.woff2` e `@fontsource-variable/jost/files/jost-latin-wght-normal.woff2`, con i nomi della lista Files.
- [ ] **Step 5: Commit**

```bash
git add public/resources/nature public/fonts/cormorant-garamond-500-italic.woff2 public/fonts/cormorant-garamond-600.woff2 public/fonts/cormorant-garamond-600-italic.woff2 public/fonts/special-elite.woff2 public/fonts/jost.woff2
git commit -m "feat: add Nature demo photos, logo and fonts"
```

---

### Task 2: Base CSS, dati e guscio della demo (barra laterale, menù, footer)

**Files:**
- Create: `src/demos/nature/nature.css`
- Modify: `src/styles.css`: aggiungere `@import "./demos/nature/nature.css" layer(components);` dopo la riga 3; togliere il blocco `[data-demo="nature"]` (righe 33-45) e la regola sui titoli (righe 53-57).
- Create: `src/demos/nature/components/NaturePhoto.tsx`, `src/demos/nature/components/Rail.tsx`, `src/demos/nature/contact.ts`
- Modify: `src/demos/nature/data/products.ts`, `src/demos/nature/data/partners.ts`, `src/demos/nature/components/Footer.tsx`, `src/routes/demo/nature.tsx`
- Delete: `src/demos/nature/components/Header.tsx`

**Interfaces:**
- Produces:
  - `NaturePhoto({ src, alt, height, sizes, className?, eager? }: { src: string; alt: string; height: number; sizes: string; className?: string; eager?: boolean })` in `NaturePhoto.tsx`. `src` è il percorso base senza suffisso (`/resources/nature/miele`). Produce `src=${src}-1200.webp`, `srcSet` 600w/1200w, `width="1200"`, `height`, `decoding="async"`, e `loading="lazy"` se non è `eager` (con `eager`: `loading="eager"` e `fetchPriority="high"`). Stesso schema di `src/demos/osteria/components/Photo.tsx`.
  - `NatureProduct` diventa `{ id, name, image, imageHeight: number, shortDescription, description, price, producerId }` con `image: '/resources/nature/<nome>'` e le altezze del Task 1.
  - `Partner.logo` diventa `photo: string` + `photoHeight: number`: Apicoltura dei Monti → miele, Caseificio della Valle → formaggio, Frantoio del Garda → olio, Orto sul Brenta → verdure.
  - `contact.ts`: `export const NATURE_WHATSAPP_NUMBER = '390000000000'`, `export const AVAILABILITY_MESSAGE = 'Buongiorno, che prodotti sono disponibili oggi?'`, `export function whatsappLink(message: string): string` → `https://wa.me/${NATURE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`.
  - Classi del guscio in `nature.css`: `.nature-shell` (grid `52px 1fr` da 768px in su; sotto, una colonna), `.nature-rail`, `.nature-panel`, `.nature-main`, `.nature-footer`. Token come custom property: `--paper`, `--forest`, `--terracotta`, `--sticker`, `--honey`, `--ink`, `--panel`, `--panel-ink`, `--wa`, `--font-display`, `--font-label`, `--font-body`, più `--bg`, `--text` per la regola globale.

- [ ] **Step 1: `nature.css` base.** `@font-face` per i 5 file del Task 1 (Jost come variabile `font-weight: 300 700`), token della palette (Global Constraints), `h1, h2, h3` in `--font-display`, link e focus visibile (`outline: 2px solid var(--honey); outline-offset: 2px`).
- [ ] **Step 2: Dati e `NaturePhoto`.** Aggiornare `products.ts` e `partners.ts` secondo le Interfaces e creare `NaturePhoto.tsx` e `contact.ts`. Poi `grep -r "placeholder.png" src/demos/nature src/routes/demo/nature` deve restituire solo righe che i Task 3-5 riscrivono (le pagine). I file dati non devono più contenerlo.
- [ ] **Step 3: `Rail`.** `export function Rail()`: su desktop è una colonna verde sticky (`position: sticky; top: 0; height: 100vh`) con `logo-mark.webp` in un cerchio chiaro (link alla home Nature), un bottone hamburger al centro (`aria-expanded`, `aria-controls="nature-panel"`, `aria-label="Apri il menù"`) e in basso la scritta verticale "Bottega biologica" in `--font-label`. Sotto 768px diventa una barra in alto, sticky, con `logo.webp` alto 44px a sinistra e l'hamburger a destra. Il pannello (`id="nature-panel"`, sfondo `--panel`) occupa da sinistra il 62% su desktop e il 100% sotto 768px, con una × in alto a destra (`aria-label="Chiudi il menù"`). Link in `--font-label` maiuscolo: Home, Prodotti, Ordina, Marchi, La nostra storia, Contatti. La voce attiva ha il trattino terracotta (mockup). In fondo: indirizzo e orari ripresi dal Footer e il link "Tutte le demo" a `/`. A pannello chiuso: `hidden`. All'apertura il focus va al primo link; con Esc, con la × o con un clic su un link il pannello si chiude e il focus torna all'hamburger.
- [ ] **Step 4: Layout e footer.** `nature.tsx`: `<div data-demo="nature" className="nature-shell">` contiene `<DemoBar />` (sopra a tutto, a tutta larghezza: `grid-column: 1 / -1`), poi `<Rail />` e `<div className="nature-main"><main><Outlet /></main><Footer /></div>`. Footer: stessi contenuti e disclaimer di oggi, ma con le classi `nature-footer`, il logo `logo.webp` al posto del titolo "Bottega Nature" (alt "Nature — Bottega biologica") e le etichette in `--font-label`. Eliminare `Header.tsx`.
- [ ] **Step 5: Verifica.** Il gate (`npx tsc --noEmit`, `pnpm build`) dev'essere verde. L'agente browser, su `http://localhost:3000/demo/nature/storia` a 1440 e a 390, controlla: barra o rail visibili e "Tutte le demo" raggiungibile; menù da tastiera (Tab fino all'hamburger, Invio apre, il focus è su "Home", Esc chiude e il focus torna all'hamburger, a pannello chiuso Tab non entra nei link); `/demo/osteria` e `/demo/essential` invariati rispetto a prima del task (screenshot a confronto).
- [ ] **Step 6: Commit**

```bash
git add src/demos/nature/nature.css src/styles.css src/demos/nature/components/NaturePhoto.tsx src/demos/nature/components/Rail.tsx src/demos/nature/contact.ts src/demos/nature/data/products.ts src/demos/nature/data/partners.ts src/demos/nature/components/Footer.tsx src/routes/demo/nature.tsx src/demos/nature/components/Header.tsx
git commit -m "feat: Nature demo shell with side rail, menu panel and own stylesheet"
```

---

### Task 3: Home (hero a carosello, griglia a blocchi, sezioni sotto)

**Files:**
- Create: `src/demos/nature/components/HeroSlides.tsx`
- Modify: `src/routes/demo/nature/index.tsx` (riscrittura), `src/demos/nature/nature.css` (sezione home)

**Interfaces:**
- Consumes: `NaturePhoto`, `natureProducts`, i token di `nature.css` (Task 2) e gli asset hero e cassa (Task 1).
- Produces: `HeroSlides({ slides }: { slides: Array<{ name: string; alt: string }> })`. `name` è `benvenuti`, `prodotti` o `contattaci`. Il componente usa `/resources/nature/hero-${name}-960.webp` e `-1584.webp` con `sizes="100vw"`.

- [ ] **Step 1: `HeroSlides`.** Le immagini sono sovrapposte, con dissolvenza di 1s e una nuova slide ogni 6s. La prima ha `loading="eager"` e `fetchPriority="high"`, le altre `lazy`. Ci sono 3 puntini-bottone (`aria-label="Mostra immagine N"`, `aria-current` sull'attiva). Con `matchMedia('(prefers-reduced-motion: reduce)')` non avanza da solo. Il componente `@/components/ui/Carousel` non si tocca.
- [ ] **Step 2: Hero.** Altezza `min(78vh, 720px)`, sfumatura `linear-gradient(180deg, rgba(20,30,22,.5), rgba(20,30,22,.1) 45%, rgba(20,30,22,.78))`. In basso a sinistra, fissi sopra le slide: l'occhiello "Bottega biologica · Rovereto" (`--font-label`, `--honey`, maiuscolo), l'`h1` "Il sapore<br>del territorio" (Cormorant corsivo 500, `clamp(2.75rem, 7vw, 5.5rem)`) e il bottone miele "Scopri i prodotti" verso `/demo/nature/prodotti`.
- [ ] **Step 3: Griglia a blocchi.** Su desktop (da 1024px) la griglia ha 6 colonne, righe `clamp(110px, 9vw, 150px)` e gap 14px. Posizioni esplicite:
  - **Formaggio.** Colonne 1-3, righe 1-3, raggi `28px 28px 28px 120px`. `NaturePhoto` formaggio con zoom lento (`scale(1) → scale(1.18) translate(-3%,-2%)`, 7s, alternate) e sfumatura in basso. Didascalia in corsivo "Il formaggio di malga, dal latte alla stagionatura". Nessun tag `<video>` e nessuna etichetta "video".
  - **Targhetta.** Colonne 4-5, riga 1. È un `Link` verso `/demo/nature/ordina` con fondo `--sticker`, forma a pillola e `rotate(-2deg)`. Contiene `<b>Ordina</b>` in Cormorant corsivo 600 da 2.4rem e `<span>e ritira<br>in bottega</span>` in `--font-label` maiuscolo da 0.75rem.
  - **Olio (arco in alto).** Colonna 6, righe 1-2, `border-radius: 50% 50% 16px 16px / 38% 38% 16px 16px`.
  - **Pasta.** Colonne 4-5, righe 2-3, con l'etichetta-pillola "Pasta di grani antichi".
  - **Confettura (arco in basso).** Colonna 6, righe 3-4, `border-radius: 16px 16px 50% 50% / 16px 16px 38% 38%`.
  - **Striscia che scorre.** Colonne 1-3, riga 4, verde bosco a pillola. Testo "filiera corta · prodotti del territorio · biologico vero · " ripetuto 2 volte (la seconda copia `aria-hidden`), Cormorant corsivo, `translateX(0 → -50%)` lineare 14s infinito, `overflow: hidden`.
  - **Verdure.** Colonne 4-5, riga 4, con l'etichetta "Verdure sott'olio".

  Ogni foto è un `Link` al dettaglio del prodotto. Al passaggio del mouse il riquadro fa `translateY(-3px) rotate(-.6deg)` in 0.25s. Tra 768 e 1023px: 2 colonne, il formaggio occupa 2 colonne e 2 righe in cima, gli archi restano archi con `aspect-ratio: 3/4`. Sotto 768px: una colonna, con il formaggio per primo. `sizes` corretti per ogni foto: ad esempio formaggio `(min-width: 1024px) 50vw, 100vw`, archi `(min-width: 1024px) 16vw, (min-width: 768px) 50vw, 100vw`.
- [ ] **Step 4: Sezioni sotto e movimento.** Le 3 card dei valori ("Filiera corta", "Biologico vero", "Il territorio", testi attuali) e il banner "Vieni a trovarci" (cassa webp, link a contatti) tornano nel nuovo stile. Composizione a scelta del builder, con le forme del mockup. Il blocco "In evidenza" si toglie: è sostituito dalla griglia. In `@media (prefers-reduced-motion: reduce)` niente marquee (testo fermo, una copia), niente zoom, niente transform al passaggio del mouse.
- [ ] **Step 5: Verifica.** Il gate dev'essere verde. L'agente browser apre `/demo/nature` a 1440, 1024 e 390 e salva gli screenshot. Poi confronta con `docs/mockups/nature/home-v4.html` (stessa disposizione dei blocchi, archi speculari a destra) e ripete con `reducedMotion: 'reduce'`, verificando che `getAnimations()` sia vuoto su marquee e formaggio. Infine verifica che il carosello cambi slide dopo 6s.
- [ ] **Step 6: Commit**

```bash
git add src/demos/nature/components/HeroSlides.tsx src/routes/demo/nature/index.tsx src/demos/nature/nature.css
git commit -m "feat: Nature home with photo hero carousel and dynamic block grid"
```

---

### Task 4: Prodotti e dettaglio (con correzione del dettaglio e bottone WhatsApp)

**Files:**
- Rename: `src/routes/demo/nature/prodotti.tsx` → `src/routes/demo/nature/prodotti.index.tsx` (route `'/demo/nature/prodotti/'`), così `prodotti.$id.tsx` non è più figlio di una pagina senza `<Outlet>`.
- Modify: `src/routes/demo/nature/prodotti.$id.tsx`, `src/demos/nature/nature.css`, `src/routeTree.gen.ts` (rigenerato dal plugin, non a mano)

**Interfaces:**
- Consumes: `NaturePhoto`, `whatsappLink`, `AVAILABILITY_MESSAGE` (Task 2).

- [ ] **Step 1: Correzione della route.** Prima, con l'agente browser, aprire `/demo/nature/prodotti/miele-montagna` e annotare che mostra l'elenco: è il bug. Poi rinominare il file come indicato e far rigenerare `routeTree.gen.ts` dal dev server o da `pnpm build`. I `Link` esistenti `to="/demo/nature/prodotti"` devono restare validi per il typecheck.
- [ ] **Step 2: Elenco.** Titolo, introduzione attuale e, subito sotto, un bottone `<a href={whatsappLink(AVAILABILITY_MESSAGE)} target="_blank" rel="noopener noreferrer">` con fondo `--wa`, icona `MessageCircle` di lucide-react e testo "Chiedi la disponibilità di oggi". Griglia a 3, 2 e 1 colonna con card: foto `NaturePhoto` con raggi ad arco in alto (`50% 50% 16px 16px / 30% 30% 16px 16px`), nome in Cormorant, descrizione breve, prezzo in `--font-label`. Al passaggio del mouse la card si solleva, salvo con riduzione del movimento.
- [ ] **Step 3: Dettaglio.** Foto grande (`eager`, `sizes="(min-width: 768px) 50vw, 100vw"`) con l'arco in alto. Accanto: nome, descrizione, produttore (link a `/demo/nature/marchi`), prezzo, il bottone WhatsApp di sopra e un link "Ordina e ritira in bottega" verso `/demo/nature/ordina`. Il `loader` e il `notFound()` restano come sono.
- [ ] **Step 4: Verifica.** Il gate dev'essere verde. L'agente browser controlla tre cose. `/demo/nature/prodotti/miele-montagna` caricato direttamente mostra il dettaglio del miele con la foto. `/demo/nature/prodotti/inesistente` mostra la pagina not found, non un errore. L'`href` del bottone è esattamente `https://wa.me/390000000000?text=Buongiorno%2C%20che%20prodotti%20sono%20disponibili%20oggi%3F`. Infine controlla 1440 e 390.
- [ ] **Step 5: Commit**

```bash
git add src/routes/demo/nature/prodotti.index.tsx src/routes/demo/nature/prodotti.tsx src/routes/demo/nature/prodotti.\$id.tsx src/routeTree.gen.ts src/demos/nature/nature.css
git commit -m "feat: restyle Nature product pages, fix detail route, add WhatsApp availability button"
```

---

### Task 5: Pagina Ordina

**Files:**
- Create: `src/routes/demo/nature/ordina.tsx` (`createFileRoute('/demo/nature/ordina')`)
- Modify: `src/demos/nature/nature.css`, `src/routeTree.gen.ts` (rigenerato)

**Interfaces:**
- Consumes: `whatsappLink`, `AVAILABILITY_MESSAGE`, `natureProducts`. La voce "Ordina" del menù (Task 2) e la targhetta (Task 3) puntano già qui.

- [ ] **Step 1: Intestazione e tre passi.** `h1` "Ordina e ritira in bottega". Introduzione: "Niente carrello e niente pagamenti online: scrivi, scegli e passi a ritirare." I tre passi sono numerati 01-03 in `--font-label` terracotta:
  1. "Scrivici su WhatsApp": "Chiedi cosa c'è oggi: ti rispondiamo con la disponibilità del giorno." Sotto, il bottone WhatsApp del Task 4.
  2. "Ricevi il modulo d'ordine": "Ti mandiamo il link a un modulo semplice: prodotti, quantità e orario di ritiro."
  3. "Ritira in bottega": "L'ordine arriva già in ordine nel nostro foglio: lo prepariamo e ti aspetta alla cassa."
- [ ] **Step 2: Anteprima del modulo.** Una card nello stile Nature con l'etichetta in alto "Anteprima: così lo riceve il negoziante" (`--font-label`, fondo `--honey`). Il `<form>` contiene:
  - Nome e Telefono (`type="tel"`).
  - Per ciascuno dei 6 prodotti di `natureProducts`: una riga con miniatura (`NaturePhoto`, `sizes="56px"`), nome e `input type="number" min="0" max="20"` (valore iniziale 0, `aria-label` "Quantità di <nome>").
  - Giorno di ritiro (`type="date"`) e Fascia oraria (`select`: 8:30–10:00, 10:00–12:00, 15:00–17:00, 17:00–19:00).
  - Note (`textarea`).
  - Bottone miele "Invia ordine".

  `onSubmit` fa `preventDefault()` e mostra sotto, in un `role="status"`, "Questa è un'anteprima: nessun ordine è stato inviato." Ogni campo ha una `<label>` collegata.
- [ ] **Step 3: Verifica.** Il gate dev'essere verde e `routeTree.gen.ts` deve contenere `/demo/nature/ordina`. L'agente browser controlla:
  - si arriva a Ordina dal menù e dalla targhetta della home;
  - il modulo si compila da tastiera;
  - l'invio mostra il messaggio e non cambia l'URL;
  - viste a 1440 e 390.
- [ ] **Step 4: Commit**

```bash
git add src/routes/demo/nature/ordina.tsx src/routeTree.gen.ts src/demos/nature/nature.css
git commit -m "feat: add Nature order page with WhatsApp steps and order form preview"
```

---

### Task 6: Marchi, Storia, Contatti e verifica finale

**Files:**
- Modify: `src/routes/demo/nature/marchi.tsx`, `src/routes/demo/nature/storia.tsx`, `src/routes/demo/nature/contatti.tsx`, `src/demos/nature/nature.css`
- Possibile Delete: `public/resources/002_green_{prodotti,contattaci,cassa,logo}.png`, ma solo se `grep -r` su `src/` non trova più riferimenti. `002_green_benvenuti.png` resta: è l'anteprima della card Nature in `src/routes/index.tsx:28`.

**Interfaces:**
- Consumes: `NaturePhoto`, `partners` (`photo`, `photoHeight`), i token di `nature.css`.

- [ ] **Step 1: Restyling delle tre pagine.** Testi e dati restano quelli attuali, senza classi Tailwind.
  - **Marchi:** card con la foto del prodotto in un cerchio di 96px (`sizes="96px"`), nome in Cormorant, area in `--font-label`, descrizione.
  - **Storia:** titoli Cormorant e un'immagine esistente o una forma ad arco.
  - **Contatti:** indirizzo, orari e contatti fittizi già presenti, con le etichette in `--font-label`.

  La composizione è a scelta del builder, coerente con la home.
- [ ] **Step 2: Pulizia.** `grep -rn "placeholder.png\|002_green" src/demos/nature src/routes/demo/nature` deve essere vuoto. Eliminare i PNG non più referenziati della lista Files.
- [ ] **Step 3: Verifica finale.** Il gate dev'essere verde. L'agente browser fa questi controlli:
  - Apre le 7 pagine Nature (home, prodotti, dettaglio, ordina, marchi, storia, contatti) a 1440, 1024 e 390 e salva gli screenshot.
  - Su ogni pagina a 390, `document.documentElement.scrollWidth === document.documentElement.clientWidth`.
  - Nessun errore in console e nessun 404 di rete.
  - `/`, `/demo/classic`, `/demo/essential` e `/demo/osteria` a 1440 sono identici a prima del Task 2.
  - Un controllo con `grep` che ogni selettore di `nature.css` inizi con `[data-demo="nature"]` (fuori da `@font-face` e `@keyframes`).
- [ ] **Step 4: Commit**

```bash
git add src/routes/demo/nature/marchi.tsx src/routes/demo/nature/storia.tsx src/routes/demo/nature/contatti.tsx src/demos/nature/nature.css public/resources/002_green_prodotti.png public/resources/002_green_contattaci.png public/resources/002_green_cassa.png public/resources/002_green_logo.png
git commit -m "feat: restyle Nature brands, story and contact pages"
```

- [ ] **Step 5: Consegna a Mara.** Mandare gli screenshot a Mara per l'approvazione (voce della DoD di PORT-2). Le sue correzioni diventano un giro di fix nello stesso task.
