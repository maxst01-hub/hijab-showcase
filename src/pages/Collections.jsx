import { collections, products, productsIn } from '../data.js'
import { Link } from '../lib/router.jsx'
import { CollectionCard, IconArrow, PageHead, ProductCard, SectionHead } from '../components/common.jsx'

export default function Collections() {
  return (
    <>
      <PageHead
        trail={[{ label: 'Collections' }]}
        eyebrow="Catalogue"
        title="Collections"
        text="Three fabric families, three products each. The catalogue is intentionally small so every page can be reviewed in a single sitting — it is a demonstration of structure, not of merchandising depth."
        aside={
          <div className="filters" aria-label="Catalogue statistics">
            <span className="chip is-active">{products.length} products</span>
            <span className="chip">{collections.length} collections</span>
            <span className="chip">Demo prices</span>
          </div>
        }
      />

      <section className="section">
        <div className="shell">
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

      <section className="section section--tint">
        <div className="shell">
          <SectionHead
            eyebrow="Specification at a glance"
            title="How the three fabrics compare"
            text="A single table for the whole catalogue. Each product page repeats the row that applies to it."
          />
          <div style={{ overflowX: 'auto', background: 'var(--white)', border: '1px solid var(--line-soft)' }}>
            <table className="specs" style={{ minWidth: 620, margin: 0 }}>
              <thead>
                <tr>
                  <th style={{ paddingLeft: 20, width: '28%' }}>Collection</th>
                  <th>Composition</th>
                  <th>Weight</th>
                  <th>Size</th>
                  <th style={{ paddingRight: 20 }}>Finish</th>
                </tr>
              </thead>
              <tbody>
                {collections.map((c) => (
                  <tr key={c.slug}>
                    <td style={{ paddingLeft: 20, color: 'var(--ink)' }}>
                      <Link to={`/collections/${c.slug}`} style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                        {c.name} <IconArrow width="12" height="12" />
                      </Link>
                    </td>
                    <td>{c.specs[0][1]}</td>
                    <td>{c.specs[1][1]}</td>
                    <td>{c.specs[2][1]}</td>
                    <td style={{ paddingRight: 20 }}>{c.specs[3][1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small muted" style={{ marginTop: 14 }}>
            All values are invented placeholder specifications for layout purposes.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionHead
            eyebrow="Everything in one place"
            title="All nine products"
            text="Prices shown are demo values in euro and do not represent a commercial offer."
            action={
              <Link to="/contact" className="link-arrow">
                Ask a question <IconArrow width="13" height="13" />
              </Link>
            }
          />
          <div className="productgrid">
            {products.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                swatchColors={(collections.find((c) => c.slug === product.collection) || {}).colors || []}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
