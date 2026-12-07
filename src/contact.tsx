import { useEffect, useState, type FormEvent } from "react"
import {
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Clock,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react"

import { MobilePartnerContactCard } from "@/components/mobile-partner"
import { BrandIcon, brandColor } from "@/components/socials"
import { openWhatsAppGate } from "@/components/whatsapp-gate"
import { apiUrl } from "@/lib/api"
import { SITE, SOCIALS } from "@/config/site"
import { navigate } from "@/lib/router"
import { socialsFromSite, useSiteContent } from "@/lib/site-content"

const STEPS = [
  {
    icon: MessageCircle,
    title: "Tell us what's wrong",
    text: "Use the chat assistant or WhatsApp, any time of day.",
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
] as const

function formatWhatsAppDisplay(digits: string) {
  const d = digits.replace(/\D/g, "")
  if (d.startsWith("27") && d.length >= 11) {
    return `+${d.slice(0, 2)} ${d.slice(2, 4)} ${d.slice(4, 7)} ${d.slice(7)}`
  }
  if (d.length >= 10) return `+${d}`
  return digits
}

function mapsEmbedSrc(address: string, mapsUrl: string) {
  const placeMatch = mapsUrl.match(/google\.com\/maps\/place\/([^/]+)/i)
  if (placeMatch?.[1]) {
    return `https://maps.google.com/maps?q=${placeMatch[1]}&z=15&output=embed`
  }
  const q = address.trim() || `${SITE.name}`
  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=15&output=embed`
}

export default function ContactPage() {
  const site = useSiteContent()
  const socials = socialsFromSite(site)
  const d = site.contactDetails
  const whatsapp = (d.whatsappNumber || SITE.whatsappNumber).replace(/\D/g, "")
  const phone = d.phone.trim() || "084 419 5749"
  const phoneDigits = phone.replace(/\D/g, "")
  const phoneHref = phoneDigits
    ? `tel:+${phoneDigits.startsWith("27") ? phoneDigits : phoneDigits.startsWith("0") ? `27${phoneDigits.slice(1)}` : phoneDigits}`
    : undefined
  const email = d.email.trim()
  const address = d.address.trim() || "Find Colmad Auto on Google Maps — directions and hours on our listing."
  const hours = d.hours.trim()
  const mapsUrl =
    d.googleMapsUrl.trim() || SOCIALS.find((s) => s.id === "googlemaps")?.href || "https://maps.google.com"
  const embedSrc = mapsEmbedSrc(d.address, mapsUrl)

  const [name, setName] = useState("")
  const [formPhone, setFormPhone] = useState("")
  const [formEmail, setFormEmail] = useState("")
  const [formMessage, setFormMessage] = useState("")
  const [saving, setSaving] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    document.title = "Contact — Colmad Auto"
  }, [])

  const openChat = () => window.dispatchEvent(new Event("open-chat"))

  const submitContact = async (e: FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError("")
    try {
      const res = await fetch(apiUrl("/api/book"), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          phone: formPhone,
          email: formEmail,
          message: formMessage,
          service: "Contact enquiry",
        }),
      })
      const data = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) throw new Error(data.error || "Could not send your message.")
      setDone(true)
      setName("")
      setFormPhone("")
      setFormEmail("")
      setFormMessage("")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your message.")
    } finally {
      setSaving(false)
    }
  }

  const field =
    "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#010180] focus:ring-2 focus:ring-[#010180]/15"

  return (
    <div className="min-h-dvh bg-white text-slate-900">
      <main>
        <section className="relative overflow-hidden px-4 pt-32 pb-10 sm:px-6 sm:pt-40 sm:pb-12">
          <div className="relative mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-[0.18em] text-[#010180] uppercase">
              {site.contactPage.eyebrow}
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              {site.contactPage.title}
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">
              {site.contactPage.lead}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 pb-10 sm:px-6">
          <button
            type="button"
            onClick={openChat}
            className="group flex w-full items-center gap-4 rounded-3xl bg-[#010180] p-5 text-left text-white shadow-xl shadow-[#010180]/20 transition hover:-translate-y-0.5 hover:bg-blue-950 sm:p-6"
          >
            <span className="grid size-12 flex-none place-items-center rounded-2xl bg-white/15 sm:size-14">
              <MessageCircle size={24} aria-hidden="true" />
            </span>
            <span className="flex-1">
              <span className="block text-base font-bold sm:text-lg">Chat with our assistant</span>
              <span className="block text-sm text-blue-100">Quick answers and booking, available 24/7</span>
            </span>
            <ArrowUpRight
              size={22}
              className="flex-none transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>

          {socials.filter((s) => s.id !== "googlemaps").length > 0 && (
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {socials
                .filter((s) => s.id !== "googlemaps")
                .map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.id === "whatsapp" ? "#whatsapp" : s.href}
                      target={s.id === "whatsapp" ? undefined : "_blank"}
                      rel={s.id === "whatsapp" ? undefined : "noopener noreferrer"}
                      onClick={(e) => {
                        if (s.id !== "whatsapp") return
                        e.preventDefault()
                        openWhatsAppGate()
                      }}
                      className="group flex h-full items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <span
                        className="grid size-10 flex-none place-items-center rounded-xl bg-slate-50"
                        style={{ color: brandColor(s.id) }}
                      >
                        <BrandIcon id={s.id} className="size-5" />
                      </span>
                      <span className="flex-1 text-sm font-semibold">{s.label}</span>
                      <ArrowUpRight size={16} className="text-slate-400 group-hover:text-slate-700" aria-hidden="true" />
                    </a>
                  </li>
                ))}
            </ul>
          )}
        </section>

        {/* Contact form */}
        <section className="px-4 pb-14 sm:px-6" aria-label="Send a message">
          <div className="mx-auto max-w-5xl">
            <div className="mb-8 text-center">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#010180] uppercase">Write to us</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Send a message
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
                Leave your details and we will get back to you with clear next steps.
              </p>
            </div>

            <div className="mx-auto max-w-2xl rounded-[1.75rem] border border-slate-200/80 bg-slate-50/80 p-5 shadow-sm sm:p-8">
              {done ? (
                <div className="space-y-4 py-6 text-center">
                  <span className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="size-8" aria-hidden="true" />
                  </span>
                  <p className="text-lg font-bold tracking-tight text-slate-900">Message sent</p>
                  <p className="mx-auto max-w-sm text-sm leading-relaxed text-slate-600">
                    Thanks — our team will contact you shortly. You can also reach us on WhatsApp anytime.
                  </p>
                  <button
                    type="button"
                    onClick={() => setDone(false)}
                    className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={submitContact} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-left">
                      <span className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
                        Name
                      </span>
                      <input
                        required
                        name="name"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className={field}
                      />
                    </label>
                    <label className="block text-left">
                      <span className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
                        Phone
                      </span>
                      <input
                        required
                        type="tel"
                        name="phone"
                        inputMode="tel"
                        autoComplete="tel"
                        value={formPhone}
                        onChange={(e) => setFormPhone(e.target.value)}
                        placeholder="Phone number"
                        className={field}
                      />
                    </label>
                  </div>

                  <label className="block text-left">
                    <span className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
                      Email <span className="normal-case tracking-normal text-slate-400">(optional)</span>
                    </span>
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="you@email.com"
                      className={field}
                    />
                  </label>

                  <label className="block text-left">
                    <span className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
                      Message
                    </span>
                    <textarea
                      required
                      name="message"
                      rows={4}
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      placeholder="Tell us about your car or what you need…"
                      className={`${field} resize-y min-h-[7rem]`}
                    />
                  </label>

                  {error ? (
                    <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-800">
                      {error}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#010180] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#010180]/20 transition hover:bg-[#010166] disabled:opacity-70"
                  >
                    {saving ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                    {saving ? "Sending…" : "Send message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Map + details — same layout as reference */}
        <section className="px-4 pb-16 sm:px-6" aria-label="Workshop location">
          <div className="mx-auto max-w-5xl">
            <div className="mb-8 text-center">
              <p className="text-xs font-semibold tracking-[0.2em] text-slate-400 uppercase">Workshop</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Where to find us
              </h2>
            </div>

            <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm">
                <div className="relative aspect-[4/3] min-h-[280px] w-full sm:min-h-[340px] lg:aspect-auto lg:h-full lg:min-h-[420px]">
                  <iframe
                    title="Colmad Auto on Google Maps"
                    src={embedSrc}
                    className="absolute inset-0 h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/50 to-transparent p-4 pt-16">
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-[#010180] shadow-md transition hover:bg-slate-50"
                    >
                      Open in Maps
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center rounded-3xl border border-slate-200 bg-slate-50 px-6 py-8 sm:px-8 sm:py-10 lg:min-h-[420px]">
                <div className="space-y-7">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-slate-400 uppercase">Address</p>
                    <p className="mt-2 text-base font-semibold leading-relaxed text-slate-900">{address}</p>
                    {mapsUrl ? (
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#010180] hover:underline"
                      >
                        <MapPin size={14} aria-hidden="true" />
                        German Engines Specialists · Open listing
                      </a>
                    ) : null}
                  </div>

                  {email ? (
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.18em] text-slate-400 uppercase">Email</p>
                      <a
                        href={`mailto:${email}`}
                        className="mt-2 block text-base font-semibold text-slate-900 hover:text-[#010180]"
                      >
                        {email}
                      </a>
                    </div>
                  ) : null}

                  {phone ? (
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.18em] text-slate-400 uppercase">Phone · Calls</p>
                      {phoneHref ? (
                        <a
                          href={phoneHref}
                          className="mt-2 block text-base font-semibold text-slate-900 hover:text-[#010180]"
                        >
                          {phone}
                        </a>
                      ) : (
                        <p className="mt-2 text-base font-semibold text-slate-900">{phone}</p>
                      )}
                    </div>
                  ) : null}

                  {whatsapp ? (
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.18em] text-slate-400 uppercase">
                        WhatsApp · Quotes &amp; inquiries
                      </p>
                      <button
                        type="button"
                        onClick={openWhatsAppGate}
                        className="mt-2 block text-left text-base font-semibold text-slate-900 hover:text-[#010180]"
                      >
                        {formatWhatsAppDisplay(whatsapp)}
                      </button>
                      <button
                        type="button"
                        onClick={openWhatsAppGate}
                        className="mt-2 inline-flex text-sm font-semibold text-[#25D366] hover:underline"
                      >
                        Message on WhatsApp
                      </button>
                    </div>
                  ) : null}

                  {hours ? (
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.18em] text-slate-400 uppercase">Hours</p>
                      <p className="mt-2 flex items-start gap-2 text-base font-semibold text-slate-900">
                        <Clock size={16} className="mt-1 flex-none text-[#010180]" aria-hidden="true" />
                        {hours}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.18em] text-slate-400 uppercase">Hours</p>
                      <p className="mt-2 text-base font-semibold text-slate-900">Mon–Fri · by appointment</p>
                    </div>
                  )}
                </div>

                <p className="mt-10 flex items-center gap-2 text-xs font-medium text-slate-500">
                  <ShieldCheck size={14} className="text-[#010180]" aria-hidden="true" />
                  Honest diagnosis · Clear updates · Work done properly
                </p>

                <MobilePartnerContactCard />
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50 px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <p className="text-sm font-semibold tracking-[0.18em] text-[#010180] uppercase">Getting started</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Get help in three steps</h2>
              <p className="mt-3 text-slate-600">No phone tag. Tell us once and we take it from there.</p>
            </div>
            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {STEPS.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className="rounded-3xl border border-slate-200 bg-white p-6">
                  <span className="grid size-12 place-items-center rounded-2xl bg-slate-50 text-[#010180]">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-xs font-semibold tracking-[0.16em] text-slate-400 uppercase">Step {i + 1}</p>
                  <h3 className="mt-1 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 rounded-3xl bg-slate-900 px-6 py-12 text-center text-white sm:px-10">
            <ClipboardCheck size={32} className="text-blue-300" aria-hidden="true" />
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Already dropped your car off?</h2>
            <p className="max-w-xl text-slate-300">
              See where it is, when you can collect it and how much of the repair is done.
            </p>
            <button
              type="button"
              onClick={() => navigate("/status")}
              className="inline-flex items-center gap-2 rounded-full bg-[#010180] px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-950"
            >
              Check car status
            </button>
          </div>
        </section>
      </main>
    </div>
  )
}
