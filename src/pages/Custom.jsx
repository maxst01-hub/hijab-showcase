import { useState } from 'react'
import { brand, collections } from '../data.js'
import { Link } from '../lib/router.jsx'
import { PageHead } from '../components/common.jsx'

const initial = {
  label: '',
  type: 'Hijab',
  fabric: collections[0].name,
  quantity: 50,
  colours: '',
  timeline: '8–10 weeks',
  notes: '',
  name: '',
  email: '',
  country: '',
  consent: false,
}

const types = ['Hijab', 'Under-cap', 'Gift set', 'Fabric only', 'Something else']
const timelines = ['6–8 weeks', '8–10 weeks', '10–14 weeks', 'Flexible']

export default function Custom() {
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
    if (!form.label.trim()) next.label = 'A working label name is required.'
    if (!Number(form.quantity) || Number(form.quantity) < 1) next.quantity = 'Enter a quantity of at least 1.'
    if (!form.colours.trim()) next.colours = 'Add at least one colour or reference.'
    if (!form.name.trim()) next.name = 'Please add a contact name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (!form.consent) next.consent = 'Please confirm this is a demo form.'
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  return (
    <>
      <PageHead
        trail={[{ label: 'Custom order' }]}
        eyebrow="Custom brief · demo"
        title="Tell us what you would make."
        text="A longer form than the sample request: working label, product type, fabric, quantity and colour references. Everything is simulated — the brief is summarised back to you and nothing is submitted."
        aside={
          <div className="filters">
            <span className="chip is-active">Placeholder MOQ 50 pcs</span>
            <span className="chip">Generated artwork</span>
          </div>
        }
      />

      <section className="section" style={{ paddingTop: 44 }}>
        <div className="shell formwrap">
          {/* summary column */}
          <div>
            <h2 className="h3">Your brief, as entered</h2>
            <p className="small muted" style={{ marginTop: 10 }}>
              This panel updates live so the summary reads back exactly what the form captured.
            </p>

            <div style={{ border: '1px solid var(--line)', background: 'var(--white)', padding: 22, marginTop: 20 }}>
              <dl style={{ margin: 0, display: 'grid', gap: 14 }}>
                {[
                  ['Working label', form.label || '—'],
                  ['Product type', form.type],
                  ['Base fabric', form.fabric],
                  ['Quantity', `${form.quantity || 0} pcs`],
                  ['Colours', form.colours || '—'],
                  ['Timeline', form.timeline],
                  ['Contact', form.name ? `${form.name}${form.country ? ` · ${form.country}` : ''}` : '—'],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'grid', gridTemplateColumns: '0.42fr 0.58fr', gap: 12 }}>
                    <dt className="eyebrow" style={{ margin: 0 }}>{k}</dt>
                    <dd style={{ margin: 0, fontSize: '0.9rem', wordBreak: 'break-word' }}>{v}</dd>
                  </div>
                ))}
              </dl>
              {form.notes ? (
                <p style={{ margin: '18px 0 0', paddingTop: 14, borderTop: '1px solid var(--line-soft)', fontSize: '0.85rem', color: 'var(--ink-soft)' }}>
                  {form.notes}
                </p>
              ) : null}
            </div>

            <div className="steps" style={{ gridTemplateColumns: '1fr', marginTop: 24 }}>
              {[
                ['01', 'No production', 'Nothing is manufactured, quoted or reserved by this page.'],
                ['02', 'No storage', 'Form state lives in memory only and resets on reload.'],
                ['03', 'Textiles only', 'The brief is limited to the three demo fabric families.'],
              ].map(([n, title, body]) => (
                <div className="step" key={n} style={{ padding: '18px 20px' }}>
                  <span style={{ fontSize: '1.2rem' }}>{n}</span>
                  <h4 style={{ fontSize: '1.05rem', margin: '8px 0 4px' }}>{title}</h4>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* form column */}
          <div>
            {sent ? (
              <div className="success" role="status">
                <div className="success__mark">✓</div>
                <h3>Brief prepared for {form.label}.</h3>
                <p>
                  Demo confirmation only. A live studio would now review {form.quantity} pcs of a {form.type.toLowerCase()}{' '}
                  in {form.fabric}, in {form.colours}. Nothing was transmitted from this page.
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 10 }}>
                  <button type="button" className="btn" onClick={() => { setSent(false); setForm(initial) }}>
                    Start a new brief
                  </button>
                  <a className="btn btn--solid" href={brand.whatsapp} target="_blank" rel="noopener noreferrer">
                    WhatsApp (placeholder)
                  </a>
                </div>
              </div>
            ) : (
              <form className="form" onSubmit={submit} noValidate>
                <div className={`field ${errors.label ? 'has-error' : ''}`}>
                  <label htmlFor="x-label">Working label name *</label>
                  <input id="x-label" value={form.label} onChange={update('label')} placeholder="e.g. Atelier Demo (placeholder)" />
                  {errors.label ? <span className="err">{errors.label}</span> : null}
                </div>

                <div className="form__row">
                  <div className="field">
                    <label htmlFor="x-type">Product type</label>
                    <select id="x-type" value={form.type} onChange={update('type')}>
                      {types.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="x-fabric">Base fabric</label>
                    <select id="x-fabric" value={form.fabric} onChange={update('fabric')}>
                      {collections.map((c) => (
                        <option key={c.slug} value={c.name}>{c.name}</option>
                      ))}
                      <option value="Undecided">Undecided — advise me</option>
                    </select>
                  </div>
                </div>

                <div className="form__row">
                  <div className={`field ${errors.quantity ? 'has-error' : ''}`}>
                    <label htmlFor="x-qty">Quantity (pcs) *</label>
                    <input id="x-qty" type="number" min="1" max="100000" value={form.quantity} onChange={update('quantity')} />
                    {errors.quantity ? <span className="err">{errors.quantity}</span> : null}
                  </div>
                  <div className="field">
                    <label htmlFor="x-timeline">Target timeline</label>
                    <select id="x-timeline" value={form.timeline} onChange={update('timeline')}>
                      {timelines.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={`field ${errors.colours ? 'has-error' : ''}`}>
                  <label htmlFor="x-colours">Colour references *</label>
                  <input id="x-colours" value={form.colours} onChange={update('colours')} placeholder="e.g. sand, olive, ink — or a Pantone reference" />
                  {errors.colours ? <span className="err">{errors.colours}</span> : null}
                </div>

                <div className="field">
                  <label htmlFor="x-notes">Notes</label>
                  <textarea id="x-notes" value={form.notes} onChange={update('notes')} placeholder="Labelling, packaging, print direction, references…" />
                </div>

                <hr className="rule" />

                <div className="form__row">
                  <div className={`field ${errors.name ? 'has-error' : ''}`}>
                    <label htmlFor="x-name">Contact name *</label>
                    <input id="x-name" value={form.name} onChange={update('name')} placeholder="Demo name" autoComplete="name" />
                    {errors.name ? <span className="err">{errors.name}</span> : null}
                  </div>
                  <div className={`field ${errors.email ? 'has-error' : ''}`}>
                    <label htmlFor="x-email">Email *</label>
                    <input id="x-email" type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" autoComplete="email" />
                    {errors.email ? <span className="err">{errors.email}</span> : null}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="x-country">Country</label>
                  <input id="x-country" value={form.country} onChange={update('country')} placeholder="Optional" autoComplete="country-name" />
                </div>

                <div className={`field ${errors.consent ? 'has-error' : ''}`} style={{ gap: 4 }}>
                  <label className="checkline" htmlFor="x-consent">
                    <input id="x-consent" type="checkbox" checked={form.consent} onChange={update('consent')} />
                    <span>I understand this is a demonstration brief and no enquiry is sent or stored.</span>
                  </label>
                  {errors.consent ? <span className="err">{errors.consent}</span> : null}
                </div>

                <div className="form__foot">
                  <button type="submit" className="btn btn--solid">
                    Review demo brief
                  </button>
                  <span className="form__hint">
                    Prefer email? <a href={`mailto:${brand.email}`} style={{ textDecoration: 'underline' }}>{brand.email}</a>
                  </span>
                </div>
              </form>
            )}

            <p className="small muted" style={{ marginTop: 22 }}>
              Looking for a single sample instead? <Link to="/collections" style={{ textDecoration: 'underline' }}>Open any product</Link> and use the sample request.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
