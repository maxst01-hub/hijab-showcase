import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { brand, collections } from '../data.js'
import { Link, navigate } from '../lib/router.jsx'
import { IconArrow, IconChat, IconClose, IconMail, IconWhatsApp } from './common.jsx'

/* ---------------- quote modal context ---------------- */

const QuoteContext = createContext({ openQuote: () => {} })
export const useQuote = () => useContext(QuoteContext)

const navItems = [
  { to: '/collections', label: 'Collections' },
  { to: '/journal', label: 'Journal' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

/* ---------------- header ---------------- */

export function Header({ pathname, onOpenMenu }) {
  const isActive = (to) => pathname === to || pathname.startsWith(`${to}/`)

  return (
    <>
      <div className="announce">{brand.demoNotice}</div>
      <header className="header">
        <div className="shell header__inner">
          <Link to="/" className="brand" aria-label={`${brand.name} ${brand.suffix} — home`}>
            {brand.name} <span>{brand.suffix}</span>
          </Link>

          <nav className="nav" aria-label="Primary">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} className={`nav__link ${isActive(item.to) ? 'is-active' : ''}`}>
                {item.label}
              </Link>
            ))}
            <Link to="/custom" className="nav__link">
              Custom
            </Link>
          </nav>

          <div className="header__actions">
            <a
              className="iconbtn"
              href={brand.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp (placeholder link)"
              title="WhatsApp — placeholder link"
            >
              <IconWhatsApp width="18" height="18" />
            </a>
            <Link to="/contact" className="btn" style={{ padding: '12px 20px' }}>
              Enquire
            </Link>
            <button type="button" className="burger" aria-label="Open menu" onClick={onOpenMenu} aria-expanded="false">
              <i />
              <i />
              <i />
            </button>
          </div>
        </div>
      </header>
    </>
  )
}

/* ---------------- mobile drawer ---------------- */

export function Drawer({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.classList.add('is-locked')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
    }
  }, [open, onClose])

  return (
    <div className={`drawer ${open ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden={!open}>
      <div className="drawer__head">
        <span className="brand">
          {brand.name} <span>{brand.suffix}</span>
        </span>
        <button type="button" className="iconbtn" onClick={onClose} aria-label="Close menu">
          <IconClose width="18" height="18" />
        </button>
      </div>

      <div className="drawer__links">
        <Link to="/" onClick={onClose}>
          Home <em>Start</em>
        </Link>
        <Link to="/collections" onClick={onClose}>
          Collections <em>3</em>
        </Link>
        {collections.map((c) => (
          <Link key={c.slug} to={`/collections/${c.slug}`} onClick={onClose} style={{ fontSize: '1.3rem', paddingLeft: 12 }}>
            {c.name} <em>{c.kicker}</em>
          </Link>
        ))}
        <Link to="/journal" onClick={onClose}>
          Journal <em>2 notes</em>
        </Link>
        <Link to="/faq" onClick={onClose}>
          FAQ <em>Help</em>
        </Link>
        <Link to="/custom" onClick={onClose}>
          Custom order <em>Form</em>
        </Link>
        <Link to="/contact" onClick={onClose}>
          Contact <em>Demo</em>
        </Link>
      </div>

      <div className="drawer__foot">
        <a className="btn btn--block" href={brand.whatsapp} target="_blank" rel="noopener noreferrer">
          <IconWhatsApp width="15" height="15" /> WhatsApp (placeholder)
        </a>
        <p className="small muted" style={{ margin: 0 }}>
          {brand.email} · {brand.phone}
          <br />
          Demo catalogue — no enquiries are processed.
        </p>
      </div>
    </div>
  )
}

/* ---------------- floating contact widget ---------------- */

export function FloatingContact() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="float" ref={ref}>
      {open ? (
        <div className="float__panel" role="dialog" aria-label="Contact options">
          <h4>Need a hand?</h4>
          <p>Demo contact panel. Links open a placeholder number or your mail client.</p>
          <div className="float__links">
            <a className="float__link" href={brand.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp <em>placeholder</em>
            </a>
            <a className="float__link" href={`mailto:${brand.email}`}>
              Email the studio <em>{brand.email}</em>
            </a>
            <Link className="float__link" to="/custom" onClick={() => setOpen(false)}>
              Start a custom brief <IconArrow width="14" height="14" />
            </Link>
            <button
              type="button"
              className="float__link"
              style={{ textAlign: 'left' }}
              onClick={() => {
                setOpen(false)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              Back to top <em>↑</em>
            </button>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        className="float__bubble"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close contact options' : 'Open contact options'}
      >
        {open ? <IconClose width="20" height="20" /> : <IconChat width="24" height="24" />}
      </button>
    </div>
  )
}

export function MobileBar() {
  return (
    <div className="mobilebar">
      <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer">
        <IconWhatsApp width="15" height="15" /> WhatsApp
      </a>
      <a href="#/contact" className="primary">
        <IconMail width="15" height="15" /> Enquire
      </a>
    </div>
  )
}

/* ---------------- footer ---------------- */

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__top">
          <div>
            <span className="brand">
              {brand.name} <span>{brand.suffix}</span>
            </span>
            <p>
              A demonstration hijab catalogue built as a design reference. Placeholder brand, placeholder products,
              generated artwork — nothing here is for sale.
            </p>
          </div>

          <div>
            <h5>Shop</h5>
            <ul>
              {collections.map((c) => (
                <li key={c.slug}>
                  <Link to={`/collections/${c.slug}`}>{c.name}</Link>
                </li>
              ))}
              <li>
                <Link to="/collections">All collections</Link>
              </li>
            </ul>
          </div>

          <div>
            <h5>Studio</h5>
            <ul>
              <li>
                <Link to="/journal">Journal</Link>
              </li>
              <li>
                <Link to="/custom">Custom orders</Link>
              </li>
              <li>
                <Link to="/faq">FAQ</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h5>Demo contact</h5>
            <ul>
              <li>{brand.email}</li>
              <li>{brand.phone}</li>
              <li>{brand.address}</li>
              <li>
                <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp (placeholder)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} SABĀH Studio — demo only. No real brand, products or claims.</span>
          <span>
            Layout reference inspired by common modest-wear catalogue patterns. Artwork generated locally.
          </span>
        </div>
      </div>
    </footer>
  )
}

/* ---------------- quote / sample modal ---------------- */

const emptyQuote = { colour: '', qty: 12, name: '', email: '', country: '', notes: '' }

export function QuoteModal({ product, onClose }) {
  const [form, setForm] = useState(emptyQuote)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  useEffect(() => {
    setForm({ ...emptyQuote, colour: product?.colour || '', qty: 12 })
    setErrors({})
    setSent(false)
  }, [product])

  useEffect(() => {
    if (!product) return undefined
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.classList.add('is-locked')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
    }
  }, [product, onClose])

  if (!product) return null

  const update = (key) => (e) => {
    const value = e.target.value
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const submit = (event) => {
    event.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Please add a name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = 'A valid email is required.'
    if (!Number(form.qty) || Number(form.qty) < 1) next.qty = 'Enter a quantity of at least 1.'
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="quote-title">
      <button type="button" className="modal__scrim" aria-label="Close dialog" onClick={onClose} />
      <div className="modal__panel">
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
          ×
        </button>

        {sent ? (
          <div className="success" style={{ border: 0, padding: 0, background: 'transparent' }}>
            <div className="success__mark">✓</div>
            <h3 id="quote-title">Sample request prepared</h3>
            <p>
              This is the demo confirmation step. In a live store the request for{' '}
              <strong>
                {form.qty} × {product.name}
              </strong>{' '}
              ({form.colour}) would be sent to the studio. Nothing has been transmitted or stored.
            </p>
            <button type="button" className="btn btn--solid" onClick={onClose} style={{ marginTop: 8 }}>
              Close
            </button>
          </div>
        ) : (
          <>
            <h3 id="quote-title">Request a sample</h3>
            <p className="muted">
              {product.name} · demo request form. Nothing is transmitted; submitting shows a confirmation panel only.
            </p>
            <form className="form" onSubmit={submit} noValidate>
              <div className="form__row">
                <div className={`field ${errors.colour ? 'has-error' : ''}`}>
                  <label htmlFor="q-colour">Colour</label>
                  <select id="q-colour" value={form.colour} onChange={update('colour')}>
                    {[product.colour, 'Studio match', 'Undecided'].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className={`field ${errors.qty ? 'has-error' : ''}`}>
                  <label htmlFor="q-qty">Sample quantity</label>
                  <input id="q-qty" type="number" min="1" max="999" value={form.qty} onChange={update('qty')} />
                  {errors.qty ? <span className="err">{errors.qty}</span> : null}
                </div>
              </div>
              <div className={`field ${errors.name ? 'has-error' : ''}`}>
                <label htmlFor="q-name">Name</label>
                <input id="q-name" value={form.name} onChange={update('name')} placeholder="Demo name" />
                {errors.name ? <span className="err">{errors.name}</span> : null}
              </div>
              <div className={`field ${errors.email ? 'has-error' : ''}`}>
                <label htmlFor="q-email">Email</label>
                <input id="q-email" type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" />
                {errors.email ? <span className="err">{errors.email}</span> : null}
              </div>
              <div className="field">
                <label htmlFor="q-country">Country</label>
                <input id="q-country" value={form.country} onChange={update('country')} placeholder="Optional" />
              </div>
              <div className="field">
                <label htmlFor="q-notes">Notes</label>
                <textarea id="q-notes" value={form.notes} onChange={update('notes')} placeholder="Timeline, packaging, colour references…" style={{ minHeight: 90 }} />
              </div>
              <button type="submit" className="btn btn--solid btn--block">
                Send demo request
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export { QuoteContext }
