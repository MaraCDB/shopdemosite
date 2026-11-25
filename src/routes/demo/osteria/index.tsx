import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { BookingForm } from '@/demos/osteria/components/BookingForm'
import { Photo } from '@/demos/osteria/components/Photo'
import { whatsappUrl } from '@/demos/osteria/components/ContactDock'
import { WhatsAppIcon } from '@/demos/osteria/components/WhatsAppIcon'
import { scrollToSection } from '@/demos/osteria/scrollToSection'

export const Route = createFileRoute('/demo/osteria/')({
  component: OsteriaHome,
})

const dishes = [
  {
    photo: 'tagliatelle',
    photoHeight: 655,
    photoDescription: 'Piatto fondo di tagliatelle al ragù bianco con parmigiano e prezzemolo su un tavolo di legno',
    name: 'Tagliatelle al ragù bianco',
    description: 'Sfoglia tirata al mattino, ragù di cortile cotto per tre ore, scorza di limone.',
  },
  {
    photo: 'tagliata',
    photoHeight: 655,
    photoDescription: 'Tagliata di manzo alla brace su tagliere di legno con rucola, pomodorini, scaglie di grana e rosmarino',
    name: 'Tagliata di manzo alla brace',
    description: 'Controfiletto da 250 g, rucola, scaglie di grana e sale in fiocchi.',
  },
  {
    photo: 'tiramisu',
    photoHeight: 670,
    photoDescription: 'Porzione di tiramisù con cacao e foglioline di menta in una ciotola di ceramica',
    name: 'Tiramisù della casa',
    description: 'Mascarpone, savoiardi bagnati nel caffè del giorno, cacao amaro.',
  },
]

const events = [
  {
    day: '04',
    month: 'Dic',
    weekday: 'Ven',
    title: 'Serata degustazione vini',
    description: "Cinque calici di cantine dell'Appennino, abbinati a cinque assaggi dello chef.",
    meta: 'Ore 20:00',
  },
  {
    day: '12',
    month: 'Dic',
    weekday: 'Sab',
    title: 'Musica dal vivo',
    description: 'Trio jazz in sala dalle 21:30. Cucina aperta fino a mezzanotte.',
    meta: 'Ore 21:30',
  },
  {
    day: '20',
    month: 'Dic',
    weekday: 'Dom',
    title: 'Brunch della domenica',
    description: 'Buffet di dolce e salato, uova, focacce e spremute.',
    meta: 'Ore 11:00',
  },
]

const openingHours = [
  { weekdayIndex: 1, day: 'Lunedì', hours: 'Chiuso' },
  { weekdayIndex: 2, day: 'Martedì', hours: '12:00–14:30 · 19:00–23:00' },
  { weekdayIndex: 3, day: 'Mercoledì', hours: '12:00–14:30 · 19:00–23:00' },
  { weekdayIndex: 4, day: 'Giovedì', hours: '12:00–14:30 · 19:00–23:00' },
  { weekdayIndex: 5, day: 'Venerdì', hours: '12:00–14:30 · 19:00–24:00' },
  { weekdayIndex: 6, day: 'Sabato', hours: '12:00–14:30 · 19:00–24:00' },
  { weekdayIndex: 0, day: 'Domenica', hours: '12:00–15:30' },
]

const contacts = [
  { label: 'Telefono', value: '+39 000 000 0000', hint: 'Dal martedì alla domenica' },
  { label: 'Email', value: 'info@esempio.it', hint: 'Risposta entro un giorno' },
  { label: 'Social', value: '@hosteriademo', hint: 'Instagram · Facebook' },
]

const mapStreets = ['M-10 90 L410 60', 'M-10 230 L410 260', 'M110 -10 L90 350', 'M290 -10 L310 350']

function OsteriaHome() {
  const [todayIndex, setTodayIndex] = useState<number>()

  useEffect(() => setTodayIndex(new Date().getDay()), [])

  return (
    <>
      <div className="hero-band">
        <img
          className="hero-photo"
          src="/resources/osteria/hero-1584.webp"
          srcSet="/resources/osteria/hero-960.webp 960w, /resources/osteria/hero-1584.webp 1584w"
          sizes="100vw"
          width="1584"
          height="672"
          alt="Sala in pietra della Hosteria Demo con il cuoco al forno a legna e, in primo piano, tagliata alla brace, tagliatelle e un calice di vino rosso"
          loading="eager"
          fetchPriority="high"
        />
        <div className="wrap hero">
          <div>
            <p className="eyebrow">Carne alla brace & cucina tipica</p>
            <h1>Hosteria Demo</h1>
            <p className="lead">
              Brace sempre accesa, ricette di casa e una sala in pietra dove il tempo rallenta.
              Quaranta coperti a due passi dal centro, cucina aperta fino a mezzanotte nel fine
              settimana.
            </p>
            <div className="actions">
              <a className="btn hero-cta" href="#prenota" onClick={scrollToSection}>
                Prenota un tavolo
              </a>
              <a className="btn hero-ghost" href="#menu" onClick={scrollToSection}>
                Guarda il menu
              </a>
            </div>
          </div>
        </div>
      </div>

      <section id="menu">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Il menu</p>
            <h2>Un menu che segue le stagioni</h2>
            <p>
              Una carta curata, costruita sui prodotti del territorio. Qui tre piatti simbolo della
              casa, il resto è nel menu completo.
            </p>
          </div>
          <div className="dishes">
            {dishes.map((dish) => (
              <article className="dish" key={dish.name}>
                <Photo
                  className="ph"
                  name={dish.photo}
                  height={dish.photoHeight}
                  alt={dish.photoDescription}
                  sizes="(min-width: 900px) 344px, 100vw"
                />
                <div className="row">
                  <h3>{dish.name}</h3>
                </div>
                <p>{dish.description}</p>
              </article>
            ))}
          </div>
          <div className="menu-cta">
            <Photo
              name="menu"
              height={509}
              alt="Libro del menu in cuoio inciso appoggiato su un tavolo apparecchiato con tovaglia di lino, all'aperto"
              sizes="(min-width: 900px) 580px, 100vw"
            />
            <div className="menu-cta__actions">
              <a className="btn" href="https://example.com/menu-osteria-demo.pdf" target="_blank" rel="noopener">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 20h16" />
                </svg>
                Scarica il menu (PDF)
              </a>
              <span>Aggiornato a novembre 2026</span>
            </div>
          </div>
        </div>
      </section>

      <section id="prenota" className="band">
        <div className="wrap book">
          <div className="book-info">
            <p className="eyebrow">Prenota</p>
            <h2>Riserva il tuo tavolo</h2>
            <p>Compila la richiesta e ti confermiamo entro due ore, in orario di apertura.</p>
            <ul>
              <li>Gruppi oltre 10 persone: scrivici su WhatsApp</li>
              <li>Tavolo tenuto 15 minuti oltre l'orario</li>
              <li>Menu per celiaci e vegetariani su richiesta</li>
            </ul>
          </div>
          <BookingForm />
        </div>
      </section>

      <section id="eventi">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Eventi</p>
            <h2>Prossime serate</h2>
            <p>Posti limitati: per gli eventi la prenotazione è consigliata.</p>
          </div>
          <Photo
            className="photo photo--wide"
            name="eventi"
            height={670}
            alt="Serata di musica dal vivo in sala: una cantante e un chitarrista suonano davanti al muro in pietra mentre i clienti cenano a lume di candela"
            sizes="(min-width: 1120px) 1088px, 100vw"
          />
          <div className="events">
            {events.map((event) => (
              <article className="event" key={event.title}>
                <div className="date">
                  <b>{event.day}</b>
                  <span>
                    {event.month}
                    <br />
                    {event.weekday}
                  </span>
                </div>
                <h3>{event.title}</h3>
                <p>{event.description}</p>
                <p className="meta">{event.meta}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="location" className="band">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Location</p>
            <h2>Dove siamo</h2>
          </div>
          <div className="loc">
            <div>
              <address>
                Via Roma 1
                <br />
                00100 Città (XX)
              </address>
              <table className="hours" id="hours">
                <caption style={{ position: 'absolute', left: '-9999px' }}>Orari di apertura</caption>
                <tbody>
                  {openingHours.map((row) => (
                    <tr key={row.day} className={row.weekdayIndex === todayIndex ? 'today' : undefined}>
                      <th scope="row">{row.day}</th>
                      <td>{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <a
                className="btn"
                href="https://www.google.com/maps/search/?api=1&query=Via+Roma+1+Roma"
                target="_blank"
                rel="noopener"
              >
                Indicazioni stradali
              </a>
            </div>
            <div className="loc__media">
              <Photo
                name="esterno"
                height={509}
                alt="Esterno della trattoria in pietra con pergolato in legno, tavoli apparecchiati all'aperto e piante in vaso"
                sizes="(min-width: 900px) 545px, 100vw"
              />
              <div className="map" role="img" aria-label="Segnaposto della mappa con la posizione del ristorante">
                <span className="tag">Mappa · segnaposto</span>
                <svg viewBox="0 0 400 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <g stroke="var(--line)" strokeWidth="10" strokeLinecap="round" fill="none">
                    {mapStreets.map((street) => (
                      <path key={street} d={street} />
                    ))}
                  </g>
                  <g stroke="var(--bg)" strokeWidth="4" strokeLinecap="round" fill="none">
                    {mapStreets.map((street) => (
                      <path key={street} d={street} />
                    ))}
                  </g>
                  <path d="M-10 160 L410 170" stroke="var(--ph-b)" strokeWidth="5" fill="none" />
                  <g transform="translate(200 160)">
                    <circle r="26" fill="var(--accent)" opacity=".2" />
                    <path d="M0 -22c-10 0-17 7-17 16 0 12 17 28 17 28s17-16 17-28c0-9-7-16-17-16z" fill="var(--accent)" />
                    <circle cy="-6" r="6" fill="var(--accent-fg)" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contatti">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Contatti</p>
            <h2>Scrivici o chiamaci</h2>
            <p>Per prenotazioni, gruppi e cene aziendali rispondiamo ogni giorno dalle 10:00 alle 22:00.</p>
          </div>
          <div className="contacts">
            {contacts.map((contact) => (
              <div className="contact" key={contact.label}>
                <span className="label">{contact.label}</span>
                <span className="value">{contact.value}</span>
                <span className="hint">{contact.hint}</span>
              </div>
            ))}
          </div>
          <div className="contacts-cta">
            <a
              className="btn"
              style={{ background: 'var(--wa)', color: 'var(--wa-fg)' }}
              href={whatsappUrl}
              target="_blank"
              rel="noopener"
            >
              <WhatsAppIcon />
              Scrivici su WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
