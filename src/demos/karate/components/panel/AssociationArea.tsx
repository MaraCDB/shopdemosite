import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import type { DojoContent } from '../../content'
import { useDojoContent } from '../../useDojoContent'
import { AnnouncementsEditor } from './AnnouncementsEditor'
import { CalendarEditor } from './CalendarEditor'
import { ScheduleEditor } from './ScheduleEditor'

type Section = 'announcements' | 'schedule' | 'calendar'
type Outcome = { section: Section; saved: boolean }

const SAVE_ERROR = 'Non riesco a salvare su questo dispositivo: la memoria del browser non è disponibile.'

/** Association area: demo band, notices, schedule and calendar editors and reset of the demo data. */
export function AssociationArea() {
  const { state, save, reset } = useDojoContent()
  const [outcome, setOutcome] = useState<Outcome | undefined>(undefined)
  const [editorsVersion, setEditorsVersion] = useState(0)

  const saveFrom = (section: Section) => (content: DojoContent) => {
    setOutcome({ section, saved: save(content) })
  }

  const clearOutcome = () => setOutcome(undefined)

  const renderFeedback = (section: Section) => {
    if (outcome?.section !== section) return null
    return outcome.saved ? (
      <p className="karate-feedback" role="status">
        Salvato. <Link to="/demo/karate">Guarda il sito</Link>
      </p>
    ) : (
      <p className="karate-feedback karate-feedback--error" role="alert">
        {SAVE_ERROR}
      </p>
    )
  }

  const resetDemo = () => {
    if (!window.confirm('Cancellare le modifiche e tornare ai dati della demo?')) return
    reset()
    setOutcome(undefined)
    setEditorsVersion((version) => version + 1)
  }

  return (
    <>
      <p className="karate-demo-band">
        Demo: le modifiche restano solo su questo dispositivo. Sul sito vero le vedrebbero tutti.
      </p>
      <div className="karate-area">
        <h1 className="karate-area__title">Area associazione</h1>
        {state ? (
          <>
            <AnnouncementsEditor
              key={`announcements-${editorsVersion}`}
              content={state.content}
              today={state.today}
              onSave={saveFrom('announcements')}
              feedback={renderFeedback('announcements')}
              onEdit={clearOutcome}
            />
            <ScheduleEditor
              key={`schedule-${editorsVersion}`}
              content={state.content}
              today={state.today}
              onSave={saveFrom('schedule')}
              feedback={renderFeedback('schedule')}
              onEdit={clearOutcome}
            />
            <CalendarEditor
              key={`calendar-${editorsVersion}`}
              content={state.content}
              today={state.today}
              onSave={saveFrom('calendar')}
              feedback={renderFeedback('calendar')}
              onEdit={clearOutcome}
            />
            <button type="button" className="karate-btn karate-btn--secondary" onClick={resetDemo}>
              Ripristina i dati della demo
            </button>
          </>
        ) : (
          <p>Caricamento…</p>
        )}
      </div>
    </>
  )
}
