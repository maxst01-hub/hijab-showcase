import { useEffect, useState } from 'react'
import { brand, collections, getCollection, getProduct, productsIn, relatedTo } from '../data.js'
import { Link } from '../lib/router.jsx'
import { Accordion, Breadcrumb, IconArrow, IconWhatsApp, ProductCard } from '../components/common.jsx'
import { useQuote } from '../components/Chrome.jsx'

export default function Product({ slug }) {
  const product = getProduct(slug)
  const [active, setActive] = useState(0)
  const [qty, setQty] = useState(1)
  const { openQuote } = useQuote()

  useEffect(() => {
    setActive(0)
    setQty(1)
  }, [slug])

  if (!product) {
    return (
      <section className="section">
        <div className="shell empty">
          <h1 className="h2">Product not found</h1>
          <p>This demo has nine products only.</p>
          <Link to="/collections" className="btn" style={{ marginTop: 18 }}>
            Back to collections
          </Link>
        </div>
      </section>
    )
  }

  const collection = getCollection(product.collection)
  const siblings = productsIn(product.collection)
  const related = relatedTo(product)

  const detailItems = [
    { q: 'Details & construction', a: product.details.join(' · ') },
    {
      q: 'Fabric & care',
      a: `${product.specs[0][1]}, ${product.specs[1][1]}, ${product.specs[2][1]}. ${product.specs[3][1]}. These are invented placeholder specifications for a design demo.`,
    },
    {
      q: 'Samples, pricing & delivery (demo)',
      a: 'Sample requests use the demo form on this page: quantity, colour and contact details are validated in the browser and a confirmation panel is shown. Nothing is sent, stored or charged. Prices displayed are placeholder values in euro.',
    },
  ]

  return (
    <>
      <div className="shell" style={{ paddingTop: 26 }}>
        <Breadcrumb
          trail={[
            { label: 'Collections', to: '/collections' },
            { label: collection.name, to: `/collections/${collection.slug}` },
            { label: product.colour },
          ]}
        />
      </div>

      <div className="shell pdp">
        {/* ---------- gallery ---------- */}
        <div>
          <div className="gallery">
            <div className="gallery__main">
              {product.art.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`${product.name} — view ${i + 1}, generated placeholder artwork`}
                  className={i === active ? 'is-active' : ''}
                  loading={i === 0 ? 'eager' : 'lazy'}
                />
              ))}
            </div>
            <div className="gallery__thumbs" role="group" aria-label="Product images">
              {product.art.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={`gallery__thumb ${i === active ? 'is-active' : ''}`}
                  onClick={() => setActive(i)}
                  aria-label={`Show image ${i + 1}`}
                  aria-pressed={i === active}
                >
                  <img src={src} alt="" aria-hidden="true" loading="lazy" />
                </button>
              ))}
            </div>
          </div>
          <p className="small muted" style={{ marginTop: 12 }}>
            Artwork is generated locally by <code>scripts/generate-art.mjs</code> — no stock photography.
          </p>
        </div>

        {/* ---------- info ---------- */}
        <div className="pdp__info">
          <p className="eyebrow" style={{ marginBottom: 6 }}>
            {collection.name} · {product.badge || 'Demo line'}
          </p>
          <h1 className="pdp__title">{product.name}</h1>
          <p className="pdp__price">
            €{product.price}.00 <span className="muted small">demo price · not an offer</span>
          </p>
          <p className="pdp__summary">{product.summary}</p>

          <div className="optgroup">
            <div className="optgroup__label">
              <span>Colour</span>
              <b>{product.colour}</b>
            </div>
            <div className="colorrow">
              {siblings.map((sibling) => (
                <Link
                  key={sibling.slug}
                  to={`/product/${sibling.slug}`}
                  className={`colorpick ${sibling.slug === product.slug ? 'is-active' : ''}`}
                  aria-label={`Switch to ${sibling.colour}`}
                  aria-current={sibling.slug === product.slug}
                  title={sibling.colour}
                >
                  <span
                    style={{
                      background: collection.colors[siblings.indexOf(sibling)] || 'var(--paper-3)',
                    }}
                  />
                </Link>
              ))}
            </div>
          </div>

          <div className="optgroup">
            <div className="optgroup__label">
              <span>Sample quantity</span>
              <b>{qty} pcs</b>
            </div>
            <div className="qtyrow">
              <div className="qty">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                  −
                </button>
                <input
                  type="number"
                  min="1"
                  max="999"
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, Math.min(999, Number(e.target.value) || 1)))}
                  aria-label="Quantity"
                />
                <button type="button" onClick={() => setQty((q) => Math.min(999, q + 1))} aria-label="Increase quantity">
                  +
                </button>
              </div>
              <span className="small muted">Demo MOQ 50 pcs · swatches ship single units</span>
            </div>
          </div>

          <div className="pdp__actions">
            <button type="button" className="btn btn--solid" onClick={() => openQuote(product)}>
              Request a sample
            </button>
            <a className="btn" href={brand.whatsapp} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp width="15" height="15" /> Enquire on WhatsApp
            </a>
          </div>
          <p className="pdp__note">
            <span aria-hidden="true">◍</span> Demo only — forms validate in the browser and never transmit data.
          </p>

          <div className="optgroup" style={{ marginTop: 30 }}>
            <div className="optgroup__label">
              <span>Specification</span>
              <b>Demo</b>
            </div>
            <table className="specs">
              <tbody>
                {product.specs.map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ marginTop: 28 }}>
            <Accordion items={detailItems} defaultOpen={null} name="pdp" variant="plain" />
          </div>
        </div>
      </div>

      {/* ---------- related ---------- */}
      {related.length ? (
        <section className="section section--tint">
          <div className="shell">
            <div className="section__head">
              <div>
                <p className="eyebrow">Same fabric</p>
                <h2 className="h2">More in {collection.name}</h2>
              </div>
              <Link to={`/collections/${collection.slug}`} className="link-arrow">
                View collection <IconArrow width="13" height="13" />
              </Link>
            </div>
            <div className="productgrid productgrid--related">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} swatchColors={collection.colors} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}
