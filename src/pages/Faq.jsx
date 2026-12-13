import { brand, faqs } from '../data.js'
import { Link } from '../lib/router.jsx'
import { Accordion, IconArrow, IconWhatsApp, PageHead } from '../components/common.jsx'

export default function Faq() {
  return (
    <>
      <PageHead
        trail={[{ label: 'FAQ' }]}
        eyebrow="Help"
        title="Questions, answered plainly."
        text="Ten questions covering the demo itself, the fabrics, the sample flow and how the site is built. Everything here is placeholder information for a design reference."
        aside={
          <div className="filters">
            <a className="chip" href="#/contact">
              Contact
            </a>
            <a className="chip" href={brand.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>
        }
      />

      <section className="section" style={{ paddingTop: 44 }}>
        <div className="shell" style={{ display: 'grid', gap: 'clamp(30px, 4vw, 52px)' }}>
          {faqs.map((group, groupIndex) => (
            <div
              key={group.group}
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 0.32fr) minmax(0, 0.68fr)',
                gap: 'clamp(18px, 3vw, 48px)',
                alignItems: 'start',
              }}
              className="faqgroup"
            >
              <div>
                <p className="eyebrow" style={{ marginBottom: 6 }}>
                  {`0${groupIndex + 1}`}
                </p>
                <h2 className="h3">{group.group}</h2>
              </div>
              <Accordion items={group.items} defaultOpen={groupIndex === 0 ? 0 : null} name={`faq-${groupIndex}`} />
            </div>
          ))}
        </div>
      </section>

      <section className="banner">
        <div className="shell banner__inner">
          <div>
            <p className="eyebrow">Still curious</p>
            <h2 className="h2">Ask something the FAQ missed.</h2>
            <p className="lede">
              The contact form is a demo: it validates your input, then shows a confirmation panel without sending
              anything anywhere.
            </p>
          </div>
          <div className="banner__actions">
            <Link to="/contact" className="btn btn--light">
              Contact form <IconArrow width="14" height="14" />
            </Link>
            <a className="btn btn--light" href={brand.whatsapp} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp width="15" height="15" /> WhatsApp (placeholder)
            </a>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 860px) {
          .faqgroup { grid-template-columns: minmax(0, 1fr) !important; }
        }
      `}</style>
    </>
  )
}
