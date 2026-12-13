import { posts } from '../data.js'
import { Link } from '../lib/router.jsx'
import { IconArrow, PageHead, Reveal } from '../components/common.jsx'

const fmt = (date) =>
  new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Journal() {
  const [lead, ...rest] = posts

  return (
    <>
      <PageHead
        trail={[{ label: 'Journal' }]}
        eyebrow="Journal · 2 notes"
        title="Notes on fabric, colour and keeping it small."
        text="A deliberately short journal: two long-form notes rather than a content treadmill. Both are placeholder editorial written for this demo."
      />

      <section className="section">
        <div className="shell">
          <article style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: 26 }}>
            <Reveal className="postcard" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.05fr) minmax(0,1fr)', gap: 0 }}>
              <Link to={`/journal/${lead.slug}`} className="postcard__media" style={{ aspectRatio: 'auto', minHeight: 320 }}>
                <img src={lead.art} alt={`${lead.title} — generated cover artwork`} style={{ height: '100%' }} />
              </Link>
              <div className="postcard__body" style={{ padding: 'clamp(22px, 3vw, 40px)' }}>
                <div className="postcard__meta">
                  <span>{lead.category}</span>
                  <span>{lead.readingTime}</span>
                  <span>{fmt(lead.date)}</span>
                </div>
                <h2 className="h2" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.3rem)' }}>
                  <Link to={`/journal/${lead.slug}`}>{lead.title}</Link>
                </h2>
                <p>{lead.excerpt}</p>
                <Link to={`/journal/${lead.slug}`} className="link-arrow">
                  Read the note <IconArrow width="13" height="13" />
                </Link>
              </div>
            </Reveal>
          </article>

          <div className="postgrid" style={{ marginTop: 'clamp(22px, 3vw, 36px)' }}>
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={i * 80} as="article" className="postcard">
                <Link to={`/journal/${post.slug}`} className="postcard__media">
                  <img src={post.art} alt={`${post.title} — generated cover artwork`} loading="lazy" />
                </Link>
                <div className="postcard__body">
                  <div className="postcard__meta">
                    <span>{post.category}</span>
                    <span>{post.readingTime}</span>
                    <span>{fmt(post.date)}</span>
                  </div>
                  <h3>
                    <Link to={`/journal/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p>{post.excerpt}</p>
                  <Link to={`/journal/${post.slug}`} className="link-arrow">
                    Read the note <IconArrow width="13" height="13" />
                  </Link>
                </div>
              </Reveal>
            ))}

            <Reveal delay={120} className="step" style={{ border: '1px solid var(--line-soft)', display: 'grid', gap: 12, alignContent: 'center' }}>
              <p className="eyebrow" style={{ margin: 0 }}>Editorial note</p>
              <h3 className="h3">Two posts is the whole journal.</h3>
              <p style={{ margin: 0, color: 'var(--ink-soft)', fontSize: '0.9rem' }}>
                The demo keeps editorial deliberately thin so the listing and article templates can be reviewed without
                a wall of filler copy.
              </p>
              <Link to="/faq" className="link-arrow">
                Browse the FAQ instead <IconArrow width="13" height="13" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
