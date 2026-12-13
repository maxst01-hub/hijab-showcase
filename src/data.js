/**
 * Demo content for SABĀH STUDIO.
 * Everything in this file is invented placeholder material for a design
 * reference. No real brand, product, price, address or claim is represented.
 */

export const brand = {
  name: 'SABĀH',
  suffix: 'STUDIO',
  tagline: 'Modest essentials, softly made.',
  demoNotice:
    'Demo catalogue — placeholder brand, placeholder products, no real transactions or enquiries are processed.',
  email: 'hello@example.com',
  phone: '+00 000 000 000',
  whatsapp: 'https://wa.me/10000000000?text=Hello%20SAB%C4%80H%20Studio%2C%20I%27d%20like%20a%20sample%20request.',
  instagram: '#',
  address: 'Studio 00, Sample Street, Placeholder City',
  hours: 'Mon–Fri, 09:00–17:00 (demo hours)',
}

export const collections = [
  {
    slug: 'everyday-modal',
    name: 'Everyday Modal',
    kicker: 'Weightless drape',
    art: 'art/cover-everyday-modal.jpg',
    colors: ['#e2c3a4', '#8d977a', '#2b2926'],
    summary: 'Airy modal that presses itself flat — the quiet base layer of a daily wardrobe.',
    description:
      'A demonstration collection built around a single idea: one fabric that behaves the same on a rushed Monday as it does at a slow dinner. The modal is described here as soft, breathable and lightly weighted, with a hem that falls straight instead of clinging.',
    specs: [
      ['Composition', 'Modal blend (demo spec)'],
      ['Weight', '145 gsm'],
      ['Size', '180 × 80 cm'],
      ['Finish', 'Hand-rolled hem'],
    ],
  },
  {
    slug: 'bamboo-jersey',
    name: 'Bamboo Jersey',
    kicker: 'Everyday stretch',
    art: 'art/cover-bamboo-jersey.jpg',
    colors: ['#a87c60', '#b97a63', '#7b848c'],
    summary: 'Four-way stretch jersey for long days, travel and anyone who re-ties constantly.',
    description:
      'Jersey is the workhorse of a modest wardrobe. This demo collection imagines a bamboo-blend knit with enough recovery to hold a wrap without pins, and a matte surface that photographs without shine.',
    specs: [
      ['Composition', 'Bamboo viscose blend (demo spec)'],
      ['Weight', '190 gsm'],
      ['Size', '175 × 75 cm'],
      ['Finish', 'Flatlock edge'],
    ],
  },
  {
    slug: 'printed-chiffon',
    name: 'Printed Chiffon',
    kicker: 'Occasion prints',
    art: 'art/cover-printed-chiffon.jpg',
    colors: ['#bd9a6b', '#a9765a', '#7d7392'],
    summary: 'Sheer chiffon in three original patterns — made for celebrations, not the commute.',
    description:
      'The printed line exists for the days that ask for a little more. Each pattern below is generated artwork, described here as a small repeat print on a featherweight chiffon base that layers well over a solid under-cap.',
    specs: [
      ['Composition', 'Chiffon (demo spec)'],
      ['Weight', '95 gsm'],
      ['Size', '190 × 75 cm'],
      ['Finish', 'Double-stitched edge'],
    ],
  },
]

export const products = [
  {
    slug: 'modal-hijab-sandstone',
    name: 'Modal Hijab — Sandstone',
    collection: 'everyday-modal',
    colour: 'Sandstone',
    price: 18,
    badge: 'Core colour',
    art: ['art/modal-sandstone-1.jpg', 'art/modal-sandstone-2.jpg', 'art/modal-sandstone-3.jpg'],
    summary: 'A warm neutral that reads beige in daylight and almost peach under lamps.',
    description:
      'Our demo hero shade. Sandstone is the colour we would put on every mannequin if we were allowed only one — warm enough to soften a black coat, quiet enough to disappear into a neutral wardrobe.',
    details: [
      'Soft hand-feel with a matte, non-reflective surface',
      'Straight-cut hem that falls without clinging',
      'Described as colour-fast across the demo care cycle',
    ],
    specs: [
      ['Fabric', 'Modal blend'],
      ['Weight', '145 gsm'],
      ['Dimensions', '180 × 80 cm'],
      ['Care', 'Cool machine wash, dry flat (demo)'],
    ],
  },
  {
    slug: 'modal-hijab-olive',
    name: 'Modal Hijab — Olive',
    collection: 'everyday-modal',
    colour: 'Olive',
    price: 18,
    badge: null,
    art: ['art/modal-olive-1.jpg', 'art/modal-olive-2.jpg', 'art/modal-olive-3.jpg'],
    summary: 'A muted green that behaves like a neutral and flatters warm and cool skin alike.',
    description:
      'Olive is the colour customers ask for after they have already bought black and beige. In this demo line it is paired with the same modal base as Sandstone, so the two can be worn together without a visible weight difference.',
    details: [
      'Same modal base as the rest of the collection',
      'Slightly deeper tone under warm lighting',
      'Layers cleanly under a chiffon or jersey wrap',
    ],
    specs: [
      ['Fabric', 'Modal blend'],
      ['Weight', '145 gsm'],
      ['Dimensions', '180 × 80 cm'],
      ['Care', 'Cool machine wash, dry flat (demo)'],
    ],
  },
  {
    slug: 'modal-hijab-ink',
    name: 'Modal Hijab — Ink',
    collection: 'everyday-modal',
    colour: 'Ink',
    price: 18,
    badge: 'Restocked',
    art: ['art/modal-ink-1.jpg', 'art/modal-ink-2.jpg', 'art/modal-ink-3.jpg'],
    summary: 'A deep near-black that stays matte instead of turning shiny at the folds.',
    description:
      'Black is the hardest colour to make feel expensive. This demo note describes a pigment-dyed black that keeps its depth after washing and does not pick up lint, with the same straight hem as the rest of the modal family.',
    details: [
      'Matte pigment finish, no sheen at the folds',
      'Described as lint-resistant in demo testing notes',
      'Deep enough to wear as formal, plain enough for daily use',
    ],
    specs: [
      ['Fabric', 'Modal blend'],
      ['Weight', '145 gsm'],
      ['Dimensions', '180 × 80 cm'],
      ['Care', 'Wash with like colours (demo)'],
    ],
  },
  {
    slug: 'jersey-hijab-espresso',
    name: 'Jersey Hijab — Espresso',
    collection: 'bamboo-jersey',
    colour: 'Espresso',
    price: 22,
    badge: 'Best seller',
    art: ['art/jersey-espresso-1.jpg', 'art/jersey-espresso-2.jpg', 'art/jersey-espresso-3.jpg'],
    summary: 'A rich brown jersey with enough grip to hold a wrap through a full day.',
    description:
      'Espresso anchors the jersey collection. The demo knit is described as dense but breathable, with four-way stretch so the wrap stays put without a single pin — the reason this shade sits at the top of the demo best-seller list.',
    details: [
      'Four-way stretch with recovery',
      'Pin-free wrap for most demo styling notes',
      'Matte knit surface that photographs flat',
    ],
    specs: [
      ['Fabric', 'Bamboo jersey'],
      ['Weight', '190 gsm'],
      ['Dimensions', '175 × 75 cm'],
      ['Care', 'Cold wash, reshape damp (demo)'],
    ],
  },
  {
    slug: 'jersey-hijab-clay',
    name: 'Jersey Hijab — Clay',
    collection: 'bamboo-jersey',
    colour: 'Clay',
    price: 22,
    badge: null,
    art: ['art/jersey-clay-1.jpg', 'art/jersey-clay-2.jpg', 'art/jersey-clay-3.jpg'],
    summary: 'A softened terracotta for people who find pink too sweet and brown too quiet.',
    description:
      'Clay began as a demo experiment: a warm tone that would not fight with denim. The result sits between rose and rust, and works best when styled loose with a visible drape at the shoulder.',
    details: [
      'Same bamboo jersey base as Espresso',
      'Warm undertone that lifts cooler complexions',
      'Pairs with denim, cream and black in demo lookbooks',
    ],
    specs: [
      ['Fabric', 'Bamboo jersey'],
      ['Weight', '190 gsm'],
      ['Dimensions', '175 × 75 cm'],
      ['Care', 'Cold wash, reshape damp (demo)'],
    ],
  },
  {
    slug: 'jersey-hijab-storm',
    name: 'Jersey Hijab — Storm',
    collection: 'bamboo-jersey',
    colour: 'Storm',
    price: 22,
    badge: null,
    art: ['art/jersey-storm-1.jpg', 'art/jersey-storm-2.jpg', 'art/jersey-storm-3.jpg'],
    summary: 'A cool grey with a blue cast — the travel shade that hides a long day.',
    description:
      'Storm is the practical one. A cool grey reads neutral in almost any light, forgives creases on a long flight, and works as the third colour in a three-hijab capsule alongside Ink and Sandstone.',
    details: [
      'Cool grey with a slight blue undertone',
      'Crease-forgiving knit for travel',
      'Completes the three-colour demo capsule',
    ],
    specs: [
      ['Fabric', 'Bamboo jersey'],
      ['Weight', '190 gsm'],
      ['Dimensions', '175 × 75 cm'],
      ['Care', 'Cold wash, reshape damp (demo)'],
    ],
  },
  {
    slug: 'chiffon-hijab-dune',
    name: 'Chiffon Hijab — Dune',
    collection: 'printed-chiffon',
    colour: 'Dune print',
    price: 26,
    badge: 'New',
    art: ['art/print-dune-1.jpg', 'art/print-dune-2.jpg', 'art/print-dune-3.jpg'],
    summary: 'A tonal sand-on-sand repeat print, sheer enough to layer over a solid cap.',
    description:
      'Dune is the quietest of the three demo prints: a tonal repeat on a sand ground that only becomes visible up close. It is the print for people who say they do not wear prints.',
    details: [
      'Tonal repeat print on a sheer chiffon base',
      'Layers over any solid modal or jersey cap',
      'Generated placeholder artwork, not a licensed pattern',
    ],
    specs: [
      ['Fabric', 'Chiffon'],
      ['Weight', '95 gsm'],
      ['Dimensions', '190 × 75 cm'],
      ['Care', 'Hand wash cool, line dry (demo)'],
    ],
  },
  {
    slug: 'chiffon-hijab-terracotta-leaf',
    name: 'Chiffon Hijab — Terracotta Leaf',
    collection: 'printed-chiffon',
    colour: 'Terracotta leaf',
    price: 26,
    badge: null,
    art: ['art/print-leaf-1.jpg', 'art/print-leaf-2.jpg', 'art/print-leaf-3.jpg'],
    summary: 'Loose botanical marks in rust and cream — the wedding-guest option.',
    description:
      'A scattered leaf motif drawn in rust, cream and a little olive. In the demo line it is the print we would send to a summer wedding, worn over an olive cap with a plain abaya.',
    details: [
      'Scattered botanical motif, hand-drawn in demo artwork',
      'Warm rust ground with cream and olive marks',
      'Designed to layer over the Olive modal cap',
    ],
    specs: [
      ['Fabric', 'Chiffon'],
      ['Weight', '95 gsm'],
      ['Dimensions', '190 × 75 cm'],
      ['Care', 'Hand wash cool, line dry (demo)'],
    ],
  },
  {
    slug: 'chiffon-hijab-midnight-bloom',
    name: 'Chiffon Hijab — Midnight Bloom',
    collection: 'printed-chiffon',
    colour: 'Midnight bloom',
    price: 26,
    badge: 'Limited',
    art: ['art/print-bloom-1.jpg', 'art/print-bloom-2.jpg', 'art/print-bloom-3.jpg'],
    summary: 'Pale florals on a deep plum ground, for evenings that run long.',
    description:
      'The darkest print in the demo collection. A deep plum ground with pale floral marks that catch light as the chiffon moves — the one to wear when the invitation says evening.',
    details: [
      'Deep plum ground with pale floral marks',
      'Sheer, fluid chiffon with movement',
      'Demo-only colourway, not a production commitment',
    ],
    specs: [
      ['Fabric', 'Chiffon'],
      ['Weight', '95 gsm'],
      ['Dimensions', '190 × 75 cm'],
      ['Care', 'Hand wash cool, line dry (demo)'],
    ],
  },
]

export const posts = [
  {
    slug: 'choosing-a-fabric-that-holds-its-drape',
    title: 'How to choose a hijab fabric that actually holds its drape',
    date: '2026-10-14',
    readingTime: '5 min read',
    category: 'Fabric notes',
    art: 'art/journal-drape.jpg',
    excerpt:
      'Modal, jersey and chiffon behave completely differently on the head. A short demo guide to picking a base fabric before you pick a colour.',
    sections: [
      {
        heading: 'Start with behaviour, not colour',
        body: [
          'Most people choose a hijab by colour and only discover the fabric problem later: it slips, it clings, it needs three pins, or it photographs with a shine that makes it look synthetic. In this demo guide we work the other way around — behaviour first, colour second.',
          'A fabric is doing three jobs at once: holding a shape, staying where it is put, and reading as the texture you intended in daylight. Once you know which of those three matters most to you, the choice between a weightless modal, a stretch jersey and a sheer chiffon almost makes itself.',
        ],
      },
      {
        heading: 'Modal: the quiet default',
        body: [
          'A modal blend is the closest thing to a universal base. It is light, it falls straight, and it does not announce itself in a photograph. The trade-off in our demo notes is grip: a modal wrap usually needs a pin or a well-placed fold to stay put through a long day.',
          'Choose modal when you want the fabric to disappear and let the rest of the outfit do the talking — a tailored coat, a plain abaya, a knit dress.',
        ],
      },
      {
        heading: 'Jersey: engineered to stay put',
        body: [
          'Jersey is a knit, and knit means stretch and recovery. That recovery is what lets a wrap hold without pins: the fabric pulls gently back against itself instead of sliding. The cost is weight — a good jersey is denser than modal, and that density is visible at the shoulder.',
          'This is the fabric for travel, for long working days, and for anyone who re-ties their hijab four times before lunch.',
        ],
      },
      {
        heading: 'Chiffon: movement with a cost',
        body: [
          'Chiffon is chosen for movement. It moves independently of the body, which is exactly what makes it feel celebratory and exactly what makes it difficult to style. It is sheer, so it layers, and it is light, so it drifts.',
          'The practical rule from our demo styling notes: always pair chiffon with a solid under-cap in the same temperature family. Sheer over sheer is a photograph, not an outfit.',
        ],
      },
      {
        heading: 'A simple way to decide',
        body: [
          'If you want one hijab that works with everything, start with a mid-weight modal in a warm neutral. If you want one that never moves, choose jersey. If you are dressing for an occasion, choose chiffon and plan the layer underneath.',
          'Everything else — the print, the finish, the hem — is a detail you can change later without changing how the fabric behaves.',
        ],
      },
    ],
  },
  {
    slug: 'building-a-three-colour-capsule',
    title: 'Building a three-colour capsule that covers nine outfits',
    date: '2026-11-02',
    readingTime: '4 min read',
    category: 'Wardrobe',
    art: 'art/journal-capsule.jpg',
    excerpt:
      'Three hijabs, nine combinations, no decision fatigue in the morning. A demo framework for a small, working colour set.',
    sections: [
      {
        heading: 'Why three is the number',
        body: [
          'Two colours is a rotation; three is a system. With three hijabs in the right relationship to each other, you get nine pairings, and at least six of them will look deliberate rather than accidental.',
          'The demo formula below is deliberately boring: one deep, one warm neutral, one cool grey. It is not fashionable, which is exactly why it works every morning.',
        ],
      },
      {
        heading: 'The deep anchor',
        body: [
          'Start with the darkest colour you actually wear — for most people a near-black or a deep brown. This is the hijab that makes a light outfit look intentional and hides a rushed morning.',
          'Ink and Espresso in this demo catalogue both play this role; pick the one that matches the temperature of the rest of your wardrobe.',
        ],
      },
      {
        heading: 'The warm neutral',
        body: [
          'The second colour should be close to your skin tone but a step warmer. Sandstone does this here: it softens black, warms grey, and looks considered next to cream.',
          'This is the colour that does the most work in photographs, because it keeps the face from going flat against a dark outfit.',
        ],
      },
      {
        heading: 'The cool third',
        body: [
          'The third colour exists to break the warmth. A cool grey or a muted olive stops the capsule from turning into a single beige note, and it is the one you reach for when the rest of the outfit is already warm.',
          'Storm and Olive both fill this slot in the demo line — grey for city dressing, olive for anything outdoors.',
        ],
      },
      {
        heading: 'The nine pairings',
        body: [
          'Worn alone, each hijab carries three outfits: with a light bottom, a dark bottom, and a dress. Three hijabs, three outfit shapes, nine results. Nothing in the capsule needs to match anything else exactly — the colours only need to be in the same family.',
          'The point of a capsule is not restraint for its own sake. It is that a small set of decisions, made once, removes a hundred small ones later.',
        ],
      },
    ],
  },
]

export const faqs = [
  {
    group: 'This demo',
    items: [
      {
        q: 'Is this a real shop?',
        a: 'No. SABĀH Studio is a demonstration catalogue built as a design reference. The brand, products, prices, copy and imagery are placeholder content, and no order, payment or enquiry is processed anywhere on this site.',
      },
      {
        q: 'Can I reuse the layout for my own project?',
        a: 'The structure is generic e-commerce composition — hero, collection overview, product detail, journal and FAQ. The artwork in /public/art is generated by a script included in this repository, so it can be regenerated with different palettes instead of copied.',
      },
    ],
  },
  {
    group: 'Product & fabric',
    items: [
      {
        q: 'How do the three fabrics differ in practice?',
        a: 'Modal is the lightest and falls straight with a little help from a pin. Jersey is denser, stretches four ways and holds a wrap without pins. Chiffon is sheer and fluid, and layers over a solid cap. Each collection page repeats the relevant spec table.',
      },
      {
        q: 'Are the dimensions the same across collections?',
        a: 'In this demo, modal is listed at 180 × 80 cm, jersey at 175 × 75 cm and chiffon at 190 × 75 cm. Real product dimensions would be confirmed per production run.',
      },
      {
        q: 'Why are there only three products per collection?',
        a: 'The catalogue is intentionally small: three collections, three products each, so that every page can be reviewed quickly. It is a demo of structure, not of merchandising depth.',
      },
    ],
  },
  {
    group: 'Samples & wholesale (demo flow)',
    items: [
      {
        q: 'How would a sample request work?',
        a: 'On any product page, the “Request a sample” button opens a short demo form with quantity, colour and notes. Submitting it shows a confirmation panel only — nothing is sent, stored or charged.',
      },
      {
        q: 'Is there a minimum order quantity?',
        a: 'A placeholder MOQ of 50 pieces per colour is used throughout the demo copy, purely so the wholesale layout has something realistic to display. It is not a commercial offer.',
      },
      {
        q: 'Do the WhatsApp links work?',
        a: 'The floating contact widget and the product CTAs point at a placeholder wa.me number (10000000000). They are wired for layout review and will open WhatsApp, but no one is on the other end.',
      },
    ],
  },
  {
    group: 'Technical',
    items: [
      {
        q: 'How is the site built?',
        a: 'A small Vite + React single-page app with hash-based routing, so it can be hosted on GitHub Pages without server rewrites. Styling is plain CSS with custom properties; there is no UI framework.',
      },
      {
        q: 'Where do the images come from?',
        a: 'Every image is a locally generated SVG in public/art, produced by scripts/generate-art.mjs from gradient, noise and curve primitives. No third-party photography or licensed artwork is included.',
      },
    ],
  },
]

export const helpCards = [
  {
    title: 'Fabric, explained',
    body: 'Modal, jersey and chiffon compared by weight, grip and drape in one short table.',
    link: '#/journal/choosing-a-fabric-that-holds-its-drape',
    cta: 'Read the note',
  },
  {
    title: 'Sample requests',
    body: 'How the demo sample form is structured, from colour selection to confirmation.',
    link: '#/faq',
    cta: 'See the FAQ',
  },
  {
    title: 'Three-colour capsule',
    body: 'A small framework for a wardrobe that needs fewer morning decisions.',
    link: '#/journal/building-a-three-colour-capsule',
    cta: 'Read the guide',
  },
]

export const getCollection = (slug) => collections.find((c) => c.slug === slug)
export const getProduct = (slug) => products.find((p) => p.slug === slug)
export const getPost = (slug) => posts.find((p) => p.slug === slug)
export const productsIn = (collectionSlug) => products.filter((p) => p.collection === collectionSlug)
export const relatedTo = (product) =>
  products.filter((p) => p.collection === product.collection && p.slug !== product.slug).slice(0, 3)
