import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import { addDays, formatDayMonthIt } from '../../dates'
import {
  ANNOUNCEMENT_MAX_LENGTH,
  announcementProblems,
  isAnnouncementVisible,
  publishAnnouncement,
} from '../../announcement'
import type { DojoContent } from '../../content'
import type { IsoDate } from '../../../lido/booking/season'

interface AnnouncementEditorProps {
  content: DojoContent
  today: IsoDate
  onSave: (content: DojoContent) => void
  feedback: ReactNode
  onEdit: () => void
}

const DEFAULT_DURATION_DAYS = 7

/** Notice form: current status, text and expiry date, publish and remove buttons. */
export function AnnouncementEditor({ content, today, onSave, feedback, onEdit }: AnnouncementEditorProps) {
  const fieldId = useId()
  const { announcement } = content
  const isVisible = isAnnouncementVisible(announcement, today)
  const [text, setText] = useState(isVisible && announcement ? announcement.text : '')
  const [expiresOn, setExpiresOn] = useState<string>(
    isVisible && announcement ? announcement.expiresOn : addDays(today, DEFAULT_DURATION_DAYS),
  )
  const [problems, setProblems] = useState<string[]>([])

  let statusText = 'Nessun avviso pubblicato'
  if (announcement) {
    statusText = isVisible
      ? `Online fino al ${formatDayMonthIt(announcement.expiresOn, 'long')}`
      : 'Scaduto: sul sito non si vede'
  }

  const publish = () => {
    const draft = { text, expiresOn }
    const foundProblems = announcementProblems(draft, today)
    setProblems(foundProblems)
    if (foundProblems.length === 0) onSave({ ...content, announcement: publishAnnouncement(draft, today) })
  }

  const remove = () => {
    setProblems([])
    onSave({ ...content, announcement: null })
  }

  return (
    <section className="karate-panel" aria-labelledby="karate-area-announcement-title">
      <h2 id="karate-area-announcement-title" className="karate-panel__title">
        Avviso
      </h2>
      <p className="karate-panel__status">{statusText}</p>
      <div className="karate-field">
        <label className="karate-field__label" htmlFor={`${fieldId}-text`}>
          Testo dell&apos;avviso
        </label>
        <textarea
          id={`${fieldId}-text`}
          className="karate-input"
          rows={3}
          maxLength={ANNOUNCEMENT_MAX_LENGTH}
          value={text}
          onChange={(event) => {
            onEdit()
            setText(event.target.value)
          }}
        />
        <span className="karate-field__counter">
          {text.length}/{ANNOUNCEMENT_MAX_LENGTH}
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
          value={expiresOn}
          onChange={(event) => {
            onEdit()
            setExpiresOn(event.target.value)
          }}
        />
      </div>
      {problems.length > 0 && (
        <ul className="karate-problems" role="alert">
          {problems.map((problem) => (
            <li key={problem}>{problem}</li>
          ))}
        </ul>
      )}
      <div className="karate-panel__actions">
        <button type="button" className="karate-btn" onClick={publish}>
          Pubblica
        </button>
        <button type="button" className="karate-btn karate-btn--secondary" disabled={!announcement} onClick={remove}>
          Togli avviso
        </button>
      </div>
      {feedback}
    </section>
  )
}
