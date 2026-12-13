import { useCallback, useEffect, useMemo, useState } from 'react'
import { getCollection, getPost, getProduct } from './data.js'
import { Link, match, useRoute, useScrollReset } from './lib/router.jsx'
import { Drawer, Footer, Header, MobileBar, QuoteContext, QuoteModal, FloatingContact } from './components/Chrome.jsx'
import Home from './pages/Home.jsx'
import Collections from './pages/Collections.jsx'
import Collection from './pages/Collection.jsx'
import Product from './pages/Product.jsx'
import Journal from './pages/Journal.jsx'
import Post from './pages/Post.jsx'
import Faq from './pages/Faq.jsx'
import Contact from './pages/Contact.jsx'
import Custom from './pages/Custom.jsx'

function NotFound({ pathname }) {
  return (
    <section className="section">
      <div className="shell empty">
        <p className="eyebrow">404</p>
        <h1 className="h1" style={{ marginBottom: 14 }}>
          This page is not in the demo.
        </h1>
        <p>
          <code>{pathname}</code> does not match any route in this reference build.
        </p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 22, flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn--solid">Back home</Link>
          <Link to="/collections" className="btn">Browse collections</Link>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const route = useRoute()
  const [menuOpen, setMenuOpen] = useState(false)
  const [quoteProduct, setQuoteProduct] = useState(null)

  useScrollReset(route.pathname)

  useEffect(() => {
    setMenuOpen(false)
  }, [route.pathname])

  const openQuote = useCallback((product) => setQuoteProduct(product), [])
  const closeQuote = useCallback(() => setQuoteProduct(null), [])
  const quoteValue = useMemo(() => ({ openQuote }), [openQuote])

  const page = useMemo(() => {
    const { pathname } = route
    if (pathname === '/' || pathname === '') return <Home />

    if (match('/collections', pathname)) return <Collections />
    const collectionMatch = match('/collections/:slug', pathname)
    if (collectionMatch) return <Collection slug={collectionMatch.slug} />

    const productMatch = match('/product/:slug', pathname)
    if (productMatch) return <Product slug={productMatch.slug} />

    if (match('/journal', pathname)) return <Journal />
    const postMatch = match('/journal/:slug', pathname)
    if (postMatch) return <Post slug={postMatch.slug} />

    if (match('/faq', pathname)) return <Faq />
    if (match('/contact', pathname)) return <Contact />
    if (match('/custom', pathname)) return <Custom />

    return <NotFound pathname={pathname} />
  }, [route])

  // document title keeps deep links legible in the browser tab
  useEffect(() => {
    const { pathname } = route
    let title = 'SABĀH Studio — Demo Hijab Catalogue'
    const productSlug = match('/product/:slug', pathname)
    const collectionSlug = match('/collections/:slug', pathname)
    const postSlug = match('/journal/:slug', pathname)
    if (productSlug && getProduct(productSlug.slug)) title = `${getProduct(productSlug.slug).name} — SABĀH Studio (demo)`
    else if (collectionSlug && getCollection(collectionSlug.slug)) title = `${getCollection(collectionSlug.slug).name} — SABĀH Studio (demo)`
    else if (postSlug && getPost(postSlug.slug)) title = `${getPost(postSlug.slug).title} — SABĀH Studio (demo)`
    else if (pathname === '/collections') title = 'Collections — SABĀH Studio (demo)'
    else if (pathname === '/journal') title = 'Journal — SABĀH Studio (demo)'
    else if (pathname === '/faq') title = 'FAQ — SABĀH Studio (demo)'
    else if (pathname === '/contact') title = 'Contact — SABĀH Studio (demo)'
    else if (pathname === '/custom') title = 'Custom order — SABĀH Studio (demo)'
    document.title = title
  }, [route])

  return (
    <QuoteContext.Provider value={quoteValue}>
      <a className="skip" href="#main">Skip to content</a>
      <Header pathname={route.pathname} onOpenMenu={() => setMenuOpen(true)} />
      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main id="main" style={{ display: 'flex', flexDirection: 'column', minHeight: '60vh' }}>
        {page}
      </main>
      <Footer />
      <FloatingContact />
      <MobileBar />
      <QuoteModal product={quoteProduct} onClose={closeQuote} />
    </QuoteContext.Provider>
  )
}
