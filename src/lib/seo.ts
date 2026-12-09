/** Heavy SEO for Colmad Auto — titles, meta, OG, canonical, JSON-LD per route. */

export const SITE_ORIGIN = "https://www.colmadauto.co.za"
export const SITE_NAME = "Colmad Auto"
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/logo.webp`

export type SeoPage = {
  path: string
  title: string
  description: string
  keywords: string
  sitelinkLabel: string
  sitelinkDescription: string
}

/** Public pages Google should treat as sitelinks. */
export const SEO_PAGES: SeoPage[] = [
  {
    path: "/",
    title: "Colmad Auto | German Engines Specialists Cape Town | BMW Mercedes Audi Service",
    description:
      "Colmad Auto — Cape Town German car specialists. BMW, Mercedes-Benz, Audi, VW, Porsche & Mini engine repair, diagnostics, brakes, suspension and full servicing. Book online, WhatsApp or call 084 419 5749.",
    keywords:
      "Colmad Auto, German engines Cape Town, BMW service Cape Town, Mercedes specialist, Audi workshop, VW repair, Porsche service, German car mechanic Killarney Gardens, engine rebuild, car diagnostics Cape Town",
    sitelinkLabel: "Home",
    sitelinkDescription: "German engines specialists — BMW, Mercedes, Audi servicing & repairs in Cape Town.",
  },
  {
    path: "/services",
    title: "Car Services Cape Town | Engine Repair, Diagnostics & Servicing | Colmad Auto",
    description:
      "Workshop services for German cars: minor & major service, computer diagnostics, engine repair & rebuilds, gearbox, brakes, suspension and electrical faults. Mobile partner Home Drive Mechanics across Western Cape.",
    keywords:
      "BMW service Cape Town, Mercedes service, car diagnostics, engine repair Cape Town, brake repair, suspension, gearbox repair, German car servicing, mobile mechanic Western Cape",
    sitelinkLabel: "Services",
    sitelinkDescription: "Engine repair, diagnostics, servicing, brakes & suspension for German cars.",
  },
  {
    path: "/gallery",
    title: "Workshop Gallery | Real BMW Mercedes Audi Repairs | Colmad Auto Cape Town",
    description:
      "See real work from Colmad Auto — German engines, services and repairs in our Cape Town workshop. Browse the heritage gallery of cars we have looked after.",
    keywords:
      "Colmad Auto gallery, BMW workshop photos, Mercedes repair Cape Town, German car garage, workshop before after",
    sitelinkLabel: "Gallery",
    sitelinkDescription: "Photos of real cars and repairs from the Colmad Auto workshop.",
  },
  {
    path: "/status",
    title: "Check Car Status Online | Track Your Job | Colmad Auto Cape Town",
    description:
      "Track your car while it is in the Colmad Auto workshop. Enter the phone number you booked with to see progress, notes, photos and when your vehicle is ready for collection.",
    keywords:
      "check car status, track car repair, workshop job status Cape Town, Colmad Auto status, vehicle progress tracker",
    sitelinkLabel: "Check Car Status",
    sitelinkDescription: "Track your car’s workshop progress online with your booking phone number.",
  },
  {
    path: "/contact",
    title: "Contact Colmad Auto Cape Town | Book Service WhatsApp Call | German Car Workshop",
    description:
      "Contact Colmad Auto for quotes and bookings. WhatsApp 078 221 6944, call 084 419 5749, or use the website chat. Find us on Google Maps — German engines specialists in Cape Town.",
    keywords:
      "contact Colmad Auto, book car service Cape Town, WhatsApp mechanic, German car workshop contact, BMW Mercedes booking",
    sitelinkLabel: "Contact",
    sitelinkDescription: "WhatsApp, call or chat to book a service or get a quote.",
  },
]

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I book a service at Colmad Auto?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Use Book now on the website, send a WhatsApp to 078 221 6944, or call 084 419 5749. Share your car brand, model and what it needs — we will confirm a drop-off slot.",
      },
    },
    {
      "@type": "Question",
      name: "Which cars does Colmad Auto work on?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We specialise in German engines: BMW, Mercedes-Benz, Audi, Volkswagen, Porsche and Mini. Ask us if you drive something else — we will let you know honestly.",
      },
    },
    {
      "@type": "Question",
      name: "Can I track my car while it is in the workshop?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Use Check Car Status on colmadauto.co.za with the phone number you booked with to see progress, notes and when it is ready for collection.",
      },
    },
    {
      "@type": "Question",
      name: "Where is Colmad Auto based?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Colmad Auto is a German engines specialist workshop serving Cape Town and the Western Cape. Find directions and hours on our Google Business profile, or contact us for drop-off details.",
      },
    },
  ],
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute("content", content)
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement("link")
    el.setAttribute("rel", rel)
    document.head.appendChild(el)
  }
  el.setAttribute("href", href)
}

function upsertJsonLd(id: string, data: unknown) {
  let el = document.getElementById(id) as HTMLScriptElement | null
  if (!el) {
    el = document.createElement("script")
    el.type = "application/ld+json"
    el.id = id
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

function pageForPath(path: string): SeoPage {
  const clean = path === "" || path === "/showcase" || path === "/home" ? "/" : path
  return SEO_PAGES.find((p) => p.path === clean) ?? SEO_PAGES[0]
}

function breadcrumbSchema(page: SeoPage) {
  const items =
    page.path === "/"
      ? [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_ORIGIN + "/" }]
      : [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_ORIGIN + "/" },
          {
            "@type": "ListItem",
            position: 2,
            name: page.sitelinkLabel,
            item: SITE_ORIGIN + page.path,
          },
        ]
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  }
}

function navigationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Colmad Auto site pages",
    itemListElement: SEO_PAGES.filter((p) => p.path !== "/").map((p, i) => ({
      "@type": "SiteNavigationElement",
      position: i + 1,
      name: p.sitelinkLabel,
      description: p.sitelinkDescription,
      url: SITE_ORIGIN + p.path,
    })),
  }
}

function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["AutoRepair", "AutomotiveBusiness", "LocalBusiness"],
    "@id": `${SITE_ORIGIN}/#business`,
    name: "Colmad Auto",
    alternateName: ["Colmad Auto Cape Town", "Colmad German Engines"],
    description:
      "German Engines Specialists in Cape Town. BMW, Mercedes-Benz, Audi, Volkswagen, Porsche and Mini — engine repair, diagnostics, servicing, brakes and suspension.",
    url: SITE_ORIGIN + "/",
    image: [DEFAULT_OG_IMAGE, `${SITE_ORIGIN}/logo.png`],
    logo: DEFAULT_OG_IMAGE,
    telephone: "+27844195749",
    email: undefined,
    priceRange: "$$",
    currenciesAccepted: "ZAR",
    paymentAccepted: "Cash, EFT, Card",
    areaServed: [
      { "@type": "City", name: "Cape Town" },
      { "@type": "AdministrativeArea", name: "Western Cape" },
    ],
    knowsAbout: [
      "BMW service",
      "Mercedes-Benz repair",
      "Audi diagnostics",
      "Volkswagen servicing",
      "Porsche maintenance",
      "German engine rebuilds",
      "Brake and suspension repair",
    ],
    sameAs: [
      "https://www.facebook.com/colmadauto/",
      "https://www.instagram.com/colmad_auto_/",
      "https://share.google/ixm0k3wqa5QxnUq17",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+27844195749",
        contactType: "customer service",
        areaServed: "ZA",
        availableLanguage: ["en", "af"],
      },
      {
        "@type": "ContactPoint",
        telephone: "+27782216944",
        contactType: "reservations",
        areaServed: "ZA",
        availableLanguage: ["en"],
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Workshop services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Engine repair & rebuilds" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Computer diagnostics" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Minor & major servicing" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Brakes & suspension" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Gearbox & transmission" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Electrical fault finding" } },
      ],
    },
  }
}

function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_ORIGIN}/#website`,
    name: "Colmad Auto",
    url: SITE_ORIGIN + "/",
    description: "German Engines Specialists — Cape Town workshop for BMW, Mercedes-Benz, Audi and more.",
    publisher: { "@id": `${SITE_ORIGIN}/#business` },
    inLanguage: "en-ZA",
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_ORIGIN}/status`,
      "query-input": "required name=search_term_string",
    },
  }
}

/** Apply full SEO package for the current client route. */
export function applySeo(path: string) {
  const page = pageForPath(path)
  const url = SITE_ORIGIN + (page.path === "/" ? "/" : page.path)

  document.title = page.title
  document.documentElement.lang = "en-ZA"

  upsertMeta("name", "description", page.description)
  upsertMeta("name", "keywords", page.keywords)
  upsertMeta("name", "author", "Colmad Auto")
  upsertMeta("name", "robots", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1")
  upsertMeta("name", "googlebot", "index, follow")
  upsertMeta("name", "geo.region", "ZA-WC")
  upsertMeta("name", "geo.placename", "Cape Town")
  upsertMeta("name", "theme-color", "#010180")

  upsertMeta("property", "og:type", page.path === "/" ? "website" : "article")
  upsertMeta("property", "og:site_name", SITE_NAME)
  upsertMeta("property", "og:locale", "en_ZA")
  upsertMeta("property", "og:title", page.title)
  upsertMeta("property", "og:description", page.description)
  upsertMeta("property", "og:url", url)
  upsertMeta("property", "og:image", DEFAULT_OG_IMAGE)
  upsertMeta("property", "og:image:alt", "Colmad Auto — German Engines Specialists")

  upsertMeta("name", "twitter:card", "summary_large_image")
  upsertMeta("name", "twitter:title", page.title)
  upsertMeta("name", "twitter:description", page.description)
  upsertMeta("name", "twitter:image", DEFAULT_OG_IMAGE)

  upsertLink("canonical", url)
  upsertLink("alternate", url)

  upsertJsonLd("seo-ld-business", businessSchema())
  upsertJsonLd("seo-ld-website", websiteSchema())
  upsertJsonLd("seo-ld-nav", navigationSchema())
  upsertJsonLd("seo-ld-breadcrumb", breadcrumbSchema(page))
  if (page.path === "/" || page.path === "/services" || page.path === "/contact") {
    upsertJsonLd("seo-ld-faq", FAQ_SCHEMA)
  }
}
