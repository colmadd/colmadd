import { useEffect, useState } from "react"

import { GalleryGrid, type Photo } from "@/components/gallery-grid"
import GalleryComponent01 from "@/components/ui/shadcn-studio-gallery-component-01"
import { apiUrl } from "@/lib/api"

// Real workshop photos (licence plates blurred). Files live in /public/gallery:
// gallery-NN.webp (full size) and gallery-NN-t.webp (grid thumbnail).
const ALTS = [
  "White BMW 3 Series in the workshop, bonnet raised",
  "White BMW 3 Series with the bonnet open",
  "White BMW 3 Series ready for service",
  "Audi A5 parked in the workshop bay",
  "Silver BMW coupe raised on a two-post lift",
  "BMW interior stripped back for repair",
  "Single-cab bakkie masked up for paint",
  "Bakkie masked and ready for respray",
  "Castrol Magnatec oil beside an open engine bay",
  "Colmad Auto workshop entrance",
  "Audi Q3 and a Colmad Auto-branded car in the workshop",
  "Polishing the bonnet of an Isuzu bakkie",
  "Spray-painting a white bakkie",
  "VW Polo sanded and masked for paint",
  "VW Polo in primer",
  "VW Polo in the spray booth",
  "Silver BMW with a red BMW on the lift behind",
  "Red BMW 3 Series raised on the lift",
  "Silver BMW 3 Series in the workshop, red BMW on the lift behind",
  "Technician at work beside a silver BMW",
  "Technicians inspecting a silver BMW engine bay",
  "Red BMW on the two-post lift",
  "White BMW 3 Series with the bonnet up",
  "White BMW 3 Series front end",
  "White VW Polo Vivo in the workshop corridor",
  "White VW Polo Vivo in the workshop corridor, rear view",
  "Silver Jaguar XF in the workshop",
  "Black BMW X5 outside the workshop",
  "VW Scirocco with the bonnet open and tool kit out",
  "VW Scirocco with headlights on, tool kit ready",
  "White Mercedes-Benz C-Class raised on axle stands",
  "Red Renault Kwid on the lift with a technician underneath",
  "Trolley jack in place and wheel off a white car",
  "New brake disc ready to fit beside the exposed brake assembly",
  "FilterPro service filters on the back seat",
  "Recovery truck outside the workshop",
  "Black BMW 3 Series with a Colmad Auto door sticker",
  "Black BMW 3 Series parked outside the workshop",
  "Engine on the hoist, white BMW waiting behind",
  "Engine on the hoist during a rebuild",
  "Engine lifted out of the bay",
  "White BMW awaiting front-end repair",
  "Black BMW 3 Series, bonnet open for diagnostics",
  "Black BMW 3 Series engine bay inspection",
  "Black BMW 3 Series outside the workshop, bonnet raised",
  "Black BMW 3 Series ready for collection",
]

const PHOTOS: Photo[] = ALTS.map((alt, i) => {
  const n = String(i + 1).padStart(2, "0")
  return { src: `/gallery/gallery-${n}.webp`, thumb: `/gallery/gallery-${n}-t.webp`, alt }
})

export default function Gallery() {
  const [photos, setPhotos] = useState<Photo[]>(PHOTOS)

  useEffect(() => {
    document.title = "Heritage Gallery — Colmad Auto"
  }, [])

  // Prefer Cloudinary images from Mongo when available; fall back to local workshop photos.
  useEffect(() => {
    let cancelled = false
    void fetch(apiUrl("/api/gallery"))
      .then((r) => (r.ok ? r.json() : []))
      .then((rows: { url?: string; thumbUrl?: string; alt?: string }[]) => {
        if (cancelled || !Array.isArray(rows) || rows.length === 0) return
        setPhotos(
          rows
            .filter((r) => r.url)
            .map((r) => ({
              src: r.url!,
              thumb: r.thumbUrl || r.url!,
              alt: r.alt || "Workshop photo",
            }))
        )
      })
      .catch(() => undefined)
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="min-h-dvh bg-white text-slate-900">
      <main>
        <GalleryComponent01
          highlight="Heritage"
          title="Gallery"
          description="Inside Colmad Auto — real cars, real work."
          className="pt-28 sm:pt-32"
        >
          <GalleryGrid photos={photos} />
          <p className="mt-8 text-center text-[11px] font-medium tracking-[0.04em] text-slate-400 uppercase sm:text-xs">
            {photos.length} photos &middot; Licence plates blurred for privacy
          </p>
        </GalleryComponent01>
      </main>
    </div>
  )
}
