import { SITE, MOBILE_PARTNER } from "@/config/site"
import { navigate } from "@/lib/router"
import { BrandIcon } from "@/components/socials"
import { openWhatsAppGate } from "@/components/whatsapp-gate"
import { socialsFromSite, useSiteContent } from "@/lib/site-content"

const LINKS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Check Car Status", to: "/status" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
] as const

export function PageFooter() {
  const site = useSiteContent()
  const socials = socialsFromSite(site)
  const d = site.contactDetails
  const phone = d.phone?.trim() || ""
  const email = d.email?.trim() || ""
  const address = d.address?.trim() || ""
  const hours = d.hours?.trim() || "Mon–Fri · by appointment"
  const wa = socials.find((s) => s.id === "whatsapp")?.href

  return (
    <footer className="site-footer bg-[#010180] text-white">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-8 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <div>
            <a
              href="/"
              className="inline-block"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
                e.preventDefault()
                navigate("/")
              }}
            >
              <img
                src="/logo.webp"
                srcSet="/logo.webp 1x, /logo.png 2x"
                width={160}
                height={135}
                alt={SITE.name}
                className="h-14 w-auto brightness-0 invert"
              />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-blue-100/80">
              {SITE.tagline}. Specialist servicing and repairs for BMW, Mercedes-Benz and more.
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-blue-100/65">
              Honest diagnosis, clear updates, and work done properly the first time.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-blue-200/80 uppercase">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {LINKS.map(({ label, to }) => (
                <li key={to}>
                  <a
                    href={to}
                    className="text-sm text-white/85 transition hover:text-white"
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
                      e.preventDefault()
                      navigate(to)
                    }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-blue-200/80 uppercase">Workshop</p>
            <ul className="mt-4 space-y-3 text-sm text-blue-100/80">
              {address ? (
                <li>
                  <span className="block text-[11px] font-semibold tracking-wide text-blue-200/70 uppercase">Address</span>
                  <span className="mt-0.5 block leading-relaxed text-white/85">{address}</span>
                </li>
              ) : (
                <li>
                  <span className="block text-[11px] font-semibold tracking-wide text-blue-200/70 uppercase">Focus</span>
                  <span className="mt-0.5 block leading-relaxed text-white/85">
                    BMW · Mercedes-Benz · Audi · VW · Porsche · Mini
                  </span>
                </li>
              )}
              <li>
                <span className="block text-[11px] font-semibold tracking-wide text-blue-200/70 uppercase">Hours</span>
                <span className="mt-0.5 block leading-relaxed text-white/85">{hours}</span>
              </li>
              {phone && (
                <li>
                  <span className="block text-[11px] font-semibold tracking-wide text-blue-200/70 uppercase">Phone</span>
                  <a href={`tel:${phone.replace(/\s+/g, "")}`} className="mt-0.5 block text-white/85 transition hover:text-white">
                    {phone}
                  </a>
                </li>
              )}
              {email && (
                <li>
                  <span className="block text-[11px] font-semibold tracking-wide text-blue-200/70 uppercase">Email</span>
                  <a href={`mailto:${email}`} className="mt-0.5 block text-white/85 transition hover:text-white">
                    {email}
                  </a>
                </li>
              )}
              {!phone && wa && (
                <li>
                  <span className="block text-[11px] font-semibold tracking-wide text-blue-200/70 uppercase">WhatsApp</span>
                  <button
                    type="button"
                    onClick={openWhatsAppGate}
                    className="mt-0.5 block text-left text-white/85 transition hover:text-white"
                  >
                    Message the workshop
                  </button>
                </li>
              )}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-blue-200/80 uppercase">Connect</p>
            <p className="mt-4 text-sm leading-relaxed text-blue-100/80">
              Follow us for workshop updates, or chat anytime for a booking.
            </p>
            <ul className="mt-3 flex flex-wrap gap-2.5" aria-label="Our social media">
              {socials.map(({ id, label, href }) => (
                <li key={id}>
                  <a
                    href={id === "whatsapp" ? "#whatsapp" : href}
                    target={id === "whatsapp" ? undefined : "_blank"}
                    rel={id === "whatsapp" ? undefined : "noopener noreferrer"}
                    aria-label={label}
                    title={label}
                    onClick={(e) => {
                      if (id !== "whatsapp") return
                      e.preventDefault()
                      openWhatsAppGate()
                    }}
                    className="grid size-10 place-items-center rounded-full border border-white/20 bg-white/5 text-white transition hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/15"
                  >
                    <BrandIcon id={id} className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-chat"))}
              className="mt-5 inline-flex items-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#010180] transition hover:bg-blue-50"
            >
              Chat With Us
            </button>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6">
          <p className="text-center text-xs leading-relaxed text-blue-100/70 sm:text-left">
            Official mobile partner:{" "}
            <a
              href={MOBILE_PARTNER.website}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white/90 underline-offset-2 hover:underline"
            >
              {MOBILE_PARTNER.name}
            </a>
            {" · "}
            <a href={`tel:${MOBILE_PARTNER.phoneTel}`} className="text-white/85 hover:text-white">
              {MOBILE_PARTNER.phone}
            </a>
            <span className="text-blue-100/50"> — {MOBILE_PARTNER.tagline}</span>
          </p>
          <div className="mt-4 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-blue-100/70">
              &copy; {new Date().getFullYear()} {SITE.name} &middot; {SITE.tagline}
            </p>
            <p className="text-xs text-blue-100/55">Precision. Performance. Trust.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
