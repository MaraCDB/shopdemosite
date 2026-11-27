# Demo Classic: ridisegno grafico "Boutique" (PORT-7)

Data: 2026-11-26. Repo: shopdemosite, branch `redesign/comic-continuity`. Task: PORT-7.

## Intento

La demo Classic (Small Business, `/demo/classic`) oggi usa font di sistema, blu `#2563eb`, classi Tailwind generiche e una home povera: carosello di 3 foto, titolo con paragrafo e griglia di 4 categorie. Mara vuole portarla al livello di Nature, Essential e Osteria, come esempio per negozi locali con vendita online (abbigliamento, accessori). Si tiene l'ecommerce, senza back office.

Direzione scelta con Mara: **A "Boutique"** con elementi in stile Desigual. Mockup approvato: `docs/mockups/classic-a-boutique.html` (file non tracciato, riferimento visivo, non va committato).

## Obiettivi

- Nuova home a fasce: barra promo, header sticky, hero, fascia servizi, categorie a scorrimento, "Nuovi arrivi", offerte, banner gift card, "Vieni a trovarci", fascia marchi, footer completo.
- Header con menù (Home, Prodotti, Offerte, Contatti, Download), icone social (Facebook, Instagram, X) e carrello.
- Pagina Download con il PDF integrato: invariata nei contenuti, ridisegnata nei colori e nei font.
- Tema unico, nessun toggle chiaro/scuro.
- Palette e font come variabili CSS in un solo blocco, per poter cambiare palette senza toccare i componenti.
- CSS isolato: ogni regola sotto `[data-demo="classic"]`, in un file proprio come le altre demo.
- Disclaimer nel footer (dati fittizi, foto generate con intelligenza artificiale).
- Le altre demo (`/`, `/demo/nature`, `/demo/essential`, `/demo/osteria`) restano identiche.

## Non obiettivi

- Nessun back office, nessun pagamento, nessun dato inviato a un server.
- Nessuna nuova foto categoria: le foto prodotto nuove sono arrivate il 2026-11-27 (`public/resources/classic/*.webp`), le categorie tengono quelle esistenti.
- Nessuna infrastruttura di test nuova (vedi "Verifica").
- Nessun cambio ai testi di prodotti e offerte oltre ai campi aggiunti sotto.

## Stato attuale (verificato nel codice)

- Layout: `src/routes/demo/classic.tsx` (wrapper `data-demo="classic"`, DemoBar, Header, Outlet, Footer).
- Pagine: home `index.tsx`, `products/index.tsx`, `products/$productId.tsx`, `products/category/$category.tsx`, `offers.tsx`, `contact.tsx`, `download.tsx`.
- Componenti: `src/demos/classic/components/{Header,Footer,OfferCard}.tsx`. Dati: `src/demos/classic/data/{products,offers}.ts` (4 categorie, 16 prodotti, 3 offerte).
- CSS: nessun file proprio. `src/styles.css:20-32` imposta solo font di sistema e blu. Le altre demo hanno `src/demos/<nome>/<nome>.css`, importato in `src/styles.css` con `layer(components)`.
- Font: Classic non carica webfont. `public/fonts/jost.woff2` e `public/fonts/cormorant-garamond-600-italic.woff2` esistono già, dichiarati solo in `src/demos/nature/nature.css`.
- Immagini: `shop1-3.png`, `products1-4.png`, `offerta.png`, `logo.png`. `classic_uomo` esiste solo come `_materiale/demo/classic_uomo.jpg`, fuori dal repo.
- Il repo non ha test né script di test.

## Design

### Token

Blocco unico `[data-demo="classic"]` in `src/demos/classic/classic.css`. Palette "Attico in ardesia" scelta da Mara (la prima, verde e ottone, è stata scartata):

| Token | Valore | Uso |
|---|---|---|
| `--paper` | `#F2EEE7` | sfondo pagina |
| `--ink` | `#1C1F24` | testo; barra promo, hero (pannello testo), offerte, "Vieni a trovarci", footer |
| `--marble` | `#3A4452` | ardesia: solo dettagli (divisori tra le offerte) |
| `--brass` | `#C79C5A` | oro: CTA, voce di menù attiva, fasce servizi e marchi, pulsante Contatti |
| `--brass-soft` | `#E2C08A` | oro chiaro per testo su fondo scuro |
| `--oak` | `#9AA3AD` | fondo segnaposto delle foto prodotto |
| `--mute` | `#5A6370` | testo secondario |
| `--line` | `#D8D2C7` | bordi |
| `--sale` | `#B3261E` | prezzi in offerta |

Font: Jost (corpo) e Cormorant Garamond 600 corsivo (titoli, variabile `--script`), con gli stessi file woff2 già nel repo, dichiarati in `classic.css` con `font-display: swap`. Nessun file nuovo.

### Sezioni della home

Spazi tra le sezioni ridotti al minimo (16px sopra le sezioni, 16px sotto i titoli).

1. **Barra promo** nera: "Saldi di primavera: -20% su tutto con il codice SPRING20" (coerente con l'offerta SPRING20 di `offers.ts`).
2. **Header sticky**: logotipo testuale "Small.Business" con punto in oro, menù (con Download), icone social, carrello con badge. Sotto i 900px il menù diventa un pannello a scomparsa (hamburger), le icone social si nascondono.
3. **Hero**: due colonne 5fr/7fr, pannello testo nero con titolo corsivo "Capi scelti con cura, per ogni stagione.", paragrafo e due CTA allineati a destra, vicino alla foto `shop3` (a sinistra sotto i 900px), etichetta con orari della stazione FS. Sostituisce carosello e blocco titolo.
4. **Fascia servizi** oro divisore: "Spedizione gratuita da 59 €", "Reso entro 30 giorni", "Ritiro in negozio alla stazione", separati da rombi.
5. **Acquista per categoria**: fascia continua a scorrimento, 4 pannelli larghi 1/3, alti 415px, senza scrollbar, frecce, scroll-snap, link "Tutti i prodotti". Font dei titoli come "Nuovi arrivi".
6. **Nuovi arrivi**: sfondo sfocato da `classic_uomo`, pannello foto a sinistra (26% della fascia) con maschera, binario di 6 card con frecce. La fascia parte allineata al contenuto a sinistra e arriva al bordo destro della finestra (angoli arrotondati solo a sinistra). Card: cuore, bandierina "OFFERTA", categoria, prezzo; per i prodotti in offerta prezzo rosso, "Prezzo originario" e "Ultimo prezzo più basso" (formula Omnibus).
7. **Offerte**: fascia nera, 3 colonne (cifra grande, titolo, testo breve, codice tratteggiato) dalle 3 offerte di `offers.ts`.
8. **Banner gift card**: fascia chiara con sfumatura oro, "L'idea perfetta?", titolo "Small Business Gift Card", pulsante nero "Acquista ora →", carta regalo disegnata (SVG) ai due lati (nascoste sotto i 900px). Il pulsante porta a `/demo/classic/offers` (confermato da Mara il 2026-11-27).
9. **Vieni a trovarci**: foto `shop1` su fondo nero, testo chiaro, bottone "Contatti" oro con testo nero. Attaccato al banner sopra, senza margine.
10. **Fascia marchi** oro: "I nostri marchi" come testo corsivo che scorre in loop (40 s a giro, pausa al passaggio del mouse, ferma con `prefers-reduced-motion`). Otto nomi di fantasia: Nordlane, Casa Tessile, Maison Alba, Vettore, Lana & Filo, Atelier Nove, Boscaro, Terre Alte.
11. **Footer** nero: completo come l'originale (nome, contatti, orari, social, disclaimer). Anno calcolato, non fisso.

### Carosello (categorie e Nuovi arrivi)

Componente React con hook `useCarousel` condiviso dai due binari:

- Passo = larghezza del primo elemento più `column-gap` (0 se `normal`).
- Alla fine la freccia avanti riparte dall'inizio; all'inizio la freccia indietro salta alla fine. "Inizio" = `scrollLeft` entro il `padding-left` della traccia più 2px (il binario delle card ha 8px di padding e snap a `scrollLeft` 8).
- Auto-scroll ogni 2200 ms solo mentre il mouse è sul carosello. Nessuno scroll immediato all'ingresso. Ogni click su una freccia riavvia l'intervallo. Fermo con `prefers-reduced-motion`.
- Nessuna scrollbar visibile (`scrollbar-width: none`). Sotto i 900px niente frecce: si scorre col tocco.
- Frecce con `aria-label`, focus visibile in ottone.

Questa logica è già provata nel mockup con una verifica funzionale in browser (frecce, wraparound, auto-scroll, nessun errore in console).

### Dati

`products.ts` oggi non ha prezzo scontato né flag "nuovo". Aggiunte opzionali al tipo prodotto: `isNew?: boolean`, `salePrice?: number`, `lowestPrice30d?: number`. I 6 prodotti di "Nuovi arrivi" sono i marcati `isNew`; i prezzi scontati del mockup sono -20% del prezzo attuale. Formattazione prezzi in euro con virgola (es. 151,20 €).

### Pagine interne

Prodotti, dettaglio, categoria, offerte, contatti e Download ereditano token, font, header e footer. Le classi Tailwind con blu o grigi fissi in quelle pagine vanno sostituite con le variabili del tema, senza cambiare struttura né contenuti. La pagina Download mantiene il PDF integrato.

### Immagini

- `_materiale/demo/classic_uomo.jpg` convertito in webp con sharp (da `C:\Users\Mara\Workspace\cuore-di-bosco\tools\images`) in `public/resources/classic_uomo.webp`, con `width`/`height`.
- `public/resources/classic.webp` (anteprima nella griglia demo) rifatta a 1185x900 sul viewport dopo il redesign.
- Foto in `<img>` con `width`/`height` e `loading="lazy"` sotto la piega.

## Assunzioni da confermare

1. **Logo**: il logotipo testuale sostituisce `logo.png`. Se Mara preferisce tenere il logo immagine, si cambia solo l'header.
2. **Carrello fittizio** (modifica del 2026-11-27, richiesta di Mara): pulsante "Aggiungi al carrello" su schede e dettaglio prodotto, badge con il numero di articoli, stato in `localStorage`, pagina `/demo/classic/cart` (quantità, spedizione gratuita da 59 €, altrimenti 6,90 €) e pagina `/demo/classic/checkout` con form e conferma con numero d'ordine finto. Nessun pagamento, nessun invio dati, nessun campo codice sconto. Le immagini delle card offerta passano da 16/9 a 32/9 (metà altezza). Il voucher scaricabile delle offerte usa la palette boutique.
3. **Menù mobile**: il mockup nasconde il menù sotto i 900px senza alternativa; in implementazione si aggiunge un hamburger con pannello (come oggi).
4. **Pagine interne**: ridisegnate solo nei colori e nei font (sezione sopra), non nel layout.

## Verifica

- `npx tsc --noEmit` e `npm run build` senza errori.
- ESLint, se configurato nel repo.
- Test: il repo non ha né test runner né test. Si propone di non introdurne uno solo per questa demo; la logica del carosello è verificata nel browser. Da confermare con Mara, perché la regola generale chiede test per il codice nuovo.
- Browser a 1440, 1024 e 390 px, prima e dopo, su home e pagine interne (incluso Download). Nessun errore in console.
- Controllo che le altre demo non cambino (CSS isolato).
- Approvazione di Mara, poi commit locale. Niente push né merge senza il suo ok esplicito.

## Palette

Mara ha scelto "Attico in ardesia" (`#1C1F24`, `#3A4452`, `#9AA3AD`, `#F2EEE7`, `#C79C5A`) al posto della palette verde e ottone. Poiché tutti i colori passano dai token sopra, un eventuale cambio futuro richiede di sostituire il solo blocco di variabili. La vecchia palette: `#F0F2EE`, `#14201B`, `#1F4A38`, `#B8913F`, `#D8BC93`.
