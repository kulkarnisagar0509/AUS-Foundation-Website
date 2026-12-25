import { CircleAlert, CircleCheck, LoaderCircle } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'

import { CONTACT_ENDPOINT } from '../../lib/env.js'
import { useToast } from '../../lib/toast.js'
import './contact-form.css'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MIN_FILL_MS = 3000 // Faster submissions are treated as automated.
const ROLES = ['Family member', 'Community organization', 'Volunteer', 'Potential partner', 'Educator', 'Other']

const EMPTY = { name: '', email: '', role: '', message: '', website: '' }

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!values.email.trim()) errors.email = 'Please enter your email address.'
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Please enter a valid email address, like name@example.com.'
  if (!values.message.trim()) errors.message = 'Please enter a message.'
  else if (values.message.trim().length < 10) errors.message = 'Please write at least 10 characters so we can help.'
  return errors
}

export default function ContactForm() {
  const id = useId()
  const formRef = useRef(null)
  const startedAt = useRef(0)
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const notify = useToast()
  const [status, setStatus] = useState({ state: 'idle', message: '' })
  const submitting = status.state === 'submitting'

  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  const field = (name) => ({
    id: `${id}-${name}`,
    name,
    value: values[name],
    onChange: (event) => {
      const value = event.target.value
      setValues((prev) => ({ ...prev, [name]: value }))
      if (errors[name]) setErrors((prev) => ({ ...prev, [name]: validate({ ...values, [name]: value })[name] }))
    },
    onBlur: () => {
      if (values[name] !== '' || errors[name]) setErrors((prev) => ({ ...prev, [name]: validate(values)[name] }))
      if (values[name] !== '') setTouched((prev) => ({ ...prev, [name]: true }))
    },
    // Confirms a completed field once the visitor has moved on from it.
    'data-valid': touched[name] && !errors[name] && !validate(values)[name] && values[name].trim() ? '' : undefined,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined,
  })

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting) return

    const nextErrors = validate(values)
    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      setStatus({ state: 'error', message: 'Please correct the highlighted fields and try again.' })
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    // Spam protection: hidden honeypot field and a minimum fill time.
    if (values.website || Date.now() - startedAt.current < MIN_FILL_MS) {
      setStatus({ state: 'error', message: 'We could not send your message. Please wait a moment and try again.' })
      return
    }

    if (!CONTACT_ENDPOINT) {
      setStatus({
        state: 'error',
        message:
          'Your message has not been sent. Our online contact service is not connected yet. Your message is still in the form, so you can copy it and try again later.',
      })
      return
    }

    setStatus({ state: 'submitting', message: 'Sending your message.' })
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          role: values.role,
          message: values.message.trim(),
        }),
      })
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
      setValues(EMPTY)
      setErrors({})
      setTouched({})
      startedAt.current = Date.now()
      setStatus({ state: 'success', message: 'Thank you. Your message has been sent and we will be in touch.' })
      notify('Your message has been sent. Thank you for reaching out.')
    } catch {
      setStatus({
        state: 'error',
        message: 'Something went wrong and your message was not sent. Please check your connection and try again.',
      })
    }
  }

  const StatusIcon = status.state === 'success' ? CircleCheck : status.state === 'submitting' ? LoaderCircle : CircleAlert

  return (
    <form ref={formRef} className="contact-form" noValidate onSubmit={handleSubmit} aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`} className="contact-form__title">
        Send us a message
      </h3>
      <p className="contact-form__note">All fields are required unless marked optional.</p>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor={`${id}-name`}>Name</label>
          <input type="text" autoComplete="name" required {...field('name')} />
          {errors.name && (
            <p id={`${id}-name-error`} className="form-field__error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor={`${id}-email`}>Email</label>
          <input type="email" autoComplete="email" inputMode="email" required {...field('email')} />
          {errors.email && (
            <p id={`${id}-email-error`} className="form-field__error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="form-field form-field--full">
          <label htmlFor={`${id}-role`}>
            I am a <span className="form-field__optional">(optional)</span>
          </label>
          <select {...field('role')}>
            <option value="">Choose one</option>
            {ROLES.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field form-field--full">
          <label htmlFor={`${id}-message`}>Message</label>
          <textarea rows={5} required {...field('message')} />
          {errors.message && (
            <p id={`${id}-message-error`} className="form-field__error">
              {errors.message}
            </p>
          )}
        </div>

        {/* Honeypot: hidden from people and assistive technology, tempting to bots. */}
        <div className="form-honeypot" aria-hidden="true">
          <label htmlFor={`${id}-website`}>Website</label>
          <input type="text" tabIndex={-1} autoComplete="off" {...field('website')} />
        </div>
      </div>

      <button type="submit" className="btn btn--primary contact-form__submit" disabled={submitting}>
        {submitting ? 'Sending' : 'Send Message'}
      </button>

      <div className="contact-form__status-region" role="status" aria-live="polite">
        {status.state !== 'idle' && (
          <p className={`contact-form__status contact-form__status--${status.state}`}>
            <StatusIcon aria-hidden="true" size={20} className="contact-form__status-icon" />
            <span>{status.message}</span>
          </p>
        )}
      </div>
    </form>
  )
}
