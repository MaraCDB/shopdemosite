import { DemoPrivacyNote } from '@/components/portfolio/DemoPrivacyNote'

/** Footer of the Essential demo. */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__brand">
          Studio Aurora &mdash; Consulenza fiscale e contabile per privati, professionisti e
          piccole imprese
        </p>
        <p className="footer__copy">&copy; Studio Aurora &mdash; sito dimostrativo con dati fittizi. Le foto sono
          generate con l&apos;intelligenza artificiale.
        </p>
        <DemoPrivacyNote />
      </div>
    </footer>
  )
}
