import { brand, collections, faqs, helpCards, posts, products, productsIn } from '../data.js'
import { Link } from '../lib/router.jsx'
import { Accordion, CollectionCard, IconArrow, IconWhatsApp, ProductCard, Reveal, SectionHead } from '../components/common.jsx'

const featured = [
  products.find((p) => p.slug === 'modal-hijab-sandstone'),
  products.find((p) => p.slug === 'jersey-hijab-espresso'),
  products.find((p) => p.slug === 'chiffon-hijab-midnight-bloom'),
]

const homeFaq = [
  ...faqs[0].items,
  ...faqs[1].items.slice(0, 2),
]

export default function Home() {
  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="hero">
        <div className="shell hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">Demo catalogue · placeholder brand</p>
            <h1 className="h1">
              Modest essentials,
              <br />
              <em>softly</em> made.
            </h1>
            <p className="lede" style={{ marginTop: 8 }}>
              Nine hijabs across three fabrics — modal, bamboo jersey and printed chiffon. A calm, structure-first
              concept catalogue built to be reviewed, not shopped.
            </p>
            <div className="hero__actions">
              <Link to="/collections" className="btn btn--solid">
                Browse collections <IconArrow width="14" height="14" />
              </Link>
              <Link to="/custom" className="btn">
                Start a custom brief
              </Link>
            </div>
            <div className="hero__meta">
              <div>
                <b>09</b> demo products
              </div>
              <div>
                <b>03</b> fabric families
              </div>
              <div>
                <b>02</b> journal notes
              </div>
            </div>
          </div>

          <div className="hero__media">
            <img src="art/hero.jpg" alt="Abstract generated textile artwork in warm sand tones" />
            <div className="hero__tag">
              <p>Collection 01</p>
              <strong>Everyday Modal</strong>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- trust strip ---------- */}
      <div className="trust">
        <div className="shell trust__grid">
          {[
            ['Fabric first', 'Three bases, one spec table each'],
            ['Small line', 'Three products per collection'],
            ['Sample flow', 'Demo request form on every product'],
            ['Fully static', 'Deployable to GitHub Pages'],
          ].map(([label, text]) => (
            <div className="trust__item" key={label}>
              <span>{label}</span>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- collections ---------- */}
      <section className="section" id="collections">
        <div className="shell">
          <SectionHead
            eyebrow="The catalogue"
            title="Three collections, nine products"
            text="Each collection is kept deliberately short: a single fabric story, three colourways, and one specification table that repeats across the product pages."
            action={
              <Link to="/collections" className="link-arrow">
                View all collections <IconArrow width="13" height="13" />
              </Link>
            }
          />
          <div className="catgrid">
            {collections.map((collection, i) => (
              <CollectionCard
                key={collection.slug}
                collection={collection}
                count={productsIn(collection.slug).length}
                delay={i * 90}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- fabric feature ---------- */}
      <section className="section section--tint">
        <div className="shell split">
          <div className="split__media">
            <img src="art/cover-bamboo-jersey.jpg" alt="Generated abstract artwork suggesting jersey folds" loading="lazy" />
          </div>
          <div className="split__body">
            <p className="eyebrow">Fabric notes</p>
            <h2 className="h2">Start with behaviour, then pick the colour.</h2>
            <p className="lede" style={{ marginTop: 16 }}>
              Modal falls straight, jersey stays where you put it, chiffon moves on its own. The demo line is organised
              by that behaviour rather than by trend, so choosing a hijab starts with how you want it to sit.
            </p>
            <ul className="featurelist">
              <li>
                <b>01</b>
                <div>
                  <strong>Weightless drape</strong>
                  Modal at 145 gsm with a hand-rolled hem — the quiet base layer.
                </div>
              </li>
              <li>
                <b>02</b>
                <div>
                  <strong>Four-way stretch</strong>
                  Bamboo jersey at 190 gsm, described as pin-free through a full day.
                </div>
              </li>
              <li>
                <b>03</b>
                <div>
                  <strong>Sheer movement</strong>
                  Printed chiffon at 95 gsm, layered over a solid cap for evening.
                </div>
              </li>
            </ul>
            <Link to="/journal/choosing-a-fabric-that-holds-its-drape" className="link-arrow">
              Read the fabric note <IconArrow width="13" height="13" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- featured ---------- */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="Selected"
            title="One from each family"
            text="A modal neutral, a jersey workhorse and an evening print — the three products that best explain the demo range."
            action={
              <Link to="/collections" className="link-arrow">
                Shop the catalogue <IconArrow width="13" height="13" />
              </Link>
            }
          />
          <div className="productgrid">
            {featured.map((product, i) => (
              <ProductCard
                key={product.slug}
                product={product}
                swatchColors={(collections.find((c) => c.slug === product.collection) || {}).colors || []}
                delay={i * 80}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- custom steps ---------- */}
      <section className="section section--tint" id="custom">
        <div className="shell">
          <SectionHead
            eyebrow="Custom & sample flow"
            title="How a demo enquiry would run"
            text="Three steps, all simulated. The forms validate input and show a confirmation panel — no message is sent and no data is stored."
            action={
              <Link to="/custom" className="btn">
                Open the custom form
              </Link>
            }
          />
          <div className="steps">
            {[
              ['01', 'Choose a base', 'Pick a collection and colour from the three demo fabrics — each product page carries the full spec table.'],
              ['02', 'Request a sample', 'The sample form captures quantity, colour, contact details and notes, with inline validation.'],
              ['03', 'Review the brief', 'A confirmation panel sums up the request so the layout can be reviewed end to end.'],
            ].map(([n, title, body]) => (
              <div className="step" key={n}>
                <span>{n}</span>
                <h4>{title}</h4>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- journal ---------- */}
      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="Journal"
            title="Two notes, no filler"
            action={
              <Link to="/journal" className="link-arrow">
                All posts <IconArrow width="13" height="13" />
              </Link>
            }
          />
          <div className="postgrid">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 80} as="article" className="postcard">
                <Link to={`/journal/${post.slug}`} className="postcard__media">
                  <img src={post.art} alt={`${post.title} — generated cover artwork`} loading="lazy" />
                </Link>
                <div className="postcard__body">
                  <div className="postcard__meta">
                    <span>{post.category}</span>
                    <span>{post.readingTime}</span>
                    <span>{new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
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
          </div>
        </div>
      </section>

      {/* ---------- faq preview ---------- */}
      <section className="section section--tint">
        <div className="shell">
          <div className="split" style={{ alignItems: 'start' }}>
            <div>
              <p className="eyebrow">Questions</p>
              <h2 className="h2">The short answers.</h2>
              <p className="lede" style={{ marginTop: 16 }}>
                Everything on this site is placeholder material for a design review. Four of the most common questions
                are answered here; the rest live on the FAQ page.
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 24 }}>
                <Link to="/faq" className="btn">
                  All questions
                </Link>
                <a className="btn" href={brand.whatsapp} target="_blank" rel="noopener noreferrer">
                  <IconWhatsApp width="14" height="14" /> WhatsApp
                </a>
              </div>
            </div>
            <Accordion items={homeFaq} defaultOpen={0} name="home-faq" />
          </div>
        </div>
      </section>

      {/* ---------- help cards ---------- */}
      <section className="section">
        <div className="shell">
          <div className="catgrid">
            {helpCards.map((card, i) => (
              <Reveal key={card.title} delay={i * 80} className="step" style={{ border: '1px solid var(--line-soft)' }}>
                <span style={{ fontSize: '1.1rem', letterSpacing: '0.2em' }}>{`0${i + 1}`}</span>
                <h4>{card.title}</h4>
                <p>{card.body}</p>
                <Link to={card.link} className="link-arrow" style={{ marginTop: 14 }}>
                  {card.cta} <IconArrow width="13" height="13" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- cta ---------- */}
      <section className="banner">
        <div className="shell banner__inner">
          <div>
            <p className="eyebrow">Demo enquiry</p>
            <h2 className="h2">Placeholder forms, real layout review.</h2>
            <p className="lede">
              Send the simulated sample request or open the custom brief. Nothing leaves the browser.
            </p>
          </div>
          <div className="banner__actions">
            <Link to="/contact" className="btn btn--light">
              Contact the studio
            </Link>
            <Link to="/collections" className="btn btn--light">
              Browse products
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
