import {
  ClipboardList,
  Clock,
  Cog,
  Disc3,
  Gauge,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Settings2,
  ShieldCheck,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react"

import { ChatWidget } from "@/components/chat-widget"
import { BrandIcon, brandColor, Socials } from "@/components/socials"
import { BRANDS, SERVICES, SITE } from "@/config/site"
import { socialsFromSite, useSiteContent } from "@/lib/site-content"

const SERVICE_ICONS: Record<(typeof SERVICES)[number]["icon"], LucideIcon> = {
  cog: Cog,
  scan: Gauge,
  wrench: Wrench,
  gearbox: Settings2,
  brake: Disc3,
  zap: Zap,
}

const NAV = [
  { href: "#services", label: "Services" },
  { href: "#brands", label: "Brands" },
  { href: "#how", label: "How it works" },
  { href: "#contact", label: "Contact" },
]

const openChat = () => window.dispatchEvent(new Event("open-chat"))

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-full border border-slate-900/20 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-slate-500">{text}</p>}
    </div>
  )
}

export default function Home() {
  const site = useSiteContent()
  const socials = socialsFromSite(site)
  const d = site.contactDetails
  const whatsapp = socials.find((s) => s.id === "whatsapp")?.href

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-900/10 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <a href="#" aria-label={`${SITE.name} — home`}>
            <img src="/logo.webp" alt={`${SITE.name} — ${SITE.tagline}`} width={120} height={48} className="h-11 w-auto" />
          </a>
          <nav aria-label="Main" className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="transition hover:text-slate-900">
                {n.label}
              </a>
            ))}
          </nav>
          <button type="button" onClick={openChat} className={`${btnPrimary} !px-5 !py-2.5`}>
            <MessageCircle size={16} aria-hidden="true" />
            Chat with us
          </button>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="bg-[radial-gradient(60%_80%_at_80%_20%,#eef2f7_0%,transparent_70%)]">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.2fr_1fr] md:py-24">
            <div>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                <ShieldCheck size={14} aria-hidden="true" />
                {SITE.tagline}
              </p>
              <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Expert care for your <span className="text-blue-600">German car.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg text-slate-500">
                {SITE.name} is a specialist workshop for engines, diagnostics and servicing. Tell us what&rsquo;s
                wrong and our team will get back to you with everything we need to help.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" onClick={openChat} className={btnPrimary}>
                  <MessageCircle size={18} aria-hidden="true" />
                  Describe your problem
                </button>
                {whatsapp && (
                  <button type="button" onClick={() => window.dispatchEvent(new Event("open-whatsapp"))} className={btnGhost}>
                    <BrandIcon id="whatsapp" className="size-[18px] text-[#25D366]" />
                    WhatsApp us
                  </button>
                )}
              </div>
              <div className="mt-8 flex items-center gap-4">
                <span className="text-sm text-slate-500">Follow &amp; message us</span>
                <Socials />
              </div>
            </div>

            <div className="mx-auto w-full max-w-sm">
              <div className="grid aspect-square place-items-center rounded-3xl border border-slate-900/10 bg-white p-8 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.35)]">
                <img
                  src="/logo.webp"
                  alt=""
                  width={480}
                  height={480}
                  fetchPriority="high"
                  className="max-h-full w-full object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <SectionTitle
            eyebrow="What we do"
            title="Workshop services"
            text="Honest diagnosis and quality work, done by people who know these engines."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => {
              const Icon = SERVICE_ICONS[s.icon]
              return (
                <li
                  key={s.title}
                  className="rounded-2xl border border-slate-900/10 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <span className="mb-4 grid size-11 place-items-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="font-semibold text-slate-900">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{s.text}</p>
                </li>
              )
            })}
          </ul>
        </section>

        {/* Brands */}
        <section id="brands" className="border-y border-slate-900/10 bg-slate-50">
          <div className="mx-auto max-w-6xl px-5 py-14">
            <SectionTitle eyebrow="Brands" title="German makes we specialise in" />
            <ul className="flex flex-wrap justify-center gap-3">
              {BRANDS.map((b) => (
                <li
                  key={b}
                  className="rounded-full border border-slate-900/10 bg-white px-5 py-2 text-sm font-semibold text-slate-700"
                >
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <SectionTitle
            eyebrow="Getting started"
            title="Get help in three steps"
            text="No phone tag. Tell us once and we take it from there."
          />
          <ol className="grid gap-4 md:grid-cols-3">
            {[
              {
                icon: MessageCircle,
                title: "Tell us what's wrong",
                text: "Use the chat assistant or WhatsApp — any time of day.",
              },
              {
                icon: ClipboardList,
                title: "We note your car details",
                text: "Make, model, year and the problem, so nothing gets lost.",
              },
              {
                icon: Phone,
                title: "Our team contacts you",
                text: "A real person picks it up with your full details in front of them.",
              },
            ].map((s, i) => (
              <li key={s.title} className="relative rounded-2xl border border-slate-900/10 bg-white p-6">
                <span className="absolute right-5 top-4 text-5xl font-extrabold text-slate-100" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="mb-4 grid size-11 place-items-center rounded-xl bg-slate-900 text-white">
                  <s.icon size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-slate-900 text-white">
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">Contact</p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Talk to Colmad Auto</h2>
              <p className="mt-3 text-slate-300">Pick whichever is easiest — we&rsquo;ll respond as soon as we can.</p>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <li>
                <button
                  type="button"
                  onClick={openChat}
                  className="flex h-full w-full items-center gap-3 rounded-2xl bg-blue-600 p-5 text-left transition hover:bg-blue-500"
                >
                  <MessageCircle size={22} aria-hidden="true" />
                  <span>
                    <span className="block font-semibold">Chat assistant</span>
                    <span className="block text-sm text-blue-100">Quick, 24/7</span>
                  </span>
                </button>
              </li>
              {socials.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-full items-center gap-3 rounded-2xl border border-white/15 bg-white/5 p-5 transition hover:bg-white/10"
                  >
                    <span
                      className="grid size-9 shrink-0 place-items-center rounded-full bg-white"
                      style={{ color: brandColor(s.id) }}
                    >
                      <BrandIcon id={s.id} className="size-[18px]" />
                    </span>
                    <span className="font-semibold">{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            {(d.phone || d.email || d.address || d.hours) && (
              <ul className="mx-auto mt-8 grid max-w-3xl gap-3 text-sm text-slate-200 sm:grid-cols-2">
                {d.phone && (
                  <li className="flex items-center gap-2">
                    <Phone size={16} aria-hidden="true" />
                    <a href={`tel:${d.phone.replace(/\s/g, "")}`} className="hover:underline">
                      {d.phone}
                    </a>
                  </li>
                )}
                {d.email && (
                  <li className="flex items-center gap-2">
                    <Mail size={16} aria-hidden="true" />
                    <a href={`mailto:${d.email}`} className="hover:underline">
                      {d.email}
                    </a>
                  </li>
                )}
                {d.address && (
                  <li className="flex items-center gap-2">
                    <MapPin size={16} aria-hidden="true" />
                    {d.address}
                  </li>
                )}
                {d.hours && (
                  <li className="flex items-center gap-2">
                    <Clock size={16} aria-hidden="true" />
                    {d.hours}
                  </li>
                )}
              </ul>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-900/10 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-6 text-sm text-slate-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SITE.name} &middot; {SITE.tagline}
          </p>
          <div className="flex items-center gap-4">
            <a href="/" className="hover:text-slate-900">
              Home
            </a>
            <Socials />
          </div>
        </div>
      </footer>

      <ChatWidget />
    </>
  )
}
