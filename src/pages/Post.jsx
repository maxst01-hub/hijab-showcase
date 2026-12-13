import { posts, getPost } from '../data.js'
import { Link, scrollToId } from '../lib/router.jsx'
import { Breadcrumb, IconArrow, Reveal } from '../components/common.jsx'

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')

const fmt = (date) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export default function Post({ slug }) {
  const post = getPost(slug)

  if (!post) {
    return (
      <section className="section">
        <div className="shell empty">
          <h1 className="h2">Note not found</h1>
          <p>This demo journal has two posts.</p>
          <Link to="/journal" className="btn" style={{ marginTop: 18 }}>
            Back to the journal
          </Link>
        </div>
      </section>
    )
  }

  const other = posts.find((p) => p.slug !== post.slug)

  return (
    <article>
      <div className="shell" style={{ paddingTop: 26 }}>
        <Breadcrumb trail={[{ label: 'Journal', to: '/journal' }, { label: post.category }]} />
      </div>

      <div className="shell article">
        <aside className="article__aside">
          <div>
            <h4>In this note</h4>
            <ul className="article__toc">
              {post.sections.map((section) => (
                <li key={section.heading}>
                  <a
                    href={`#${slugify(section.heading)}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToId(slugify(section.heading))
                    }}
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div style={{ borderTop: '1px solid var(--line)', paddingTop: 16 }}>
            <h4>Published</h4>
            <p style={{ margin: 0 }}>
              {fmt(post.date)}
              <br />
              {post.readingTime}
            </p>
          </div>
          <div style={{ borderTop: '1px solid var(--line)', paddingTop: 16 }}>
            <h4>Demo content</h4>
            <p style={{ margin: 0, fontSize: '0.82rem' }}>
              Written as placeholder editorial for this reference build. No claims about real products.
            </p>
          </div>
        </aside>

        <div>
          <header className="article__head">
            <p className="eyebrow" style={{ marginBottom: 12 }}>
              {post.category} · {post.readingTime}
            </p>
            <h1 className="h1">{post.title}</h1>
            <p className="lede" style={{ marginTop: 4 }}>{post.excerpt}</p>
          </header>

          <div className="article__cover">
            <img src={post.art} alt={`${post.title} — generated cover artwork`} />
          </div>

          <div className="article__body">
            {post.sections.map((section) => (
              <section key={section.heading} id={slugify(section.heading)}>
                <h2>{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </section>
            ))}

            <div className="article__foot">
              <span className="small muted">Filed under {post.category} · demo journal</span>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Link to="/collections" className="btn">
                  Shop the catalogue
                </Link>
                <Link to="/contact" className="btn btn--solid">
                  Ask a question
                </Link>
              </div>
            </div>
          </div>

          {other ? (
            <Reveal
              className="postcard"
              style={{ marginTop: 46, display: 'grid', gridTemplateColumns: 'minmax(0,0.5fr) minmax(0,1fr)' }}
            >
              <Link to={`/journal/${other.slug}`} className="postcard__media" style={{ aspectRatio: 'auto', minHeight: 160 }}>
                <img src={other.art} alt={`${other.title} — generated cover artwork`} style={{ height: '100%' }} loading="lazy" />
              </Link>
              <div className="postcard__body" style={{ padding: '22px 24px' }}>
                <div className="postcard__meta">
                  <span>Read next</span>
                  <span>{other.readingTime}</span>
                </div>
                <h3>
                  <Link to={`/journal/${other.slug}`}>{other.title}</Link>
                </h3>
                <Link to={`/journal/${other.slug}`} className="link-arrow">
                  Open note <IconArrow width="13" height="13" />
                </Link>
              </div>
            </Reveal>
          ) : null}
        </div>
      </div>
    </article>
  )
}
