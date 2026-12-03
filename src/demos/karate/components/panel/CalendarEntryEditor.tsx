import { useId } from 'react'
import { X } from 'lucide-react'
import { CALENDAR_TITLE_MAX_LENGTH } from '../../content'
import type { CalendarEntryKind } from '../../content'
import type { CalendarEntryDraft } from '../../calendar'

interface CalendarEntryEditorProps {
  draft: CalendarEntryDraft
  number: number
  problems: string[]
  onChange: (draft: CalendarEntryDraft) => void
  onDelete: () => void
}

const KIND_OPTIONS: readonly { kind: CalendarEntryKind; label: string }[] = [
  { kind: 'closure', label: 'Chiuso' },
  { kind: 'event', label: 'Evento' },
]

/** Form for one calendar entry: kind, title, start and end dates, time and delete button. */
export function CalendarEntryEditor({ draft, number, problems, onChange, onDelete }: CalendarEntryEditorProps) {
  const fieldId = useId()

  return (
    <fieldset className="karate-course-editor">
      <legend className="karate-course-editor__legend">Voce {number}</legend>
      <fieldset className="karate-choice">
        <legend className="karate-field__label">Tipo</legend>
        <div className="karate-choice__options">
          {KIND_OPTIONS.map(({ kind, label }) => (
            <label key={kind} className="karate-choice__option">
              <input
                type="radio"
                name={`kind-${draft.id}`}
                value={kind}
                checked={draft.kind === kind}
                onChange={() => onChange({ ...draft, kind })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="karate-field">
        <label className="karate-field__label" htmlFor={`${fieldId}-title`}>
          Titolo
        </label>
        <input
          id={`${fieldId}-title`}
          type="text"
          className="karate-input"
          maxLength={CALENDAR_TITLE_MAX_LENGTH}
          value={draft.title}
          onChange={(event) => onChange({ ...draft, title: event.target.value })}
        />
        <span className="karate-field__counter">
          {draft.title.length}/{CALENDAR_TITLE_MAX_LENGTH}
        </span>
      </div>
      <div className="karate-calendar-dates">
        <div className="karate-field">
          <label className="karate-field__label" htmlFor={`${fieldId}-start`}>
            Dal
          </label>
          <input
            id={`${fieldId}-start`}
            type="date"
            className="karate-input"
            value={draft.start}
            onChange={(event) => onChange({ ...draft, start: event.target.value })}
          />
        </div>
        <div className="karate-field">
          <label className="karate-field__label" htmlFor={`${fieldId}-end`}>
            Al
          </label>
          <input
            id={`${fieldId}-end`}
            type="date"
            className="karate-input"
            value={draft.end}
            onChange={(event) => onChange({ ...draft, end: event.target.value })}
          />
          {draft.end !== '' && (
            <button
              type="button"
              className="karate-btn karate-btn--secondary"
              onClick={() => onChange({ ...draft, end: '' })}
              aria-label={`Togli data di fine della voce ${number}`}
            >
              Togli data di fine
            </button>
          )}
        </div>
        <div className="karate-field">
          <label className="karate-field__label" htmlFor={`${fieldId}-time`}>
            Orario
          </label>
          <input
            id={`${fieldId}-time`}
            type="time"
            className="karate-input"
            value={draft.time}
            onChange={(event) => onChange({ ...draft, time: event.target.value })}
          />
        </div>
      </div>
      {problems.length > 0 && (
        <ul className="karate-problems" role="alert">
          {problems.map((problem) => (
            <li key={problem}>{problem}</li>
          ))}
        </ul>
      )}
      <div className="karate-course-editor__actions">
        <button
          type="button"
          className="karate-btn karate-btn--secondary"
          onClick={onDelete}
          aria-label={`Elimina voce ${number}`}
        >
          <X size={18} aria-hidden="true" />
          Elimina voce
        </button>
      </div>
    </fieldset>
  )
}
