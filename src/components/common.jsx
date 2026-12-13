import { useEffect, useRef, useState } from 'react'
import { Link } from '../lib/router.jsx'

/* ---------------- icons ---------------- */

export const IconWhatsApp = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.45 1.32 4.95L2 22l5.24-1.37a9.9 9.9 0 0 0 4.8 1.23c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2Zm0 18.13c-1.52 0-3-.41-4.29-1.18l-.31-.18-3.11.81.83-3.03-.2-.32a8.14 8.14 0 0 1-1.25-4.27c0-4.5 3.66-8.16 8.16-8.16s8.16 3.66 8.16 8.16-3.66 8.17-8.16 8.17Zm4.48-6.11c-.24-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.77.96-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.21-.72-.65-1.21-1.45-1.35-1.69-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.24-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.42-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.25-.85.83-.85 2.02s.87 2.34 1 2.5c.12.16 1.71 2.61 4.15 3.66.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.46-.07 1.45-.59 1.65-1.17.2-.57.2-1.06.14-1.17-.06-.1-.22-.16-.46-.28Z" />
  </svg>
)

export const IconMail = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" {...props}>
    <rect x="2.5" y="4.5" width="19" height="15" rx="1.5" />
    <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
  </svg>
)

export const IconArrow = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" {...props}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
)

export const IconClose = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

export const IconChat = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true" {...props}>
    <path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.3 8.9 8.9 0 0 1-3.8-.9L4 20.5l1.4-4a8.2 8.2 0 0 1-1-4A8.4 8.4 0 0 1 13 4.2a8.4 8.4 0 0 1 8 7.3Z" />
    <path d="M8.6 11.6h.01M12 11.6h.01M15.4 11.6h.01" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

/* ---------------- reveal on scroll ---------------- */

/**
 * Progressive-enhancement reveal.
 * Content is visible by default; an element is only hidden when it starts
 * below the fold AND an IntersectionObserver is available. That keeps the page
 * readable if the observer never fires, JS is throttled, or a screenshot is
 * taken before animations run.
 */
export function Reveal({ children, delay = 0, as: Tag = 'div', className = '', style, ...rest }) {
  const ref = useRef(null)
  const [pending, setPending] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof window === 'undefined') return undefined
    if (!('IntersectionObserver' in window)) return undefined

    const fold = window.innerHeight * 0.92
    if (el.getBoundingClientRect().top <= fold) return undefined

    setPending(true)
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPending(false)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.02 },
    )
    io.observe(el)

    // safety net: never leave content hidden if observation stalls
    const fallback = window.setTimeout(() => setPending(false), 5000)

    return () => {
      window.clearTimeout(fallback)
      io.disconnect()
    }
  }, [])

  return (
    <Tag
      ref={ref}
      {...rest}
      className={`reveal ${pending ? 'is-pending' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  )
}

/* ---------------- section head ---------------- */

export function SectionHead({ eyebrow, title, text, action, id }) {
  return (
    <div className="section__head" id={id}>
      <div>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 className="h2">{title}</h2>
        {text ? <p className="lede" style={{ marginTop: 14 }}>{text}</p> : null}
      </div>
      {action}
    </div>
  )
}

/* ---------------- breadcrumb ---------------- */

export function Breadcrumb({ trail }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {trail.map((item, i) => (
        <span key={`${item.label}-${i}`} style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
          <span aria-hidden="true">/</span>
          {item.to ? <Link to={item.to}>{item.label}</Link> : <em style={{ fontStyle: 'normal', opacity: 0.75 }}>{item.label}</em>}
        </span>
      ))}
    </nav>
  )
}

/* ---------------- product card ---------------- */

export function ProductCard({ product, swatchColors = [], delay = 0 }) {
  const to = `/product/${product.slug}`
  return (
    <Reveal delay={delay} className="pcard" as="article">
      <Link to={to} className="pcard__media" aria-label={product.name}>
        {product.badge ? <span className="pcard__badge">{product.badge}</span> : null}
        <img className="pcard__main" src={product.art[0]} alt={`${product.name} — front view, generated placeholder artwork`} loading="lazy" />
        <img className="pcard__alt" src={product.art[1]} alt="" aria-hidden="true" loading="lazy" />
        <span className="pcard__open">View details</span>
      </Link>
      <div className="pcard__body">
        <span className="pcard__kicker">{product.colour}</span>
        <Link to={to} className="pcard__name">
          {product.name}
        </Link>
        <div className="pcard__row">
          <span className="price">€{product.price}.00 <span className="muted" style={{ fontSize: 11 }}>demo</span></span>
          <span className="swatches" aria-hidden="true">
            {swatchColors.slice(0, 3).map((c) => (
              <i key={c} className="swatch" style={{ background: c }} />
            ))}
          </span>
        </div>
      </div>
    </Reveal>
  )
}

/* ---------------- collection card ---------------- */

export function CollectionCard({ collection, count, delay = 0 }) {
  return (
    <Reveal delay={delay} as="article" className="catcard">
      <Link to={`/collections/${collection.slug}`} className="catcard__media">
        <span className="catcard__count">{count} products · demo</span>
        <img src={collection.art} alt={`${collection.name} collection — generated placeholder artwork`} loading="lazy" />
      </Link>
      <div className="catcard__body">
        <span className="pcard__kicker">{collection.kicker}</span>
        <h3>
          <Link to={`/collections/${collection.slug}`}>{collection.name}</Link>
        </h3>
        <p>{collection.summary}</p>
        <Link to={`/collections/${collection.slug}`} className="link-arrow">
          Explore collection <IconArrow width="13" height="13" />
        </Link>
      </div>
    </Reveal>
  )
}

/* ---------------- accordion ---------------- */

export function Accordion({ items, defaultOpen = null, name = 'faq', variant = 'faq' }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className={variant === 'plain' ? 'accordion' : 'faq'}>
      {items.map((item, index) => {
        const isOpen = open === index
        return (
          <div key={item.q} className={`faq__item ${isOpen ? 'is-open' : ''}`}>
            <h3 style={{ margin: 0 }}>
              <button
                type="button"
                className="faq__q"
                aria-expanded={isOpen}
                aria-controls={`${name}-panel-${index}`}
                id={`${name}-btn-${index}`}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span>{item.q}</span>
                <span className="faq__icon" aria-hidden="true" />
              </button>
            </h3>
            <div
              className="faq__a"
              id={`${name}-panel-${index}`}
              role="region"
              aria-labelledby={`${name}-btn-${index}`}
              aria-hidden={!isOpen}
            >
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ---------------- misc ---------------- */

export function DemoNotice({ children }) {
  return <p className="notice">{children}</p>
}

export function PageHead({ trail, eyebrow, title, text, aside }) {
  return (
    <header className="page-head">
      <div className="shell">
        <Breadcrumb trail={trail} />
        <div className="page-head__row">
          <div style={{ maxWidth: 700 }}>
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h1 className="h1">{title}</h1>
            {text ? <p className="lede" style={{ marginTop: 16 }}>{text}</p> : null}
          </div>
          {aside}
        </div>
      </div>
    </header>
  )
}
