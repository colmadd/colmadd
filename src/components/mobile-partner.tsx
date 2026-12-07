import { ArrowUpRight, Handshake, Phone } from "lucide-react"

import { MOBILE_PARTNER } from "@/config/site"
import { cn } from "@/lib/utils"

/** Home / services — short official-partner band (Colmad stays primary). */
export function MobilePartnerBand({ className }: { className?: string }) {
  const p = MOBILE_PARTNER
  return (
    <section
      className={cn("partner-band", className)}
      id="mobile-partner"
      aria-label="Official mobile service partner"
    >
      <div className="partner-band-inner">
        <div className="partner-band-copy">
          <p className="partner-band-eyebrow">
            <Handshake className="size-3.5" aria-hidden />
            {p.role}
          </p>
          <h2>
            {p.name}
            <span className="partner-band-person"> · {p.person}</span>
          </h2>
          <p className="partner-band-lead">{p.blurb}</p>
          <p className="partner-band-tag">{p.tagline}</p>
          <div className="partner-band-actions">
            <a href={`tel:${p.phoneTel}`} className="partner-band-call">
              <Phone className="size-4" aria-hidden />
              {p.phone}
              <span>Mobile</span>
            </a>
            <a
              href={p.website}
              target="_blank"
              rel="noopener noreferrer"
              className="partner-band-web"
            >
              {p.websiteLabel}
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Contact page — second contact card for mobile bookings. */
export function MobilePartnerContactCard() {
  const p = MOBILE_PARTNER
  return (
    <div className="mt-6 rounded-3xl border border-orange-200/80 bg-gradient-to-br from-orange-50 to-white p-5 sm:p-6">
      <p className="text-[11px] font-semibold tracking-[0.16em] text-orange-700/80 uppercase">
        {p.role}
      </p>
      <h3 className="mt-2 text-lg font-bold tracking-tight text-slate-900">
        {p.name}
        <span className="font-semibold text-slate-500"> · {p.person}</span>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.blurb}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <a
          href={`tel:${p.phoneTel}`}
          className="inline-flex items-center gap-2 rounded-full bg-[#ea580c] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-700"
        >
          <Phone className="size-4" aria-hidden />
          {p.phone}
        </a>
        <a
          href={p.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#010180] hover:underline"
        >
          {p.websiteLabel}
          <ArrowUpRight className="size-3.5" aria-hidden />
        </a>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Workshop drop-offs stay with Colmad Auto · Mobile call-outs go to Home Drive Mechanics
      </p>
    </div>
  )
}
