import { useMemo, useState } from 'react'
import { collections, getCollection, productsIn } from '../data.js'
import { Link } from '../lib/router.jsx'
import { IconArrow, PageHead, ProductCard } from '../components/common.jsx'

const sorts = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price ↑' },
  { id: 'price-desc', label: 'Price ↓' },
  { id: 'name', label: 'A–Z' },
]

export default function Collection({ slug }) {
  const collection = getCollection(slug)
  const [sort, setSort] = useState('featured')

  const list = useMemo(() => {
    const base = collection ? productsIn(collection.slug) : []
    if (sort === 'price-asc') return [...base].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') return [...base].sort((a, b) => b.price - a.price)
    if (sort === 'name') return [...base].sort((a, b) => a.name.localeCompare(b.name))
    return base
  }, [collection, sort])

  if (!collection) {
    return (
      <section className="section">
        <div className="shell empty">
          <h1 className="h2">Collection not found</h1>
          <p>This demo has three collections only.</p>
          <Link to="/collections" className="btn" style={{ marginTop: 18 }}>
            Back to collections
          </Link>
        </div>
      </section>
    )
  }

  const others = collections.filter((c) => c.slug !== collection.slug)

  return (
    <>
      <PageHead
        trail={[{ label: 'Collections', to: '/collections' }, { label: collection.name }]}
        eyebrow={`${collection.kicker} · ${productsIn(collection.slug).length} products`}
        title={collection.name}
        text={collection.description}
        aside={
          <div className="filters" role="group" aria-label="Sort products">
            {sorts.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`chip ${sort === option.id ? 'is-active' : ''}`}
                onClick={() => setSort(option.id)}
                aria-pressed={sort === option.id}
              >
                {option.label}
              </button>
            ))}
          </div>
        }
      />

      <section className="section" style={{ paddingTop: 42 }}>
        <div className="shell">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr)',
              gap: 28,
            }}
          >
            <div className="productgrid">
              {list.map((product) => (
                <ProductCard key={product.slug} product={product} swatchColors={collection.colors} />
              ))}
            </div>
          </div>

          <div
            style={{
              marginTop: 46,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 26,
              padding: '26px 0',
              borderTop: '1px solid var(--line)',
              borderBottom: '1px solid var(--line)',
            }}
          >
            <div>
              <p className="eyebrow" style={{ marginBottom: 8 }}>Fabric</p>
              <p style={{ margin: 0 }}>{collection.specs[0][1]}</p>
            </div>
            <div>
              <p className="eyebrow" style={{ marginBottom: 8 }}>Weight & size</p>
              <p style={{ margin: 0 }}>
                {collection.specs[1][1]} · {collection.specs[2][1]}
              </p>
            </div>
            <div>
              <p className="eyebrow" style={{ marginBottom: 8 }}>Finish</p>
              <p style={{ margin: 0 }}>{collection.specs[3][1]}</p>
            </div>
            <div>
              <p className="eyebrow" style={{ marginBottom: 8 }}>Demo note</p>
              <p style={{ margin: 0, color: 'var(--ink-soft)' }}>Placeholder specification — not a production commitment.</p>
            </div>
          </div>

          <div style={{ marginTop: 34, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/custom" className="btn btn--solid">
              Request this fabric as a sample
            </Link>
            <Link to="/collections" className="btn">
              All collections
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="shell">
          <div className="section__head">
            <div>
              <p className="eyebrow">Keep looking</p>
              <h2 className="h2">The other two families</h2>
            </div>
            <Link to="/collections" className="link-arrow">
              Catalogue overview <IconArrow width="13" height="13" />
            </Link>
          </div>
          <div className="productgrid">
            {others.map((other) => {
              const first = productsIn(other.slug)[0]
              return (
                <Link key={other.slug} to={`/collections/${other.slug}`} className="pcard">
                  <span className="pcard__media">
                    <img src={first.art[0]} alt={`${other.name} — generated placeholder artwork`} loading="lazy" />
                    <span className="pcard__open">View collection</span>
                  </span>
                  <span className="pcard__body">
                    <span className="pcard__kicker">{other.kicker}</span>
                    <span className="pcard__name">{other.name}</span>
                    <span className="price">{productsIn(other.slug).length} products · demo</span>
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
