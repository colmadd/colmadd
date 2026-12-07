import {
  siFacebook,
  siGooglemaps,
  siInstagram,
  siTiktok,
  siWhatsapp,
  siX,
  siYoutube,
} from "simple-icons"

import { openWhatsAppGate } from "@/components/whatsapp-gate"
import { SOCIALS, type SocialId } from "@/config/site"
import { cn } from "@/lib/utils"

const ICONS: Record<SocialId, { path: string; hex: string }> = {
  whatsapp: siWhatsapp,
  instagram: siInstagram,
  facebook: siFacebook,
  tiktok: siTiktok,
  youtube: siYoutube,
  x: siX,
  googlemaps: siGooglemaps,
}

export function BrandIcon({ id, className }: { id: SocialId; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("fill-current", className)} aria-hidden="true">
      <path d={ICONS[id].path} />
    </svg>
  )
}

export function brandColor(id: SocialId) {
  return `#${ICONS[id].hex}`
}

export function Socials({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2.5", className)} aria-label="Our social media">
      {SOCIALS.map(({ id, label, href }) => (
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
            className="group grid size-10 place-items-center rounded-full border border-slate-900/15 bg-white text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-transparent hover:shadow-md"
            style={{ ["--brand" as string]: `#${ICONS[id].hex}` }}
          >
            <svg
              viewBox="0 0 24 24"
              className="size-[18px] fill-current transition-colors group-hover:fill-[var(--brand)]"
              aria-hidden="true"
            >
              <path d={ICONS[id].path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
