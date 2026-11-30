import { useState } from 'react'
import type { ReactNode } from 'react'
import { Plus } from 'lucide-react'
import { COURSES_MAX } from '../../content'
import type { Course, DojoContent } from '../../content'
import { scheduleProblems } from '../../schedule'
import { confirmSchedule } from '../../season'
import type { IsoDate } from '../../../lido/booking/season'
import { CourseEditor, createDefaultLesson } from './CourseEditor'

interface ScheduleEditorProps {
  content: DojoContent
  today: IsoDate
  onSave: (content: DojoContent) => void
  feedback: ReactNode
}

function createCourseId(courses: Course[]): string {
  const base = `course-${Date.now().toString(36)}-${courses.length}`
  const takenIds = new Set(courses.map((course) => course.id))
  let id = base
  for (let suffix = 1; takenIds.has(id); suffix += 1) id = `${base}-${suffix}`
  return id
}

/** Schedule form: one editor per course, add and delete courses, validated save. */
export function ScheduleEditor({ content, today, onSave, feedback }: ScheduleEditorProps) {
  const [courses, setCourses] = useState<Course[]>(content.schedule.courses)
  const [problems, setProblems] = useState<string[]>([])

  const addCourse = () => {
    setCourses((current) => [
      ...current,
      { id: createCourseId(current), name: '', ageRange: '', lessons: [createDefaultLesson()] },
    ])
  }

  const saveSchedule = () => {
    const foundProblems = scheduleProblems(courses)
    setProblems(foundProblems)
    if (foundProblems.length === 0) onSave({ ...content, schedule: confirmSchedule(courses, today) })
  }

  return (
    <section className="karate-panel" aria-labelledby="karate-area-schedule-title">
      <h2 id="karate-area-schedule-title" className="karate-panel__title">
        Orari
      </h2>
      {courses.map((course) => (
        <CourseEditor
          key={course.id}
          course={course}
          onChange={(changed) =>
            setCourses((current) => current.map((item) => (item.id === course.id ? changed : item)))
          }
          onDelete={() => setCourses((current) => current.filter((item) => item.id !== course.id))}
        />
      ))}
      <button
        type="button"
        className="karate-btn karate-btn--secondary"
        disabled={courses.length >= COURSES_MAX}
        onClick={addCourse}
      >
        <Plus size={18} aria-hidden="true" />
        Aggiungi corso
      </button>
      {problems.length > 0 && (
        <ul className="karate-problems" role="alert">
          {problems.map((problem) => (
            <li key={problem}>{problem}</li>
          ))}
        </ul>
      )}
      <button type="button" className="karate-btn" onClick={saveSchedule}>
        Salva orari
      </button>
      {feedback}
    </section>
  )
}
