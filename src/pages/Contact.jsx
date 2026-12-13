import { useState } from 'react'
import { brand } from '../data.js'
import { Link } from '../lib/router.jsx'
import { IconMail, IconWhatsApp, PageHead } from '../components/common.jsx'

const initial = {
  name: '',
  email: '',
  country: '',
  topic: 'Sample request',
  message: '',
  consent: false,
}

const topics = ['Sample request', 'Wholesale (demo)', 'Custom / private label', 'Press or collaboration', 'Something else']

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const submit = (event) => {
    event.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Please tell us your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (form.message.trim().length < 12) next.message = 'A little more detail helps — 12 characters minimum.'
    if (!form.consent) next.consent = 'Please confirm you understand this is a demo form.'
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  return (
    <>
      <PageHead
        trail={[{ label: 'Contact' }]}
        eyebrow="Contact · demo"
        title="Say hello to the studio."
        text="This form is wired for interaction review. It validates fields in the browser and shows a confirmation panel — no message is sent, stored or read by anyone."
      />

      <section className="section" style={{ paddingTop: 44 }}>
        <div className="shell formwrap">
          <div>
            <h2 className="h3">Studio details</h2>
            <p className="lede" style={{ marginTop: 12, fontSize: '0.95rem' }}>
              All details below are placeholders. The WhatsApp link opens a dummy number so the floating widget and
              mobile bar can be tested on a real device.
            </p>
            <ul className="info-list">
              <li>
                <b>Email</b>
                {brand.email}
              </li>
              <li>
                <b>Phone</b>
                {brand.phone}
              </li>
              <li>
                <b>Studio address</b>
                {brand.address}
              </li>
              <li>
                <b>Hours</b>
                {brand.hours}
              </li>
              <li>
                <b>WhatsApp</b>
                <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>
                  Open placeholder chat
                </a>
              </li>
            </ul>

            <div className="notice" style={{ marginTop: 26 }}>
              <strong style={{ fontWeight: 500 }}>No data leaves the browser.</strong> Submitting the form only flips a
              local state value. There is no backend, no analytics and no third-party form service in this build.
            </div>
          </div>

          <div>
            {sent ? (
              <div className="success" role="status">
                <div className="success__mark">✓</div>
                <h3>Thank you, {form.name.split(' ')[0] || 'friend'}.</h3>
                <p>
                  This is the demo confirmation for a <strong>{form.topic.toLowerCase()}</strong> enquiry. In a live site
                  the message would be delivered to {brand.email}. Nothing was transmitted from this page.
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 10 }}>
                  <button type="button" className="btn" onClick={() => { setSent(false); setForm(initial) }}>
                    Send another
                  </button>
                  <Link to="/collections" className="btn btn--solid">
                    Keep browsing
                  </Link>
                </div>
              </div>
            ) : (
              <form className="form" onSubmit={submit} noValidate>
                <div className="form__row">
                  <div className={`field ${errors.name ? 'has-error' : ''}`}>
                    <label htmlFor="c-name">Name *</label>
                    <input id="c-name" value={form.name} onChange={update('name')} placeholder="Demo name" autoComplete="name" />
                    {errors.name ? <span className="err">{errors.name}</span> : null}
                  </div>
                  <div className={`field ${errors.email ? 'has-error' : ''}`}>
                    <label htmlFor="c-email">Email *</label>
                    <input id="c-email" type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" autoComplete="email" />
                    {errors.email ? <span className="err">{errors.email}</span> : null}
                  </div>
                </div>

                <div className="form__row">
                  <div className="field">
                    <label htmlFor="c-country">Country</label>
                    <input id="c-country" value={form.country} onChange={update('country')} placeholder="Optional" autoComplete="country-name" />
                  </div>
                  <div className="field">
                    <label htmlFor="c-topic">Topic</label>
                    <select id="c-topic" value={form.topic} onChange={update('topic')}>
                      {topics.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={`field ${errors.message ? 'has-error' : ''}`}>
                  <label htmlFor="c-message">Message *</label>
                  <textarea
                    id="c-message"
                    value={form.message}
                    onChange={update('message')}
                    placeholder="Tell us what you are reviewing — fabric, colour reference, timeline…"
                  />
                  {errors.message ? <span className="err">{errors.message}</span> : null}
                </div>

                <div className={`field ${errors.consent ? 'has-error' : ''}`} style={{ gap: 4 }}>
                  <label className="checkline" htmlFor="c-consent">
                    <input id="c-consent" type="checkbox" checked={form.consent} onChange={update('consent')} />
                    <span>
                      I understand this is a demonstration form and that no message is sent or stored.
                    </span>
                  </label>
                  {errors.consent ? <span className="err">{errors.consent}</span> : null}
                </div>

                <div className="form__foot">
                  <button type="submit" className="btn btn--solid">
                    <IconMail width="15" height="15" /> Submit demo enquiry
                  </button>
                  <span className="form__hint">Fields marked * are validated in the browser.</span>
                </div>
              </form>
            )}

            <div style={{ marginTop: 28, paddingTop: 22, borderTop: '1px solid var(--line)', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer" className="btn">
                <IconWhatsApp width="15" height="15" /> WhatsApp
              </a>
              <Link to="/custom" className="btn">
                Custom brief instead
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
