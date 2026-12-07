import { useEffect, useRef, type ReactNode } from "react"
import gsap from "gsap"
import { CustomEase } from "gsap/CustomEase"
import { MessageCircle, X } from "lucide-react"

import "./sterling-gate-kinetic-navigation.css"

if (typeof window !== "undefined") {
  gsap.registerPlugin(CustomEase)
}

export type KineticNavItem = {
  label: string
  href?: string
  onSelect?: () => void
  active?: boolean
}

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  items: KineticNavItem[]
  footerSlot?: ReactNode
}

/**
 * Sterling Gate kinetic fullscreen menu — used as the mobile hamburger panel only.
 * Controlled by the parent SiteNav burger; desktop is hidden via CSS.
 */
export function SterlingGateKineticNavigation({
  open,
  onOpenChange,
  items,
  footerSlot,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    try {
      if (!gsap.parseEase("main")) {
        CustomEase.create("main", "0.65, 0.01, 0.05, 0.99")
        gsap.defaults({ ease: "main", duration: 0.32 })
      }
    } catch {
      gsap.defaults({ ease: "power2.out", duration: 0.32 })
    }
  }, [])

  useEffect(() => {
    if (!containerRef.current) return

    const root = containerRef.current
    const navWrap = root.querySelector(".nav-overlay-wrapper")
    const menu = root.querySelector(".menu-content")
    const overlay = root.querySelector(".overlay")
    const bgPanels = root.querySelectorAll(".backdrop-layer")
    const menuLinks = root.querySelectorAll(".nav-link-text")
    const fadeTargets = root.querySelectorAll("[data-menu-fade]")
    const tl = gsap.timeline()

    if (open) {
      navWrap?.setAttribute("data-nav", "open")
      document.body.style.overflow = "hidden"

      // Snappy open — panels + links almost together
      tl.set(navWrap, { display: "block" })
        .set(menu, { xPercent: 0 }, "<")
        .fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.18 }, "<")
        .fromTo(
          bgPanels,
          { xPercent: 101 },
          { xPercent: 0, stagger: 0.04, duration: 0.28, ease: "power3.out" },
          "<",
        )
        .fromTo(
          menuLinks,
          { yPercent: 110, rotate: 6 },
          { yPercent: 0, rotate: 0, stagger: 0.03, duration: 0.28, ease: "power3.out" },
          "<+=0.06",
        )

      if (fadeTargets.length) {
        tl.fromTo(
          fadeTargets,
          { autoAlpha: 0, yPercent: 30 },
          { autoAlpha: 1, yPercent: 0, stagger: 0.02, duration: 0.22, clearProps: "all" },
          "<+=0.04",
        )
      }
    } else if (navWrap?.getAttribute("data-nav") === "open") {
      tl.to(overlay, { autoAlpha: 0, duration: 0.16 })
        .to(menu, { xPercent: 120, duration: 0.22, ease: "power2.in" }, "<")
        .set(navWrap, { display: "none" })
        .add(() => {
          navWrap?.setAttribute("data-nav", "closed")
          document.body.style.overflow = ""
        })
    }

    return () => {
      tl.kill()
      if (!open) document.body.style.overflow = ""
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onOpenChange])

  const close = () => onOpenChange(false)

  const openChat = () => {
    close()
    window.dispatchEvent(new Event("open-chat"))
  }

  return (
    <div ref={containerRef} className="sg-kinetic" aria-hidden={!open}>
      <section className="fullscreen-menu-container">
        <div data-nav="closed" className="nav-overlay-wrapper">
          <div className="overlay" onClick={close} aria-hidden="true" />
          <nav className="menu-content" aria-label="Mobile">
            <div className="menu-bg" aria-hidden="true">
              <div className="backdrop-layer first" />
              <div className="backdrop-layer second" />
              <div className="backdrop-layer" />

              <div className="menu-logo-watermark">
                <img
                  src="/logo.webp"
                  srcSet="/logo.webp 1x, /logo.png 2x"
                  alt=""
                  width={322}
                  height={272}
                  decoding="async"
                  draggable={false}
                />
              </div>
            </div>

            <button
              type="button"
              className="menu-close-floating"
              aria-label="Close menu"
              onClick={close}
            >
              <X size={18} strokeWidth={2} aria-hidden="true" />
            </button>

            <div className="menu-content-wrapper">
              <ul className="menu-list">
                {items.map((item) => (
                  <li key={item.label} className="menu-list-item">
                    <button
                      type="button"
                      className={item.active ? "nav-link is-active" : "nav-link"}
                      onClick={() => {
                        item.onSelect?.()
                        close()
                      }}
                    >
                      <p className="nav-link-text">{item.label}</p>
                      <div className="nav-link-hover-bg" />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="menu-meta" data-menu-fade>
                <p className="menu-meta-label">Need a hand?</p>
                {footerSlot ?? (
                  <button type="button" className="menu-meta-cta" onClick={openChat}>
                    <MessageCircle size={15} aria-hidden="true" />
                    Chat With Us
                  </button>
                )}
              </div>
            </div>
          </nav>
        </div>
      </section>
    </div>
  )
}

/** Demo export kept for the original 21st.dev import path. */
export function Component() {
  return null
}
