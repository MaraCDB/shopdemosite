import { TEACHERS } from '../teachers'
import { KaratePhoto } from './KaratePhoto'

/** Teachers section: group photo across the container and one card per teacher. */
export function TeachersSection() {
  return (
    <section id="maestri" className="karate-section karate-section--band" aria-labelledby="karate-teachers-title">
      <div className="karate-container">
        <h2 id="karate-teachers-title" className="karate-section__title">
          I maestri
        </h2>
        <KaratePhoto
          name="maestri2"
          alt="I maestri del dojo in kimono, in posa sul tatami"
          sizes="(min-width: 1184px) 1120px, 100vw"
          className="karate-teachers__group"
        />
        <div className="karate-teachers">
          {TEACHERS.map((teacher) => (
            <article key={teacher.name} className="karate-teacher">
              <KaratePhoto
                name={teacher.photo}
                alt={`${teacher.name}, ${teacher.rank}`}
                sizes="(min-width: 1184px) 360px, (min-width: 768px) 33vw, 100vw"
                className="karate-teacher__photo"
              />
              <div className="karate-teacher__body">
                <h3 className="karate-teacher__name">{teacher.name}</h3>
                <p className="karate-teacher__role">
                  {teacher.rank} · {teacher.role}
                </p>
                <p className="karate-teacher__credentials">{teacher.credentials}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
