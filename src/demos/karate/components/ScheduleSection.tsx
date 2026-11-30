import { Link } from '@tanstack/react-router'
import { MessageCircle } from 'lucide-react'
import { formatDayMonthIt } from '../dates'
import { SAMPLE_COURSES } from '../sampleContent'
import { isScheduleCurrent, seasonOf } from '../season'
import type { DojoState } from '../useDojoContent'
import { TRIAL_MESSAGE, whatsappLink } from '../whatsapp'
import { CourseCard } from './CourseCard'
import { KaratePhoto } from './KaratePhoto'

interface ScheduleSectionProps {
  state: DojoState | undefined
}

const PHOTO_STRIP = [
  { name: 'bambini-saluto', alt: 'Un bambino in kimono saluta con un inchino' },
  { name: 'maestro-correzione', alt: 'Il maestro corregge la posizione di un allievo' },
  { name: 'kata-adulto', alt: 'Un praticante adulto esegue un kata' },
] as const

/** Courses and weekly schedule: sample courses before mounting, a fallback box when the stored schedule belongs to a past season. */
export function ScheduleSection({ state }: ScheduleSectionProps) {
  const schedule = state?.content.schedule
  const isOutdated = state !== undefined && !isScheduleCurrent(state.content.schedule, state.today)

  return (
    <section id="corsi" className="karate-section" aria-labelledby="karate-courses-title">
      <div className="karate-container">
        <h2 id="karate-courses-title" className="karate-section__title">
          Corsi e orari
        </h2>
        {isOutdated ? (
          <div className="karate-notice-box">
            <p>Orari della nuova stagione in aggiornamento: scrivici su WhatsApp</p>
            <a href={whatsappLink(TRIAL_MESSAGE)} target="_blank" rel="noopener noreferrer" className="karate-btn">
              <MessageCircle size={18} aria-hidden="true" />
              Scrivici su WhatsApp
            </a>
          </div>
        ) : schedule ? (
          <p className="karate-section__meta">
            Stagione {seasonOf(schedule.updatedOn).label} · aggiornati il {formatDayMonthIt(schedule.updatedOn, 'long')}
          </p>
        ) : (
          <p className="karate-section__meta" aria-hidden="true">
            &nbsp;
          </p>
        )}
        <div className="karate-photo-strip">
          {PHOTO_STRIP.map((photo) => (
            <KaratePhoto
              key={photo.name}
              name={photo.name}
              alt={photo.alt}
              sizes="(min-width: 1184px) 360px, 33vw"
              className="karate-photo-strip__image"
            />
          ))}
        </div>
        {!isOutdated && (
          <div className="karate-courses">
            {(schedule?.courses ?? SAMPLE_COURSES).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
        <Link to="/demo/karate/area" className="karate-area-link">
          Sei il maestro? Prova a cambiare gli orari dal telefono →
        </Link>
      </div>
    </section>
  )
}
