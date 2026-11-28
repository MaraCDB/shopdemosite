import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { CONTACT_CONFIRMATION, findInvalidContactFields } from '../booking/contactMessage'
import type { ContactField } from '../booking/contactMessage'

/** Contact form: validates name, email and message and shows a fake confirmation, without sending any data. */
export function ContactForm() {
  const errorId = useId()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [invalidFields, setInvalidFields] = useState<ContactField[]>([])
  const [confirmation, setConfirmation] = useState<string>()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const invalid = findInvalidContactFields({ name, email, message })
    setInvalidFields(invalid)
    setConfirmation(invalid.length === 0 ? CONTACT_CONFIRMATION : undefined)
  }

  function describedBy(field: ContactField) {
    return invalidFields.includes(field) ? errorId : undefined
  }

  return (
    <form className="lido-contact-form" onSubmit={handleSubmit} noValidate>
      <div className="lido-contact-form__grid">
        <label className="lido-bookbar__field">
          <span>Nome</span>
          <input
            type="text"
            value={name}
            autoComplete="name"
            aria-invalid={invalidFields.includes('name')}
            aria-describedby={describedBy('name')}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <label className="lido-bookbar__field">
          <span>Email</span>
          <input
            type="email"
            value={email}
            autoComplete="email"
            aria-invalid={invalidFields.includes('email')}
            aria-describedby={describedBy('email')}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <label className="lido-bookbar__field lido-contact-form__wide">
          <span>Messaggio</span>
          <textarea
            rows={5}
            value={message}
            aria-invalid={invalidFields.includes('message')}
            aria-describedby={describedBy('message')}
            onChange={(event) => setMessage(event.target.value)}
          />
        </label>
      </div>
      <button type="submit" className="lido-btn">
        Invia il messaggio
      </button>
      {invalidFields.length > 0 && (
        <p id={errorId} role="alert" className="lido-contact-form__error">
          Controlla nome, email e messaggio.
        </p>
      )}
      {confirmation && (
        <p role="status" className="lido-contact-form__confirmation">
          {confirmation}
        </p>
      )}
    </form>
  )
}
