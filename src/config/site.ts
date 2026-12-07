/**
 * Workshop details — edit this file to change what the website shows.
 * Anything left empty ("") is simply not displayed.
 */
export type SocialId =
  | "whatsapp"
  | "instagram"
  | "facebook"
  | "tiktok"
  | "youtube"
  | "x"
  | "googlemaps"

export type SocialLink = { id: SocialId; label: string; href: string }

export const SITE = {
  name: "Colmad Auto",
  tagline: "German Engines Specialists",
  // WhatsApp (quotes & inquiries) — international digits only, no + or spaces.
  whatsappNumber: "27782216944",
  // Calls
  phone: "084 419 5749",
  email: "",
  address: "",
  hours: "",
}

/** Official mobile service partner — keep Colmad as the primary brand on the site. */
export const MOBILE_PARTNER = {
  name: "Home Drive Mechanics",
  person: "Coleman",
  role: "Official mobile service partner",
  tagline: "We come to you",
  phone: "061 359 0046",
  phoneTel: "+27613590046",
  whatsapp: "27613590046",
  email: "homedrivemechanics@gmail.com",
  website: "https://www.homedrivemechanics.co.za",
  websiteLabel: "homedrivemechanics.co.za",
  area: "Western Cape · Blouberg to Stellenbosch",
  blurb:
    "Need a mechanic at your home or office? Coleman and Home Drive Mechanics are our official mobile partner for on-site diagnostics, services, brakes, suspension and engine repairs across the Western Cape.",
}

export const SOCIALS: SocialLink[] = [
  { id: "whatsapp", label: "WhatsApp", href: `https://wa.me/${SITE.whatsappNumber}` },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/colmadauto/" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/colmad_auto_/" },
  // Google Business profile (reviews, directions, opening hours)
  { id: "googlemaps", label: "Find us on Google", href: "https://share.google/ixm0k3wqa5QxnUq17" },
]

/** What we do — shown as cards on the home page. */
export const SERVICES = [
  { icon: "cog", title: "Engine repair & rebuilds", text: "From noises and power loss to complete engine overhauls." },
  { icon: "scan", title: "Diagnostics", text: "Computer scans and proper fault-finding, so we fix the cause, not the symptom." },
  { icon: "wrench", title: "Servicing & maintenance", text: "Regular services that keep your car reliable and avoid costly breakdowns." },
  { icon: "gearbox", title: "Gearbox & transmission", text: "Jerky shifts, slipping or no drive — we sort it out." },
  { icon: "brake", title: "Brakes & suspension", text: "Safe stopping, a smooth ride and correct handling." },
  { icon: "zap", title: "Electrical faults", text: "Warning lights, sensors, starting and charging problems." },
] as const

/** Brands we look after. */
export const BRANDS = [
  "BMW",
  "Mercedes-Benz",
  "Audi",
  "Volkswagen",
  "Porsche",
  "Mini",
  "Opel",
  "Smart",
  "Škoda",
  "SEAT",
]
