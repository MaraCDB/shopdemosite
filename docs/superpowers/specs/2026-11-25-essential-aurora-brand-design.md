# Demo Essential — logo, foto e palette di Studio Aurora — Design

**Data:** 2026-11-25
**Stato:** approvato da Mara in brainstorming (mockup `docs/mockups/essential-palette.html`, colonna B)

## Intento

La demo `/demo/essential` (Studio Aurora, consulenza fiscale e contabile) oggi ha
solo testo: nome nell'header, hero senza immagini, palette verde bosco. Mara ha
generato un logo e un banner per lo studio: la demo deve acquisire un'identità
visiva coerente con quel materiale, restando una pagina HTML leggibile su mobile.

## Obiettivi

- Logo di Studio Aurora nell'header al posto del nome in testo.
- Foto (le due persone alla scrivania) nell'hero, accanto ai testi.
- Palette neutra con accento rosso al posto del verde.

## Non obiettivi

- Nessun cambio a testi, sezioni, struttura o animazioni della demo.
- Il banner non entra intero: i suoi testi sono dentro l'immagine (bottone non
  cliccabile, illeggibile su mobile, duplicato dell'hero).
- Nessun push o merge: commit locale sul branch `redesign/comic-continuity`.

## Anti-obiettivi

- Un logo sgranato o con alone bianco visibile.
- Overflow orizzontale su mobile.
- Perdere il disclaimer nel footer ("Demo con dati fittizi. Le foto sono generate
  con l'intelligenza artificiale.").

## Approcci considerati

1. **Banner intero come hero.** Scartato: testo nell'immagine, CTA finta, mobile illeggibile.
2. **Logo ridisegnato in SVG.** Scartato: reinterpretazione del logo di Mara.
3. **Logo rigenerato da Mara + foto ritagliata dal banner + palette nuova in CSS.** Scelto.

## Materiale

In `C:\Users\Mara\Workspace\_materiale\demo\` (fuori dal repo, mai committato):

- `studio_aurora_logo_red.jpg` — 1024×341, fondo bianco, margini ampi; quasi nero + rosso.
- `studio_aurora_banner.jpg` — 1792×592; la foto è a destra, circa x 1280–1690, y 100–490.

## Decisioni

### Palette (colonna B del mockup)

| Ruolo | Colore |
|---|---|
| Fondo pagina, header, sezione servizi | `#FFFFFF` |
| Fondo hero, fondo card | `#F3F4F6` |
| Bordi, testo su fondo scuro | `#D1D5DB` |
| Testo, titoli, icone, fasce scure (problema, CTA finale, footer), bordo foto | `#111827` |
| Bottoni, bordo superiore card, frase evidenziata su fondo scuro | `#EF4444` |

Il verde (`#1F3D2B`, `#7C9A87`, `#DCE8E2`) sparisce da `src/demos/essential/essential.css`.

Bottoni: fondo `#EF4444` con testo bianco, come nel mockup. Mara ha scelto così
sapendo che il contrasto (~3,8:1) è sotto il 4,5:1 WCAG AA per testo a 14px
(alternativa scartata: `#DC2626`, ~4,8:1).

### Logo

- Ritagliare i margini bianchi, rendere trasparente il fondo, salvare in
  `public/resources/essential/logo.webp`.
- In `src/demos/essential/components/Header.tsx` l'immagine sostituisce
  `header__name` e `header__tagline`; `alt="Studio Aurora – Consulenza fiscale e contabile"`.

### Foto hero

- Ritaglio della foto dal banner in un solo webp a risoluzione nativa
  (`public/resources/essential/hero-photo.webp`, circa 420×390): nel banner la foto
  è larga solo ~420 px, quindi versioni da 600/1200 sarebbero ingrandimenti.
  Larghezza mostrata al massimo 420px. Per una foto nitida su schermi grandi
  servirebbe rigenerarla da sola (fuori da questo task).
- Desktop: testo a sinistra, foto a destra, bordo 3px `#111827`, angoli arrotondati.
  Mobile: foto sotto il testo.

## Lasciato al builder

- Strumento per ritaglio, trasparenza e webp (Python non installato; Node
  disponibile).
- Altezza del logo nell'header normale e nello stato `header--scrolled`.
- Breakpoint e proporzioni esatte dell'hero, nel rispetto del mockup.

## Verifica

- `npx tsc --noEmit` e `npm run build` verdi (nessuno script di test o lint nel repo).
- Screenshot a 1280px e 390px: logo nitido senza alone, foto nell'hero, nessun
  overflow orizzontale, disclaimer nel footer.
