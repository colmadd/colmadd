import {
  siAudi,
  siBmw,
  siMini,
  siOpel,
  siPorsche,
  siSeat,
  siSkoda,
  siSmart,
  siVolkswagen,
} from "simple-icons"

import { cn } from "@/lib/utils"

/** Mercedes three-point star — not in simple-icons; kept as a clean mark. */
function MercedesMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("fill-current", className)} aria-hidden="true">
      <circle cx="12" cy="12" r="9.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 3.8 12 12 4.6 18.7Z" />
      <path d="M12 3.8 19.4 18.7 12 12Z" />
      <path d="M4.6 18.7H19.4L12 12Z" />
    </svg>
  )
}

type BrandKey =
  | "BMW"
  | "Mercedes-Benz"
  | "Audi"
  | "Volkswagen"
  | "Porsche"
  | "Mini"
  | "Opel"
  | "Smart"
  | "Škoda"
  | "SEAT"

const BRAND_MARKS: Record<
  BrandKey,
  { label: string; path?: string; Custom?: typeof MercedesMark }
> = {
  BMW: { label: "BMW", path: siBmw.path },
  "Mercedes-Benz": { label: "Mercedes-Benz", Custom: MercedesMark },
  Audi: { label: "Audi", path: siAudi.path },
  Volkswagen: { label: "Volkswagen", path: siVolkswagen.path },
  Porsche: { label: "Porsche", path: siPorsche.path },
  Mini: { label: "Mini", path: siMini.path },
  Opel: { label: "Opel", path: siOpel.path },
  Smart: { label: "Smart", path: siSmart.path },
  Škoda: { label: "Škoda", path: siSkoda.path },
  SEAT: { label: "SEAT", path: siSeat.path },
}

function resolveKey(name: string): BrandKey | null {
  const n = name.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
  if (n === "bmw") return "BMW"
  if (n.includes("mercedes") || n === "merc") return "Mercedes-Benz"
  if (n === "audi") return "Audi"
  if (n.includes("volkswagen") || n === "vw") return "Volkswagen"
  if (n === "porsche") return "Porsche"
  if (n === "mini" || n.includes("mini cooper")) return "Mini"
  if (n === "opel") return "Opel"
  if (n === "smart") return "Smart"
  if (n === "skoda" || n === "škoda") return "Škoda"
  if (n === "seat") return "SEAT"
  return null
}

export function CarBrandLogos({
  brands,
  className,
}: {
  brands: string[]
  className?: string
}) {
  const items = brands
    .map((b) => {
      const key = resolveKey(b)
      return key ? { key, name: b, ...BRAND_MARKS[key] } : null
    })
    .filter(Boolean) as { key: BrandKey; name: string; label: string; path?: string; Custom?: typeof MercedesMark }[]

  if (!items.length) return null

  return (
    <ul
      className={cn(
        "flex flex-wrap items-center justify-center gap-3 sm:gap-4",
        className
      )}
      aria-label="Brands we look after"
    >
      {items.map(({ key, label, path, Custom }) => (
        <li key={key}>
          <span
            title={label}
            className="grid size-14 place-items-center rounded-2xl border border-slate-200/90 bg-white text-[#010180] shadow-sm transition hover:border-[#010180]/25 hover:shadow-md sm:size-16"
          >
            <span className="sr-only">{label}</span>
            {Custom ? (
              <Custom className="size-8 sm:size-9" />
            ) : (
              <svg viewBox="0 0 24 24" className="size-8 fill-current sm:size-9" aria-hidden="true">
                <path d={path} />
              </svg>
            )}
          </span>
        </li>
      ))}
    </ul>
  )
}
