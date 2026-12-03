import { useState } from 'react'
import type { ReactNode } from 'react'
import { Plus } from 'lucide-react'
import { createEntryDraft, draftFromEntry, entryDraftProblems, entryFromDraft, sortEntries } from '../../calendar'
import type { CalendarEntryDraft } from '../../calendar'
import { CALENDAR_ENTRIES_MAX } from '../../content'
import type { DojoContent } from '../../content'
import type { IsoDate } from '../../../lido/booking/season'
import { CalendarEntryEditor } from './CalendarEntryEditor'

interface CalendarEditorProps {
  content: DojoContent
  today: IsoDate
  onSave: (content: DojoContent) => void
  feedback: ReactNode
  onEdit: () => void
}

/** Calendar form: up to 40 closures and events, each with title, dates and time, saved together in date order. */
export function CalendarEditor({ content, today, onSave, feedback, onEdit }: CalendarEditorProps) {
  const [drafts, setDrafts] = useState<CalendarEntryDraft[]>(content.calendar.map(draftFromEntry))
  const [problemsById, setProblemsById] = useState<Record<string, string[]>>({})

  const addDraft = () => {
    onEdit()
    setDrafts((current) => [...current, createEntryDraft(current, today)])
  }

  const save = () => {
    const problems: Record<string, string[]> = {}
    for (const draft of drafts) {
      const draftProblems = entryDraftProblems(draft)
      if (draftProblems.length > 0) problems[draft.id] = draftProblems
    }
    setProblemsById(problems)
    if (Object.keys(problems).length > 0) return
    const calendar = sortEntries(drafts.map(entryFromDraft))
    setDrafts(calendar.map(draftFromEntry))
    onSave({ ...content, calendar })
  }

  const clearProblems = (id: string) => {
    setProblemsById((current) => {
      if (!(id in current)) return current
      const remaining = { ...current }
      delete remaining[id]
      return remaining
    })
  }

  return (
    <section className="karate-panel" aria-labelledby="karate-area-calendar-title">
      <h2 id="karate-area-calendar-title" className="karate-panel__title">
        Calendario
      </h2>
      {drafts.length === 0 && <p className="karate-panel__status">Nessuna voce in calendario</p>}
      {drafts.map((draft, index) => (
        <CalendarEntryEditor
          key={draft.id}
          draft={draft}
          number={index + 1}
          problems={problemsById[draft.id] ?? []}
          onChange={(changed) => {
            onEdit()
            clearProblems(draft.id)
            setDrafts((current) => current.map((item) => (item.id === draft.id ? changed : item)))
          }}
          onDelete={() => {
            onEdit()
            clearProblems(draft.id)
            setDrafts((current) => current.filter((item) => item.id !== draft.id))
          }}
        />
      ))}
      <button
        type="button"
        className="karate-btn karate-btn--secondary"
        disabled={drafts.length >= CALENDAR_ENTRIES_MAX}
        onClick={addDraft}
      >
        <Plus size={18} aria-hidden="true" />
        Aggiungi voce
      </button>
      <button type="button" className="karate-btn" onClick={save}>
        Salva calendario
      </button>
      {feedback}
    </section>
  )
}
