/** Privacy link and no-banner line for the footer of every demo; each demo sets its own colours in its CSS file. */
export function DemoPrivacyNote() {
  return (
    <div className="demo-privacy">
      <a href="/privacy">Privacy</a>{' '}
      <span>Nessun banner: questo sito non usa cookie di profilazione.</span>
    </div>
  )
}
