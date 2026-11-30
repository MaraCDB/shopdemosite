import { useId } from 'react'
import { Plus, X } from 'lucide-react'
import { AGE_RANGE_MAX_LENGTH, COURSE_NAME_MAX_LENGTH, LESSONS_PER_COURSE_MAX, WEEKDAYS } from '../../content'
import type { Course, Lesson, WeekdayId } from '../../content'
import { courseLabel } from '../../schedule'

interface CourseEditorProps {
  course: Course
  onChange: (course: Course) => void
  onDelete: () => void
}

/** Creates the lesson added by the "Aggiungi lezione" button: Monday 18:00–19:00. */
export function createDefaultLesson(): Lesson {
  return { day: 'mon', start: '18:00', end: '19:00' }
}

/** Editable course: name, age range and lessons, with controls to add and remove lessons or the whole course. */
export function CourseEditor({ course, onChange, onDelete }: CourseEditorProps) {
  const fieldId = useId()
  const label = courseLabel(course)

  const updateLesson = (lessonIndex: number, changes: Partial<Lesson>) => {
    onChange({
      ...course,
      lessons: course.lessons.map((lesson, index) => (index === lessonIndex ? { ...lesson, ...changes } : lesson)),
    })
  }

  const removeLesson = (lessonIndex: number) => {
    onChange({ ...course, lessons: course.lessons.filter((_, index) => index !== lessonIndex) })
  }

  const confirmDelete = () => {
    if (window.confirm(`Eliminare il corso ${label || 'senza nome'}?`)) onDelete()
  }

  return (
    <fieldset className="karate-course-editor">
      <legend className="karate-course-editor__legend">{label || 'Nuovo corso'}</legend>
      <div className="karate-field">
        <label className="karate-field__label" htmlFor={`${fieldId}-name`}>
          Nome
        </label>
        <input
          id={`${fieldId}-name`}
          type="text"
          className="karate-input"
          maxLength={COURSE_NAME_MAX_LENGTH}
          value={course.name}
          onChange={(event) => onChange({ ...course, name: event.target.value })}
        />
      </div>
      <div className="karate-field">
        <label className="karate-field__label" htmlFor={`${fieldId}-age`}>
          Fascia d&apos;età
        </label>
        <input
          id={`${fieldId}-age`}
          type="text"
          className="karate-input"
          maxLength={AGE_RANGE_MAX_LENGTH}
          value={course.ageRange}
          onChange={(event) => onChange({ ...course, ageRange: event.target.value })}
        />
      </div>
      {course.lessons.map((lesson, lessonIndex) => (
        <div key={lessonIndex} className="karate-lesson-row">
          <div className="karate-field karate-lesson-row__day">
            <label className="karate-field__label" htmlFor={`${fieldId}-day-${lessonIndex}`}>
              Giorno
            </label>
            <select
              id={`${fieldId}-day-${lessonIndex}`}
              className="karate-input"
              value={lesson.day}
              onChange={(event) => updateLesson(lessonIndex, { day: event.target.value as WeekdayId })}
            >
              {WEEKDAYS.map((weekday) => (
                <option key={weekday.id} value={weekday.id}>
                  {weekday.long}
                </option>
              ))}
            </select>
          </div>
          <div className="karate-field">
            <label className="karate-field__label" htmlFor={`${fieldId}-start-${lessonIndex}`}>
              Dalle
            </label>
            <input
              id={`${fieldId}-start-${lessonIndex}`}
              type="time"
              className="karate-input"
              value={lesson.start}
              onChange={(event) => updateLesson(lessonIndex, { start: event.target.value })}
            />
          </div>
          <div className="karate-field">
            <label className="karate-field__label" htmlFor={`${fieldId}-end-${lessonIndex}`}>
              Alle
            </label>
            <input
              id={`${fieldId}-end-${lessonIndex}`}
              type="time"
              className="karate-input"
              value={lesson.end}
              onChange={(event) => updateLesson(lessonIndex, { end: event.target.value })}
            />
          </div>
          <button
            type="button"
            className="karate-icon-btn"
            aria-label="Togli la lezione"
            onClick={() => removeLesson(lessonIndex)}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
      ))}
      <div className="karate-course-editor__actions">
        <button
          type="button"
          className="karate-btn karate-btn--secondary"
          disabled={course.lessons.length >= LESSONS_PER_COURSE_MAX}
          onClick={() => onChange({ ...course, lessons: [...course.lessons, createDefaultLesson()] })}
        >
          <Plus size={18} aria-hidden="true" />
          Aggiungi lezione
        </button>
        <button type="button" className="karate-btn karate-btn--secondary" onClick={confirmDelete}>
          Elimina corso
        </button>
      </div>
    </fieldset>
  )
}
