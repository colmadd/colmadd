import { useEffect, useMemo, useState } from "react"
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react"

import { openBooking } from "@/components/booking-form"
import { MobilePartnerBand } from "@/components/mobile-partner"
import { Socials } from "@/components/socials"
import { TestimonialCarousel } from "@/components/ui/testimonial-carousel"
import { SITE } from "@/config/site"
import { navigate } from "@/lib/router"
import { useSiteContent, type SiteContent } from "@/lib/site-content"
import "./showcase.css"

function heroBrandMotto(eyebrow: string) {
  const raw = eyebrow.trim()
  const parts = raw.split(/\s*[·\-–—|]\s*/).map((p) => p.trim()).filter(Boolean)
  if (parts.length >= 2) return { brand: parts[0], motto: parts.slice(1).join(" · ") }
  return { brand: raw || SITE.name, motto: SITE.tagline }
}

function FaqSection({
  eyebrow,
  title,
  lead,
  items,
}: {
  eyebrow: string
  title: string
  lead: string
  items: SiteContent["faq"]["items"]
}) {
  const [open, setOpen] = useState(0)
  const list = items.filter((item) => item.question?.trim() && item.answer?.trim())
  if (!list.length) return null

  return (
    <section className="faq" id="faq" aria-label="Frequently asked questions">
      <div className="faq-inner">
        <div className="faq-head">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          {lead ? <p className="faq-lead">{lead}</p> : null}
        </div>
        <div className="faq-list">
          {list.map((item, i) => {
            const isOpen = open === i
            const panelId = `faq-panel-${i}`
            const buttonId = `faq-button-${i}`
            return (
              <div key={`${item.question}-${i}`} className={`faq-item${isOpen ? " is-open" : ""}`}>
                <button
                  type="button"
                  id={buttonId}
                  className="faq-question"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span>{item.question}</span>
                  <ChevronDown size={18} strokeWidth={2.2} aria-hidden="true" />
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq-answer"
                  hidden={!isOpen}
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default function Showcase() {
  const site = useSiteContent()
  const { brand, motto } = heroBrandMotto(site.hero.eyebrow)
  const serviceCards = site.homeServices.cards ?? []
  const faqItems = site.faq?.items ?? []
  const carouselItems = useMemo(
    () =>
      (site.testimonials?.items ?? [])
        .filter((t) => t.name?.trim() && t.text?.trim())
        .map((t) => ({
          quote: t.text.trim(),
          name: t.name.trim(),
          role: Number(t.stars) > 0 ? `${Math.min(5, Number(t.stars))}★ · Colmad Auto customer` : "Colmad Auto customer",
        })),
    [site.testimonials?.items]
  )

  // Arriving from another page via /#services: scroll once rendered.
  useEffect(() => {
    const id = location.hash.slice(1)
    if (!id) return
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView(), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <main className="hero">
        <picture>
          <source media="(max-width: 860px)" srcSet="/about/hero-mobile.jpg" />
          <img
            className="hero-bg"
            src="/about/hero.webp"
            alt="Colmad Auto team working on a white BMW in the workshop"
            width={1600}
            height={1067}
            fetchPriority="high"
          />
        </picture>
        <div className="hero-scrim" aria-hidden="true" />

        <section className="copy">
          <h1 className="hero-brand">{brand}</h1>
          {motto ? <p className="hero-motto">{motto}</p> : null}
          <p className="hero-tagline">
            <span>{site.hero.line1}</span>
            <span>{site.hero.line2}</span>
            <span className="is-soft">{site.hero.line3}</span>
          </p>
          <p className="lead">{site.hero.lead}</p>
          <div className="actions">
            <button type="button" className="btn hero-solid" onClick={() => navigate("/services")}>
              {site.hero.primaryCta}
            </button>
            <button
              type="button"
              className="btn hero-ghost"
              onClick={() => window.dispatchEvent(new Event("open-chat"))}
            >
              {site.hero.secondaryCta}
            </button>
          </div>
          <div className="socials">
            <p className="socials-label">Follow &amp; message us</p>
            <Socials />
          </div>
        </section>
      </main>

      <section className="services" id="services" aria-label="Services Offered">
        <div className="services-bg" aria-hidden="true">
          <img
            src="/gallery/gallery-05.webp"
            alt=""
            width={1600}
            height={900}
            loading="lazy"
          />
        </div>
        <div className="services-inner">
          <div className="services-head">
            <p className="eyebrow">{site.homeServices.eyebrow}</p>
            <h2>{site.homeServices.title}</h2>
          </div>
          <div className="services-grid">
            {serviceCards.map((s) => (
              <article key={s.title} className={`service-card accent-${s.accent || "mint"}`}>
                <div className="service-media">
                  <img src={s.img} alt="" width={800} height={600} loading="lazy" />
                  <span className="service-badge">{s.cat}</span>
                  <button
                    type="button"
                    className="service-go"
                    aria-label={`Book ${s.title}`}
                    onClick={() => openBooking(s.title)}
                  >
                    <ArrowUpRight size={20} strokeWidth={2.2} aria-hidden="true" />
                  </button>
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul className="service-tags">
                  {(s.tags ?? []).map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about" id="about" aria-label="About Us">
        <div className="about-inner">
          <div className="about-photo">
            <img
              src="/about/team.webp"
              alt="The Colmad Auto team in the workshop"
              width={1200}
              height={900}
              loading="lazy"
            />
          </div>
          <div className="about-copy">
            <p className="about-eyebrow">{site.about.eyebrow}</p>
            <h2>{site.about.title}</h2>
            <p>{site.about.p1}</p>
            <p>{site.about.p2}</p>
            <div className="about-actions">
              <button
                type="button"
                className="btn primary"
                onClick={() => window.dispatchEvent(new Event("open-chat"))}
              >
                Chat With Us
              </button>
              <button type="button" className="btn about-ghost" onClick={() => navigate("/contact")}>
                Contact
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <MobilePartnerBand />

      {carouselItems.length > 0 ? (
        <section className="testimonials" id="testimonials" aria-label="Testimonials">
          <div className="testimonials-inner">
            <div className="testimonials-head">
              <p className="eyebrow">{site.testimonials.eyebrow}</p>
              <h2>{site.testimonials.title}</h2>
            </div>
            <TestimonialCarousel
              className="mx-auto w-full max-w-2xl"
              interval={4500}
              label={site.testimonials.title || "Customer testimonials"}
              items={carouselItems}
            />
          </div>
        </section>
      ) : null}

      <section className="cta-band" id="book" aria-label="Book a service">
        <div className="cta-band-inner">
          <img
            className="cta-band-bg"
            src="/gallery/gallery-10.webp"
            alt=""
            width={1600}
            height={900}
            loading="lazy"
          />
          <div className="cta-band-copy">
            <p className="cta-band-eyebrow">{site.cta.eyebrow}</p>
            <h2>
              {site.cta.titleBefore}{" "}
              <strong>{site.cta.titleStrong}</strong>
            </h2>
            <p className="cta-band-lead">{site.cta.lead}</p>
            <div className="cta-band-actions">
              <button type="button" className="btn cta-band-ghost" onClick={() => navigate("/services")}>
                Our Services
              </button>
              <button
                type="button"
                className="btn cta-band-primary"
                onClick={() => openBooking()}
              >
                Book now
              </button>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        eyebrow={site.faq.eyebrow}
        title={site.faq.title}
        lead={site.faq.lead}
        items={faqItems}
      />
    </>
  )
}
