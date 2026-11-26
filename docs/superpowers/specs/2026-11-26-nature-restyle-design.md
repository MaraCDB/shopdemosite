# Demo Nature: foto vere e restyling (PORT-2)

Data: 2026-11-26. Repo: shopdemosite, branch `redesign/comic-continuity`. Task: PORT-2.

## Intento

La demo Nature (Bottega Nature, `/demo/nature`) oggi usa `/placeholder.png` per i 6 prodotti e i 4 partner, e ha un aspetto troppo semplice: titoli Georgia, font di sistema, verde e crema piatti, nessun CSS proprio. Mara vuole usare le foto vere `bio_*`, il nuovo logo e dare alla demo un aspetto originale, al livello della Hosteria, da mostrare come esempio a possibili clienti (negozi di prodotti biologici e di territorio).

## Obiettivi

- Tutti i prodotti e i partner mostrano foto vere: nessun `/placeholder.png` nella demo Nature.
- Nuovo aspetto: hero a tutta foto con titolo corsivo, barra laterale verde con menù a pannello, home a blocchi dinamici con un riquadro video.
- Foto leggere: webp 600/1200 con srcset, `sizes`, lazy, width/height (stesso schema di Hosteria, vedi `src/demos/osteria` e `Photo.tsx`).
- Font self-hosted in woff2 con `font-display: swap`.
- Le altre demo (`/`, `/demo/classic`, `/demo/essential`, `/demo/osteria`) restano identiche.

## Non obiettivi

- Nessun tema chiaro/scuro e nessun toggle: Nature ha un solo tema (regola di Mara per tutte le demo).
- Nessun cambio ai dati testuali dei prodotti oltre a immagine e, dove serve, brevi didascalie.
- Nessun carrello o ordine reale: la pagina "Ordina" è dimostrativa, il modulo non invia nulla.
- Nessun push o merge senza OK esplicito di Mara.

## Anti-obiettivi (fallimento anche se funziona)

- Un look che somiglia a un template generico o a quello delle altre demo.
- Pagine interne che non sembrano parte della stessa demo.
- Video che pesa tanto o parte con audio.

## Vincoli

- CSS in un file dedicato `src/demos/nature/nature.css`, importato come `layer(components)` in `src/styles.css`, con ogni selettore prefissato `[data-demo="nature"]` (come `osteria.css` ed `essential.css`). Le variabili `[data-demo="nature"]` oggi in `src/styles.css` (righe circa 33-45) si possono spostare nel nuovo file.
- Ogni demo dichiara dati fittizi e foto generate con AI: nel footer Nature (già presente) va aggiunto "e video".
- Il dev server di Mara su :3000 non va fermato.
- File CRLF nella copia di lavoro e LF nel repo: controllare `git diff --stat` prima di ogni commit. `docs/mockups/` e `.playwright-mcp/` non si mettono mai in stage.

## Approcci considerati

1. **CSS dedicato per Nature + componenti riscritti (scelto).** Stesso schema di Hosteria ed Essential: isolamento garantito dal prefisso `[data-demo]`, forme e animazioni scritte in CSS normale. Costo: riscrivere Header, Footer e le sezioni della home.
2. **Ritoccare le classi Tailwind nei componenti esistenti.** Meno file, ma forme ad arco, marquee, menù a pannello e video diventerebbero un groviglio di classi, difficile da tenere coerente tra le 6 pagine.
3. **Sostituire solo foto e palette, senza nuovo layout.** Veloce, ma non risolve "troppo plain": Mara l'ha escluso.

Scelta di Mara tra le direzioni mostrate: parte dal mockup F (hero a tutta foto, titolo corsivo), dal template Wix San Garden (barra laterale verde con menù a pannello, struttura e non copia) e dal mockup C (caratteri da macchina da scrivere), con la home a blocchi (mockup D) resa più dinamica. Riferimento visivo finale: `docs/mockups/nature/home-v4.html` (immagini nella stessa cartella; file non tracciato).

## Design deciso

**Palette (tema unico):** carta `#F4F1E6`, verde bosco `#2F4F34`, terracotta `#C8683A`, miele `#E2A64B`, inchiostro `#1F2E22`, pannello menù `#FBF1EA`. Derivata dal logo (verde, salvia, terracotta della spiga).

**Font (self-hosted):** Cormorant Garamond (titoli, corsivo), Special Elite (menù, etichette, targhette), Jost (testo). I font Google sono ammessi come sorgente dei file woff2 (licenza OFL).

**Logo:** `bio_logo.jpg` ritagliato sopra "BOTTEGA BIOLOGICO" (che riporta un refuso, "biologico" invece di "biologica"): restano simbolo e scritta "Nature". Nella barra laterale va solo il simbolo in un cerchio chiaro; nell'header e nel footer può comparire anche la scritta. Il ritaglio usato nel mockup è `docs/mockups/nature/logo-nature.png`; per il sito va convertito in webp (valutare fondo trasparente).

**Struttura delle pagine:** barra laterale fissa verde (52px su desktop) con simbolo del logo in alto, icona a tre linee al centro e scritta verticale "Bottega biologica" in basso. L'icona apre un pannello (sfondo `#FBF1EA`) con i link Home, Prodotti, Ordina, Marchi, La nostra storia, Contatti in Special Elite maiuscolo; su telefono occupa tutto lo schermo. Cerca e Carrello del mockup non si costruiscono (decorativi, e "Ordina" li sostituisce). Il `DemoBar` con "Tutte le demo" resta sopra a tutto e scorre via; "Tutte le demo" compare anche in fondo al pannello menù. Il vecchio `Header` sparisce.

**Home:**
- Hero a tutta foto con sfumatura scura, scritta "Bottega biologica · Rovereto", titolo corsivo "Il sapore del territorio" e bottone miele "Scopri i prodotti". Lo sfondo è un carosello Nature con le 3 immagini attuali `002_green_*` (la prima è la foto del mockup), convertite in webp 960/1584 come l'hero di Hosteria; titolo e bottone restano fissi sopra. Il componente `Carousel` condiviso con Classic non si tocca.
- Griglia a blocchi su 6 colonne: riquadro video grande (3x3, angolo in basso a sinistra molto arrotondato, didascalia in corsivo, etichetta "video 6 s · loop"); targhetta terracotta inclinata con "Ordina e ritira in bottega" (bottone verso la pagina Ordina; sostituisce il "100% biologico certificato" del mockup); due forme ad arco identiche e speculari nella colonna di destra (sopra arco morbido con base quasi dritta, sotto lo stesso arco rovesciato), con i prodotti olio e confettura; foto pasta con etichetta (al posto del formaggio del mockup, che è già nel riquadro video); striscia verde con testo che scorre ("filiera corta · prodotti del territorio · biologico vero"); foto verdure con etichetta. Al passaggio del mouse i riquadri si sollevano di poco. Rispettare `prefers-reduced-motion`: niente marquee, niente zoom del video.
- La riga di sezioni attuali (valori, banner "Vieni a trovarci") si può mantenere sotto la griglia nel nuovo stile, a discrezione del builder.

**Video:** soggetto la produzione del formaggio (scelto da Mara, che lo genera). Clip di circa 6 secondi, senza audio, in loop, `autoplay muted loop playsinline`, con `poster` la foto del formaggio. Va convertito in mp4 (H.264) e webm, leggeri (obiettivo sotto 2 MB ciascuno). Questo task consegna il riquadro con la sola foto del formaggio (poster, didascalia sul formaggio, lento zoom): nessun tag `<video>` finché il file non esiste, così non ci sono 404. Il video non fa parte della DoD. Quando Mara lo genera, un piccolo task a parte lo converte e aggiunge `<video>` (file in `public/resources/nature/`); a quel punto, con riduzione del movimento o `saveData` attivo, resta la foto.

**Pagina Ordina (`/demo/nature/ordina`, nuova voce nel menù):** dimostra che oltre al sito si offre un servizio di ordine.
- Tre passi: 1) il cliente scrive su WhatsApp; 2) il negoziante risponde con il link al modulo; 3) l'ordine arriva già ordinato in un foglio.
- Anteprima di un modulo finto nello stile Nature: nome, telefono, i 6 prodotti con quantità, giorno e ora di ritiro, note. Il pulsante non invia nulla; etichetta "Anteprima: così lo riceve il negoziante".
- Nella pagina Prodotti: bottone WhatsApp verde con messaggio precompilato "Buongiorno, che prodotti sono disponibili oggi?" (link `https://wa.me/390000000000?text=...`). Numero fittizio come tutti gli altri dati della demo, stesso schema di Hosteria (`src/demos/osteria/components/ContactDock.tsx`).
- La targhetta della home porta a questa pagina.

**Decisioni del builder (calls dell'autore):** pagine interne riscritte con le classi di `nature.css` (non solo ricolorate); nessun test runner nel repo, quindi il gate è typecheck + build + controllo nel browser, come nei task precedenti; il footer dichiara "dati di fantasia, foto e video generati con AI".

**Foto prodotti (da `_materiale\demo`):** `Bio_miele.jpg` (Miele di Montagna), `Bio_formaggio.jpg` (Formaggio di Malga), `bio_olio.jpg` (Olio Extravergine del Garda), `bio_verdure.jpg` (Verdure Sott'Olio), `bio_marmellata.jpg` (Confettura Extra di Frutti di Bosco), `bio_pasta.jpg` (Pasta di Grani Antichi). Convertite in webp 600 e 1200 in `public/resources/nature/`. Il `/placeholder.png` in `products.ts` e `partners.ts` viene sostituito.

**Loghi dei partner:** non esistono. Ogni partner usa la foto del suo prodotto, ritagliata nel cerchio (Apicoltura dei Monti con il miele, Caseificio della Valle con il formaggio, Frantoio del Garda con l'olio, Orto sul Brenta con le verdure).

**Pagine interne** (prodotti, dettaglio, marchi, storia, contatti): stessa barra laterale, font, palette e forme. Prodotti in griglia con foto e forma ad arco; dettaglio con foto grande; marchi con il cerchio foto; il tono resta quello attuale.

**Mobile:** su schermi stretti la barra laterale diventa una barra in alto con simbolo e icona del menù; la griglia a blocchi scende a 2 colonne e poi a una; il video resta in cima alla griglia.

**Accessibilità minima:** menù apribile da tastiera, focus visibile, testo alternativo sulle foto, contrasto sufficiente per il testo su foto (sfumatura sotto il titolo).

## Verifica (Definition of Done)

- Nessun `/placeholder.png` nella demo Nature.
- Pagina Ordina raggiungibile dal menù e dalla targhetta della home; bottone WhatsApp (numero fittizio) nella pagina Prodotti.
- Foto in webp con srcset, lazy e dimensioni dichiarate.
- Aspetto approvato da Mara sul sito in esecuzione (home, prodotti, dettaglio, marchi, storia, contatti).
- CSS isolato: `/`, `/demo/classic`, `/demo/essential`, `/demo/osteria` non cambiano.
- Typecheck e build verdi; controllo nel browser a 1440, 1024 e 390 (un solo tema, nessun passaggio chiaro/scuro).
- Commit locale su `redesign/comic-continuity`, `docs/mockups/` e `.playwright-mcp/` fuori dallo stage.

## Lasciato al builder

Struttura esatta dei componenti e dei nomi di classe; script o strumento per la conversione webp; parametri precisi di arrotondamento, ombre e animazioni (partendo dal mockup); numero e ordine delle sezioni sotto la griglia; come ritagliare le foto dei partner; testo delle didascalie.

## Decisioni successive

Il riquadro video della home e la dicitura "e video" nel footer sono rimandati a un task futuro, da fare quando Mara genera la clip. Fino ad allora il footer dichiara solo "foto" generate con AI.
