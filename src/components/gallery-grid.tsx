import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react"

export interface Photo {
  /** Full-size image. */
  src: string
  /** Small version used in the grid. */
  thumb: string
  alt: string
}

/* ------------------------------------------------------------------ grid */

export function GalleryGrid({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const lastTile = useRef<HTMLButtonElement | null>(null)

  const close = useCallback(() => {
    setOpen(null)
    lastTile.current?.focus({ preventScroll: true })
  }, [])

  return (
    <>
      {/* Alternating wide / narrow bento — fixed row height so every image fills its card */}
      <ul className="grid auto-rows-[220px] grid-cols-1 gap-3 sm:auto-rows-[260px] sm:gap-4 md:auto-rows-[280px] md:grid-cols-3 lg:auto-rows-[320px]">
        {photos.map((p, i) => {
          const slot = i % 4
          const wide = slot === 0 || slot === 3
          return (
            <li key={p.src} className={`h-full min-h-0 ${wide ? "md:col-span-2" : "md:col-span-1"}`}>
              <button
                type="button"
                onClick={(e) => {
                  lastTile.current = e.currentTarget
                  setOpen(i)
                }}
                aria-label={`Open photo: ${p.alt}`}
                className="gallery-tile group relative block h-full w-full cursor-zoom-in overflow-hidden rounded-2xl bg-slate-200 outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              >
                <img
                  src={p.thumb}
                  alt={p.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] group-focus-visible:scale-[1.05]"
                />

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 grid size-9 translate-y-1 scale-90 place-items-center rounded-full bg-white/90 text-slate-900 opacity-0 shadow-md backdrop-blur transition duration-300 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                >
                  <Expand size={16} />
                </span>
                <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-3 text-left text-sm leading-snug font-medium text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:p-4">
                  {p.alt}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      {open !== null && <Lightbox photos={photos} index={open} onIndex={setOpen} onClose={close} />}
    </>
  )
}

/* -------------------------------------------------------------- lightbox */

function Lightbox({
  photos,
  index,
  onIndex,
  onClose,
}: {
  photos: Photo[]
  index: number
  onIndex: (i: number) => void
  onClose: () => void
}) {
  const total = photos.length
  const photo = photos[index]
  const touchX = useRef<number | null>(null)
  const closeBtn = useRef<HTMLButtonElement | null>(null)

  const go = useCallback((dir: 1 | -1) => onIndex((index + dir + total) % total), [index, total, onIndex])

  // keyboard + scroll lock + initial focus
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      else if (e.key === "ArrowRight") go(1)
      else if (e.key === "ArrowLeft") go(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [go, onClose])

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeBtn.current?.focus()
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  // preload neighbours so next/prev feels instant
  useEffect(() => {
    for (const d of [1, -1]) {
      const n = photos[(index + d + total) % total]
      const im = new Image()
      im.src = n.src
    }
  }, [index, photos, total])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
      className="lb-backdrop fixed inset-0 z-[100] flex flex-col bg-slate-950/95 backdrop-blur-md"
      onClick={onClose}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        touchX.current = null
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
      }}
    >
      {/* top bar */}
      <div className="flex items-center justify-between px-4 py-3 text-white sm:px-6" onClick={(e) => e.stopPropagation()}>
        <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-medium tabular-nums">
          {index + 1} / {total}
        </span>
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="grid size-10 place-items-center rounded-full bg-white/10 transition hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
        >
          <X size={20} />
        </button>
      </div>

      {/* image */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <NavButton side="left" onClick={() => go(-1)} />
        <figure className="lb-image flex max-h-full max-w-full flex-col items-center" key={photo.src} onClick={(e) => e.stopPropagation()}>
          <img
            src={photo.src}
            alt={photo.alt}
            draggable={false}
            className="max-h-[calc(100dvh-10rem)] max-w-full rounded-lg object-contain shadow-2xl select-none"
            style={{ backgroundImage: `url(${photo.thumb})`, backgroundSize: "cover" }}
          />
        </figure>
        <NavButton side="right" onClick={() => go(1)} />
      </div>

      {/* caption */}
      <p className="px-6 pt-3 pb-6 text-center text-sm text-white/80 sm:text-base" onClick={(e) => e.stopPropagation()}>
        {photo.alt}
      </p>
    </div>
  )
}

function NavButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation()
        onClick()
      }}
      aria-label={side === "left" ? "Previous photo" : "Next photo"}
      className={`absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/25 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none ${
        side === "left" ? "left-2 sm:left-5" : "right-2 sm:right-5"
      }`}
    >
      <Icon size={22} />
    </button>
  )
}
