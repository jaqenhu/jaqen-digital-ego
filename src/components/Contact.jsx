import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { emailComposeUrl, profile } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import EmailAddress from './EmailAddress.jsx'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i
const fields = [
  {
    name: 'name', label: 'Name', type: 'text', autoComplete: 'name', maxLength: 80,
    requiredMessage: 'Please enter your name.',
  },
  {
    name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', maxLength: 160,
    requiredMessage: 'Please enter your email address.',
  },
  {
    name: 'message', label: 'Message', rows: 6, maxLength: 2000,
    requiredMessage: 'Please enter a message.',
  },
]

function validateField(field, input) {
  const value = input.value.trim()
  if (!value) return field.requiredMessage
  if (field.name === 'email' && (!EMAIL_PATTERN.test(value) || input.validity.typeMismatch)) {
    return 'Please enter a valid email address.'
  }
  return ''
}

export default function Contact() {
  const ref = useReveal()
  const sending = useRef(false)
  const [status, setStatus] = useState('idle')
  const [errors, setErrors] = useState({})

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (sending.current) return

    const form = event.currentTarget
    if (form.elements._honey.value) return

    const values = {}
    const nextErrors = {}
    for (const field of fields) {
      const input = form.elements[field.name]
      values[field.name] = input.value.trim()
      const error = validateField(field, input)
      if (error) nextErrors[field.name] = error
    }
    const firstInvalidField = Object.keys(nextErrors)[0]
    if (firstInvalidField) {
      flushSync(() => {
        setErrors(nextErrors)
        setStatus('idle')
      })
      form.elements[firstInvalidField].focus()
      return
    }

    sending.current = true
    setErrors({})
    setStatus('sending')

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${profile.email}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            ...values,
            _subject: 'New portfolio inquiry',
            _template: 'table',
          }),
        },
      )

      const result = await response.json()
      if (
        !response.ok ||
        result.success === false ||
        result.success === 'false'
      ) {
        throw new Error('Message delivery failed')
      }

      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      sending.current = false
    }
  }

  function handleFieldChange(field, input) {
    if (status === 'success') setStatus('idle')
    if (errors[field.name]) {
      const error = validateField(field, input)
      setErrors((current) => ({ ...current, [field.name]: error }))
    }
  }

  function handleEmailBlur(field, input) {
    if (!input.value.trim()) return
    const error = validateField(field, input)
    setErrors((current) => ({ ...current, email: error }))
  }

  return (
    <section id="contact" className="contact">
      <div className="container contact__inner reveal" ref={ref}>
        <div className="contact__main">
          <div className="contact__intro">
            <span className="contact__kicker">05 — GET IN TOUCH</span>
            <h2 className="contact__title">
              Got an idea?
              <br />
              <a
                href={emailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__title-link"
              >
                Let's talk<span className="contact__arrow">→</span>
              </a>
            </h2>
            <p className="contact__note">
              Technical exchange · project collaboration ·{' '}
              <span className="contact__note-phrase">open-source co-creation</span>
              {' '}— always happy to hear from you.
            </p>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <p className="contact-form__greeting">hello</p>
            <div className="contact-form__fields">
              {fields.map((field) => {
                const id = `contact-${field.name}`
                const error = errors[field.name]
                const Control = field.rows ? 'textarea' : 'input'
                return (
                  <div className="contact-form__field" key={field.name}>
                    <label htmlFor={id}>{field.label}</label>
                    <Control
                      id={id}
                      name={field.name}
                      type={field.type}
                      rows={field.rows}
                      autoComplete={field.autoComplete}
                      maxLength={field.maxLength}
                      aria-invalid={error ? true : undefined}
                      aria-describedby={error ? `${id}-error` : undefined}
                      onChange={(event) => handleFieldChange(field, event.currentTarget)}
                      onBlur={field.name === 'email' ? (event) => handleEmailBlur(field, event.currentTarget) : undefined}
                      readOnly={status === 'sending'}
                      required
                    />
                    {error && (
                      <p id={`${id}-error`} className="contact-form__field-error" role="alert">
                        {error}
                      </p>
                    )}
                  </div>
                )
              })}
              <input
                className="contact-form__honey"
                type="text"
                name="_honey"
                tabIndex="-1"
                autoComplete="off"
                aria-hidden="true"
              />
            </div>

            <div className="contact-form__footer">
              <button
                type="submit"
                className="contact-form__submit"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Submitting…' : 'Submit'}
              </button>
              <p
                className={`contact-form__status contact-form__status--${status}`}
                aria-live="polite"
              >
                {status === 'success' && 'Message sent successfully.'}
                {status === 'error' && (
                  <>
                    Unable to send. Please try again or{' '}
                    <a href={emailComposeUrl} target="_blank" rel="noopener noreferrer">email me directly</a>.
                  </>
                )}
              </p>
            </div>
          </form>
        </div>

        <div className="contact__channels">
          <a
            href={emailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact__channel"
            aria-label={`Gmail ${profile.email}`}
          >
            <span className="contact__channel-label contact__channel-label--strong">
              <img
                className="contact__channel-icon"
                src="/icons/gmail.svg"
                alt=""
                width="24"
                height="24"
              />
              GMAIL
            </span>
            <span className="contact__channel-value">
              <EmailAddress address={profile.email} />
            </span>
          </a>
          <a
            href={profile.github}
            className="contact__channel"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact__channel-label contact__channel-label--strong">
              <img className="contact__channel-icon" src="/icons/github.svg" alt="" width="24" height="24" />
              GITHUB
            </span>
            <span className="contact__channel-value">github.com/jaqenhu</span>
          </a>
          <a
            href={profile.linkedin}
            className="contact__channel"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact__channel-label contact__channel-label--strong">
              <img className="contact__channel-icon" src="/icons/linkedin.svg" alt="" width="24" height="24" />
              LINKEDIN
            </span>
            <span className="contact__channel-value">linkedin.com/in/jaqen-hu</span>
          </a>
          <a
            href={`tel:${profile.phone.replaceAll('-', '')}`}
            className="contact__channel contact__channel--phone"
          >
            <span className="contact__channel-label contact__channel-label--saul">
              Better call Jaqen
            </span>
            <span className="contact__channel-value">{profile.phone}</span>
          </a>
        </div>
      </div>

      <footer className="footer">
        <div className="container footer__inner">
          <span>© 2026 {profile.name}</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </section>
  )
}
