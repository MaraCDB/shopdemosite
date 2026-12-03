import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import { Plus, X } from 'lucide-react'
import { formatDayMonthIt } from '../../dates'
import {
  ANNOUNCEMENT_MAX_LENGTH,
  createAnnouncementDraft,
  draftFromAnnouncement,
  isAnnouncementVisible,
  publishAnnouncements,
} from '../../announcement'
import type { AnnouncementDraft } from '../../announcement'
import { ANNOUNCEMENTS_MAX } from '../../content'
import type { Announcement, DojoContent } from '../../content'
import type { IsoDate } from '../../../lido/booking/season'

interface AnnouncementsEditorProps {
  content: DojoContent
  today: IsoDate
  onSave: (content: DojoContent) => void
  feedback: ReactNode
  onEdit: () => void
}

interface AnnouncementDraftEditorProps {
  draft: AnnouncementDraft
  stored: Announcement | undefined
  number: number
  today: IsoDate
  problems: string[]
  onChange: (draft: AnnouncementDraft) => void
  onDelete: () => void
}

function statusOf(stored: Announcement | undefined, today: IsoDate): string | null {
  if (!stored) return null
  return isAnnouncementVisible(stored, today)
    ? `Online fino al ${formatDayMonthIt(stored.expiresOn, 'long')}`
    : 'Scaduto: sul sito non si vede'
}

function AnnouncementDraftEditor({
  draft,
  stored,
  number,
  today,
  problems,
  onChange,
  onDelete,
}: AnnouncementDraftEditorProps) {
  const fieldId = useId()
  const status = statusOf(stored, today)

  return (
    <fieldset className="karate-course-editor">
      <legend className="karate-course-editor__legend">Avviso {number}</legend>
      {status && <p className="karate-panel__status">{status}</p>}
      <div className="karate-field">
        <label className="karate-field__label" htmlFor={`${fieldId}-text`}>
          Testo dell&apos;avviso
        </label>
        <textarea
          id={`${fieldId}-text`}
          className="karate-input"
          rows={3}
          maxLength={ANNOUNCEMENT_MAX_LENGTH}
          value={draft.text}
          onChange={(event) => onChange({ ...draft, text: event.target.value })}
        />
        <span className="karate-field__counter">
          {draft.text.length}/{ANNOUNCEMENT_MAX_LENGTH}
        </span>
      </div>
      <div className="karate-field">
        <label className="karate-field__label" htmlFor={`${fieldId}-expires`}>
          Visibile fino al
        </label>
        <input
          id={`${fieldId}-expires`}
          type="date"
          className="karate-input"
          min={today}
          value={draft.expiresOn}
          onChange={(event) => onChange({ ...draft, expiresOn: event.target.value })}
        />
      </div>
      {problems.length > 0 && (
        <ul className="karate-problems" role="alert">
          {problems.map((problem) => (
            <li key={problem}>{problem}</li>
          ))}
        </ul>
      )}
      <div className="karate-course-editor__actions">
        <button type="button" className="karate-btn karate-btn--secondary" onClick={onDelete} aria-label={`Elimina avviso ${number}`}>
          <X size={18} aria-hidden="true" />
          Elimina avviso
        </button>
      </div>
    </fieldset>
  )
}

/** Notices form: up to five announcements, each with text and expiry date, published together. */
export function AnnouncementsEditor({ content, today, onSave, feedback, onEdit }: AnnouncementsEditorProps) {
  const [drafts, setDrafts] = useState<AnnouncementDraft[]>(content.announcements.map(draftFromAnnouncement))
  const [problemsById, setProblemsById] = useState<Record<string, string[]>>({})

  const storedById = new Map(content.announcements.map((announcement) => [announcement.id, announcement]))

  const addDraft = () => {
    onEdit()
    setDrafts((current) => [...current, createAnnouncementDraft(current, today)])
  }

  const publish = () => {
    const result = publishAnnouncements(drafts, content.announcements, today)
    if (!result.ok) {
      setProblemsById(result.problems)
      return
    }
    setProblemsById({})
    setDrafts(result.announcements.map(draftFromAnnouncement))
    onSave({ ...content, announcements: result.announcements })
  }

  return (
    <section className="karate-panel" aria-labelledby="karate-area-announcements-title">
      <h2 id="karate-area-announcements-title" className="karate-panel__title">
        Avvisi
      </h2>
      {drafts.length === 0 && <p className="karate-panel__status">Nessun avviso pubblicato</p>}
      {drafts.map((draft, index) => (
        <AnnouncementDraftEditor
          key={draft.id}
          draft={draft}
          stored={storedById.get(draft.id)}
          number={index + 1}
          today={today}
          problems={Object.hasOwn(problemsById, draft.id) ? problemsById[draft.id] : []}
          onChange={(changed) => {
            onEdit()
            setDrafts((current) => current.map((item) => (item.id === draft.id ? changed : item)))
          }}
          onDelete={() => {
            onEdit()
            setDrafts((current) => current.filter((item) => item.id !== draft.id))
          }}
        />
      ))}
      <button
        type="button"
        className="karate-btn karate-btn--secondary"
        disabled={drafts.length >= ANNOUNCEMENTS_MAX}
        onClick={addDraft}
      >
        <Plus size={18} aria-hidden="true" />
        Aggiungi avviso
      </button>
      <button type="button" className="karate-btn" onClick={publish}>
        Pubblica avvisi
      </button>
      {feedback}
    </section>
  )
}
