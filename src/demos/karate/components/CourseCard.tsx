import { MessageCircle } from 'lucide-react'
import type { Course } from '../content'
import { courseLabel, formatLesson, sortLessons } from '../schedule'
import { courseTrialMessage, whatsappLink } from '../whatsapp'

interface CourseCardProps {
  course: Course
}

/** Course card with its weekly lessons and a WhatsApp trial button prefilled with the course name. */
export function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="karate-course">
      <h3 className="karate-course__title">{courseLabel(course)}</h3>
      <ul className="karate-course__lessons">
        {sortLessons(course.lessons).map((lesson) => (
          <li key={`${lesson.day}-${lesson.start}`} className="karate-course__lesson">
            {formatLesson(lesson)}
          </li>
        ))}
      </ul>
      <a
        href={whatsappLink(courseTrialMessage(course))}
        target="_blank"
        rel="noopener noreferrer"
        className="karate-btn karate-btn--secondary karate-course__cta"
      >
        <MessageCircle size={18} aria-hidden="true" />
        Prova questo corso
      </a>
    </article>
  )
}
