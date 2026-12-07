import { useEffect } from "react"
import {
  ArrowRight,
  Car,
  ClipboardCheck,
  Cog,
  Disc3,
  ExternalLink,
  Fan,
  Gauge,
  Handshake,
  MessageCircle,
  Paintbrush,
  Phone,
  ScanLine,
  Search,
  Settings2,
  ShieldCheck,
  Snowflake,
  Truck,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react"

import { openBooking } from "@/components/booking-form"
import { CarBrandLogos } from "@/components/car-brand-logos"
import { BRANDS, MOBILE_PARTNER, SITE } from "@/config/site"
import { BOOKING_WAYS, MOBILE_SERVICE_OFFERS } from "@/config/mobile-services"
import { navigate } from "@/lib/router"
import { useSiteContent } from "@/lib/site-content"

const ICONS: Record<string, LucideIcon> = {
  cog: Cog,
  scan: ScanLine,
  wrench: Wrench,
  gearbox: Settings2,
  brake: Disc3,
  zap: Zap,
  gauge: Gauge,
  shield: ShieldCheck,
  clipboard: ClipboardCheck,
  fan: Fan,
  snow: Snowflake,
  clutch: Car,
  align: Gauge,
  inspect: Search,
  paint: Paintbrush,
  truck: Truck,
  phone: Phone,
}

const WAY_ICONS: Record<string, LucideIcon> = {
  mobile: Car,
  workshop: Wrench,
  fetch: Truck,
}

export default function ServicesPage() {
  const site = useSiteContent()
  const page = site.servicesPage
  const p = MOBILE_PARTNER

  useEffect(() => {
    document.title = "Services — Colmad Auto"
  }, [])

  const openChat = () => window.dispatchEvent(new Event("open-chat"))
  const waHref = `https://wa.me/${p.whatsapp}?text=${encodeURIComponent(
    `Hi Home Drive Mechanics — I'd like to book via Colmad Auto. My area / car / issue: `
  )}`

  return (
    <div className="min-h-dvh bg-white text-slate-900">
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden px-4 pt-28 pb-12 sm:px-6 sm:pt-36 sm:pb-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#ececff] via-white to-transparent"
          />
          <div className="relative mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#010180] uppercase">{page.eyebrow}</p>
            <h1 className="mt-2 text-[2rem] font-extrabold tracking-[-0.04em] text-slate-900 sm:text-5xl">
              {page.title}
            </h1>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
              Workshop specialists at Colmad Auto · mobile service with {p.name}. Book the option that suits you.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => openBooking()}
                className="inline-flex items-center gap-2 rounded-full bg-[#010180] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#010180]/20 transition hover:bg-[#010166]"
              >
                <MessageCircle size={16} aria-hidden="true" />
                {page.primaryCta}
              </button>
              <button
                type="button"
                onClick={() => navigate("/status")}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50"
              >
                {page.secondaryCta}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* 3 ways */}
        <section className="border-y border-slate-100 bg-slate-50/80 px-4 py-12 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#010180] uppercase">Your options</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">
                Three ways to get serviced
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
                Mobile, workshop drop-off, or fetch &amp; return — pick what works for your schedule.
              </p>
            </div>
            <ul className="mt-8 grid gap-3 md:grid-cols-3">
              {BOOKING_WAYS.map((way) => {
                const Icon = WAY_ICONS[way.id] ?? Car
                return (
                  <li
                    key={way.id}
                    className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm"
                  >
                    <span className="grid size-11 place-items-center rounded-xl bg-[#ececff] text-[#010180]">
                      <Icon size={20} aria-hidden />
                    </span>
                    <h3 className="mt-3.5 text-base font-bold tracking-tight">{way.title}</h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{way.text}</p>
                    <p className="mt-3 text-xs font-semibold text-[#010180]">{way.meta}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        {/* Workshop services */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#010180] uppercase">Workshop</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">
              Colmad Auto — Killarney Gardens
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
              German engines specialists for BMW, Mercedes-Benz, Audi, VW and Mini — honest diagnosis and work done properly.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {page.items.map(({ icon, title, text }) => {
              const Icon = ICONS[icon] ?? Wrench
              return (
                <li
                  key={title}
                  className="group flex flex-col rounded-2xl border border-slate-200/90 bg-slate-50/60 p-5 transition hover:border-[#010180]/25 hover:bg-white hover:shadow-sm"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-white text-[#010180] shadow-sm ring-1 ring-slate-200/80">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="mt-3.5 text-[1.05rem] font-bold tracking-[-0.02em] text-slate-900">{title}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{text}</p>
                  <button
                    type="button"
                    onClick={() => openBooking(title)}
                    className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#010180] transition hover:gap-2.5"
                  >
                    Book now
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </li>
              )
            })}
          </ul>
        </section>

        {/* Brands */}
        <section className="border-y border-slate-100 bg-slate-50 px-4 py-12 sm:px-6">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#010180] uppercase">{page.brandsEyebrow}</p>
            <CarBrandLogos brands={BRANDS} className="mt-6" />
            <p className="mt-6 text-sm text-slate-500">
              Free diagnostics on German cars at the Killarney Gardens workshop — no charge, no obligation.
            </p>
          </div>
        </section>

        {/* Mobile partner services */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-orange-700 uppercase">{p.role}</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">
                {p.name}
                <span className="font-semibold text-slate-500"> · {p.person}</span>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Mobile car maintenance across the Western Cape. Servicing, brakes, suspension, diagnostics and
                pre-trip checks — done where your car is parked.
              </p>
              <p className="mt-2 text-xs font-semibold text-slate-500">{p.area}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white"
              >
                WhatsApp {p.phone}
              </a>
              <a
                href={p.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#010180]"
              >
                {p.websiteLabel}
                <ExternalLink size={14} aria-hidden />
              </a>
            </div>
          </div>

          <p className="mb-4 rounded-xl border border-orange-200/80 bg-orange-50/80 px-4 py-3 text-sm text-orange-950">
            <strong className="font-semibold">Promo:</strong> FREE call-out on any service over R1,500. Standard zone
            fees apply for diagnostics, jump-starts &amp; minor jobs.
          </p>

          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {MOBILE_SERVICE_OFFERS.map((s) => {
              const Icon = ICONS[s.icon] ?? Wrench
              const isEmergency = "emergency" in s && s.emergency
              return (
                <li
                  key={s.title}
                  className={
                    isEmergency
                      ? "flex flex-col rounded-2xl border border-red-200 bg-red-50/50 p-5"
                      : "flex flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm"
                  }
                >
                  <span
                    className={
                      isEmergency
                        ? "grid size-11 place-items-center rounded-xl bg-white text-red-700 ring-1 ring-red-200"
                        : "grid size-11 place-items-center rounded-xl bg-[#ececff] text-[#010180]"
                    }
                  >
                    <Icon size={20} aria-hidden />
                  </span>
                  <h3 className="mt-3.5 text-base font-bold tracking-tight">{s.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600">{s.text}</p>
                  <p className="mt-3 text-sm font-bold text-[#010180]">{s.price}</p>
                  {isEmergency ? (
                    <a
                      href={`tel:${SITE.phone.replace(/\s+/g, "")}`}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-red-700"
                    >
                      <Phone size={14} aria-hidden />
                      Call 24/7 emergency
                    </a>
                  ) : (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#010180] transition hover:gap-2.5"
                    >
                      Book on WhatsApp
                      <ArrowRight size={14} aria-hidden />
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
        </section>

        {/* Why */}
        <section className="border-t border-slate-100 bg-slate-50 px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#010180] uppercase">{page.whyEyebrow}</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] sm:text-4xl">{page.whyTitle}</h2>
            </div>
            <ul className="mt-8 grid gap-3 md:grid-cols-3">
              {page.whyItems.map(({ icon, title, text }) => {
                const Icon = ICONS[icon] ?? ShieldCheck
                return (
                  <li key={title} className="rounded-2xl border border-slate-200/90 bg-white p-5">
                    <span className="grid size-11 place-items-center rounded-xl bg-[#ececff] text-[#010180]">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="mt-3.5 text-base font-bold tracking-[-0.02em]">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{text}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-16 sm:px-6 sm:pb-20">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 rounded-[1.75rem] bg-[#010180] px-6 py-11 text-center text-white sm:px-10">
            <Handshake size={28} className="text-white/80" aria-hidden="true" />
            <h2 className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">{page.ctaTitle}</h2>
            <p className="max-w-xl text-sm leading-relaxed text-blue-100 sm:text-base">{page.ctaLead}</p>
            <div className="mt-1 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={openChat}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#010180] transition hover:bg-blue-50"
              >
                <MessageCircle size={16} aria-hidden="true" />
                {page.ctaPrimary}
              </button>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                WhatsApp {p.name}
              </a>
              <button
                type="button"
                onClick={() => navigate("/contact")}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {page.ctaSecondary}
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
