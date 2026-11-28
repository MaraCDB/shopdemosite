# Demo Lido Maredolce: bar, ristorante e servizio spiaggia (PORT-10)

Data: 2026-11-27. Repo: shopdemosite. Epica: PORT-10. Task: PORT-11 (spec e piano), PORT-13 (foto, video, logo), PORT-14 (tema e pagine), PORT-15 (prenotazione ombrellone).

## Intento

Nuova demo per demo.maramelchiori.it, da mostrare a gestori di lidi e anche a chi ha solo un bar o un ristorante sul mare. Il locale è immaginario: **Lido Maredolce — Relax Beach Food & Drink**, con bar, ristorante e servizio spiaggia.

Mara vuole una demo per ogni tipo di locale della ristorazione: Hosteria (esiste, tema scuro), Lido Maredolce (questa) e poi fast food con asporto (PORT-12). La demo deve essere online entro il 31 gennaio 2027, perché i lidi scelgono il sito prima della stagione (febbraio–aprile).

Riferimento: oasisantisidoro.it, usato come base per le sezioni senza copiarne testi, foto o grafica. Quel sito non ha orari, WhatsApp, menu nella pagina, mappa né prenotazione del tavolo, e manda gli ombrelloni su un servizio esterno. La demo mostra proprio queste cose.

## Obiettivi

- Sito su più pagine (come Nature): Home, Spiaggia, Bar & Ristorante, Contatti, più la pagina Prenota.
- Prenotazione dell'ombrellone nel sito, **per zona**: data, zona, posti rimasti, tipo di postazione, prezzo, dati del cliente, conferma.
- Chi ha solo un bar può ricevere il link diretto alla pagina Bar & Ristorante e capire da solo che sito avrebbe.
- Hero della home con video in loop e barra di prenotazione sopra.
- Tema unico chiaro, ricavato dal logo.
- Footer con il disclaimer: dati fittizi, foto generate con l'IA.
- Le altre demo (`/`, `/demo/classic`, `/demo/nature`, `/demo/essential`, `/demo/osteria`) restano identiche. L'unica modifica fuori dalla demo è la nuova card in `src/routes/index.tsx` e l'import del CSS in `src/styles.css`.

## Non obiettivi

- Nessun tema chiaro/scuro e nessun toggle (regola di Mara per tutte le demo).
- Nessuna sezione wellness.
- Nessun backend, nessuna chiamata di rete, nessun salvataggio reale: tutto è finto e lato client.
- Nessuna mappa degli ombrelloni posto per posto: il numero lo assegna il lido (scelta di Mara sul mockup).
- Nessuna mezza giornata, nessun abbonamento settimanale o stagionale prenotabile (scelta mia: il listino può citarli come "su richiesta").
- Nessun cookie banner: nessun servizio esterno, nessuna mappa Google.

## Anti-obiettivi

- Sembrare un template o un clone di oasisantisidoro.it.
- Un flusso di prenotazione che su telefono si inceppa o costringe a zoomare.
- Un hero pesante che rallenta l'apertura su mobile.

## Approcci considerati

1. **Stesso schema di Nature, prenotazione su pagina propria con i parametri nell'indirizzo (scelto).** Layout route, pagine figlie, codice e dati in `src/demos/lido/`, CSS dedicato `[data-demo="lido"]`. La pagina `/demo/lido/prenota` legge data e zona dall'indirizzo, così la barra dell'hero e il pulsante "Prenota" ci arrivano con le scelte fatte, il link si può condividere e ricaricare la pagina non perde niente.
2. **Componenti condivisi con Osteria e Nature** (foto, dock WhatsApp, footer). Scartato: toccherebbe demo che devono restare invariate.
3. **Prenotazione dentro la pagina Spiaggia, con lo stato solo in memoria.** Scartato: la barra dell'hero non potrebbe passarle le scelte e un ricaricamento perderebbe tutto.

Sul servizio spiaggia Mara ha scelto la prenotazione nel sito invece di un semplice listino con richiesta su WhatsApp. Sul mockup ha scelto la prenotazione per zona invece della mappa posto per posto. Per la home ha scelto la barra di prenotazione nell'hero invece di un hero pulito seguito da blocchi di racconto.

## Identità visiva (decisa)

- **Logo:** `_materiale\demo\LIDO\LOGO.jpg` (1493×640, sfondo bianco). Sul fondo sabbia il bianco si toglie con `mix-blend-mode: multiply`, senza un nuovo file. Nessuna versione trasparente è disponibile. Nel footer petrolio il multiply non funziona: lì niente immagine, ma il nome "Maredolce" scritto nel font corsivo dei titoli, in sabbia chiara, con "RELAX BEACH FOOD & DRINK" in oro (scelta mia).
- **Palette:** petrolio `#16343F` (testi, menu, footer), oro del logo `#C08A2E` (solo decorazioni e testi grandi), oro scuro intorno a `#9A6A1C` per pulsanti con testo bianco (contrasto almeno 4,5:1), sabbia chiara `#FBF6EC` (sfondo), sabbia `#EBDCC0` (fasce), turchese `#2A8F95` (mare, posti liberi). Il builder può ritoccare le tonalità per il contrasto senza cambiare la famiglia di colori.
- **Font:** un corsivo simile a quello di "Maredolce" nel logo, solo per i titoli grandi; un sans pulito per il resto, in linea con il maiuscolo spaziato del logo. Self-hosted in woff2 con licenza libera (OFL) e `font-display: swap`. La scelta dei due font è lasciata al builder.
- Riferimento visivo: mockup `palette.html`, `home-layout.html` e soprattutto `home-preview.html` (anteprima della home con foto e logo veri, approvata da Mara il 2026-11-27) in `.superpowers/brainstorm/` (non committati); copia della palette in `_materiale\demo\LIDO\palette.PNG`. Nell'anteprima i font sono Dancing Script (titoli) e Montserrat (testo): sono il punto di partenza, il builder può cambiarli solo con alternative molto simili.

## Materiale disponibile

In `_materiale\demo\LIDO\` (fuori dalla repo), tutto generato da Mara con l'IA:

| File | Dimensioni | Uso |
|---|---|---|
| `hero-spiaggia.jpg` (in realtà è WebP) | 1376×768 | poster del video, hero desktop |
| `hero-spiaggia-mobile.jpg` | 768×1376 | hero sotto i 768 px |
| `hero-video.mp4` | 3,2 MB | video hero da 768 px in su |
| `spiaggia-prima-fila.jpg`, `spiaggia-lettini.jpg`, `spiaggia-servizi.jpg` | 1200–1264 di larghezza | pagina Spiaggia, card della home |
| `bar-bancone.jpg`, `bar-colazione.jpg`, `bar-cocktail.jpg` | idem | pagina Bar & Ristorante, card della home |
| `ristorante-veranda.jpg`, `piatto-vongole.jpg`, `piatto-frittura.jpg`, `piatto-insalata.jpg` | idem | pagina Bar & Ristorante |
| `aperitivo-tramonto.jpg` | 1376×768 | fascia aperitivo (home e Bar & Ristorante) |
| `menù.jpg` | 864×1152 | copertina del menu accanto a "Sfoglia il menu" |
| `LOGO.jpg` | 1493×640 | intestazione e footer |

Le foto vanno in `public/resources/lido/` come `*-600.webp` e `*-1200.webp`; il video in MP4 H.264 e WebM, circa 2 MB al massimo. La conversione usa uno script e un ffmpeg temporanei fuori dalla repo (ffmpeg non è installato sul PC). I file sorgente non entrano mai nella repo.

## Contenuti (dati di fantasia, decisi da me)

- **Stagione:** dal 1° giugno al 15 settembre, tutti i giorni.
- **Orari:** spiaggia 8:30–19:30; bar 8:00–20:00, venerdì e sabato fino alle 24 con aperitivo e DJ set; ristorante a pranzo 12:30–15:00.
- **Indirizzo e telefono:** di fantasia e chiaramente finti, come nella Hosteria. WhatsApp con numero finto.
- **Servizi spiaggia (icone):** ombrelloni e lettini, docce calde, cabine, bagnino, wifi, bar in spiaggia con servizio all'ombrellone, parcheggio, accesso per carrozzine.
- **Zone:** prima fila (fila 1, 8 postazioni), file centrali (file 2–3, 16 postazioni), ultime file (file 4–6, 24 postazioni).
- **Periodi:** bassa stagione (giugno e 1–15 settembre), media (luglio), alta (agosto).
- **Prezzi giornalieri, ombrellone + 2 lettini:**

| Zona | Bassa | Media | Alta |
|---|---|---|---|
| Prima fila | € 25 | € 32 | € 40 |
| File centrali | € 20 | € 26 | € 32 |
| Ultime file | € 16 | € 20 | € 25 |

- **Ombrellone + 1 lettino:** € 5 in meno. **Solo lettino** (in qualunque zona): € 8 / € 10 / € 12.
- **Menu in HTML**, categorie: Colazione, Pranzo (primi, secondi di mare, insalate e friselle), Bar (caffetteria, cocktail, analcolici), Aperitivo. Piatti e prezzi realistici, nota sugli allergeni. Il dettaglio dei piatti è lasciato al builder.

## Pagine

Route di base `/demo/lido`. Intestazione comune: logo, menu (Spiaggia, Bar & Ristorante, Contatti) e pulsante "Prenota" sempre visibile; su mobile menu a pannello. Footer comune: orari, contatti, link alle pagine, disclaimer. Pulsante WhatsApp fisso in basso, come nella Hosteria.

1. **Home** (`/demo/lido`)
   - Hero: video in loop (muto, `playsinline`, poster) da 768 px in su; sotto i 768 px la foto verticale. Chi ha "riduci animazioni" vede solo la foto. Sopra: "RELAX · BEACH · FOOD & DRINK", titolo, barra di prenotazione (data, zona, "Vedi posti") che porta a `/demo/lido/prenota` con data e zona già scelte.
   - Tre card: Spiaggia, Bar, Ristorante, ognuna con foto e link alla sua pagina.
   - Fascia aperitivo al tramonto con orari del weekend.
   - Fascia stagione (date di apertura) e posti liberi oggi, presi dalla stessa logica della prenotazione.
2. **Spiaggia** (`/demo/lido/spiaggia`): presentazione, griglia dei servizi con icone, listino per zona e periodo (tabella sopra), regole principali in breve (testo, nessun PDF), pulsante verso Prenota.
3. **Bar & Ristorante** (`/demo/lido/bar-ristorante`): bar e colazioni, pranzo in veranda, aperitivo al tramonto, menu completo in HTML con la copertina `menù.jpg`, prenotazione del tavolo per il pranzo (data, ora, persone, nome, telefono; conferma finta). Il tavolo usa lo stesso modulo di stagione della prenotazione ombrellone: solo date di stagione, fuori stagione parte dal 1° giugno; orari 12:30, 13:00, 13:30, 14:00; da 1 a 10 persone (scelta mia). Questa pagina deve stare in piedi da sola, perché è quella da mandare a chi ha solo un bar. Qui il pulsante sempre visibile dell'intestazione diventa "Prenota un tavolo" e porta al modulo del tavolo nella pagina; la voce Spiaggia resta nel menu (scelta di Mara).
4. **Contatti** (`/demo/lido/contatti`): orari di stagione, indirizzo con mappa disegnata in SVG (come la Hosteria, nessun servizio esterno), telefono, WhatsApp, email, modulo di contatto con conferma finta.
5. **Prenota** (`/demo/lido/prenota`): il flusso descritto sotto.

## Prenotazione ombrellone

Parametri nell'indirizzo, validati con zod: `data` (AAAA-MM-GG) e `zona` (`prima-fila`, `centrali`, `ultime`), entrambi facoltativi. Valori non validi o date fuori stagione vengono ignorati, senza errori a schermo.

Passi, tutti nella stessa pagina:

1. **Giorno:** scorciatoie per i prossimi giorni della stagione più un selettore di data limitato alla stagione. Le date passate e fuori stagione non si possono scegliere.
2. **Zona:** tre schede con posti liberi e prezzo per quel giorno. Una zona piena non si può scegliere.
3. **Postazione:** ombrellone + 2 lettini, ombrellone + 1 lettino, solo lettino.
4. **Riepilogo:** data, zona, postazione, totale; poi nome e telefono, obbligatori e validati. Una prenotazione vale per un giorno e una postazione; per gruppi c'è una riga "Siete in tanti? Scriveteci su WhatsApp" (scelta mia).
5. **Conferma:** codice di prenotazione finto e la scritta "Demo: nessuna prenotazione reale". Il numero dell'ombrellone "lo assegna il lido all'arrivo".

**Disponibilità finta:** stabile per data e zona (lo stesso giorno mostra sempre gli stessi numeri), più piena nel weekend e ad agosto, a volte piena in prima fila ad agosto. Il calcolo è deterministico, senza `Math.random`.

**Data di oggi:** calcolata nel browser dopo il montaggio, come in `src/demos/osteria/components/BookingForm.tsx`, perché le pagine sono prerenderizzate e altrimenti resterebbe la data della build. Le date sono in ora locale. Dall'indirizzo si accettano date di stagione di qualunque anno futuro.

**"Oggi" e la demo fuori stagione:** la demo sarà vista soprattutto da novembre ad aprile, quando la stagione è chiusa. In quel caso la pagina parte dalla prossima stagione (es. 1° giugno 2027) e lo dice in una riga. La fascia "posti liberi oggi" della home, fuori stagione, mostra invece "Apriamo il 1° giugno".

## Struttura del codice (vincoli)

- Layout `src/routes/demo/lido.tsx` con `<div data-demo="lido">`; pagine in `src/routes/demo/lido/`.
- Componenti, dati e logica in `src/demos/lido/` (`components/`, `data/`, `booking/`).
- CSS dedicato `src/demos/lido/lido.css`, importato in `src/styles.css` come `layer(components)`. Ogni selettore ha il prefisso `[data-demo="lido"]`, tranne `@font-face` e `@keyframes`. Nessuna utility Tailwind nei componenti della demo.
- Stessi componenti condivisi delle altre demo: solo `DemoBar` e `DemoCard`. Foto, dock WhatsApp e form si riscrivono dentro `src/demos/lido/` seguendo i modelli di `src/demos/osteria/`, senza importarli.
- Logica di stagione, prezzi, disponibilità e parametri dell'indirizzo in moduli `.ts` puri, con test Vitest accanto (`*.test.ts`; Vitest gira in ambiente node e include solo `.ts`).
- Card della demo nell'array `demos` di `src/routes/index.tsx`, con un'immagine di anteprima in `public/resources/lido.webp` presa dal sito finito, in WebP come per Classic, Nature ed Essential.

## Verifica

- Test Vitest della logica di prenotazione verdi, più tutta la suite.
- `npx tsc --noEmit` e `pnpm build` verdi. La repo non ha ESLint: non lo si aggiunge in questo lavoro, perché segnalerebbe problemi nelle altre demo che devono restare invariate (scelta mia; eventuale task a parte).
- Controllo nel browser a 1440, 1024 e 390 px di tutte le pagine e del flusso di prenotazione completo, compreso il caso fuori stagione.
- Contrasto di testi e pulsanti almeno 4,5:1.
- Le altre demo identiche a prima (confronto visivo della home e delle demo esistenti).

## Lavoro nella repo

Il ramo `redesign/comic-continuity` è 44 commit avanti a `main` (nuova griglia delle card in `src/routes/index.tsx`, gran parte di `src/styles.css`, `vitest.config.ts`) e ha modifiche non committate di PORT-9 (Essential, in corso). Il Lido si sviluppa in un worktree separato su un nuovo ramo `feature/lido-maredolce`, creato da `redesign/comic-continuity`, per non toccare quel lavoro. Ordine di pubblicazione deciso da Mara: prima il restyle a fumetto va su `main`, poi il Lido. Niente merge su `main` senza l'OK di Mara.

## Lasciato al builder

- Scelta dei font, icone (lucide-react è già nel progetto), testi e piatti del menu.
- Disposizione interna delle sezioni, animazioni leggere, dettagli del menu mobile.
- Formula della disponibilità finta, purché rispetti i vincoli sopra.
- Ordine dei task nel piano, purché PORT-13 (materiale) venga prima delle pagine.
