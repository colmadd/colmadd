import { useEffect, useRef, useState } from "react"
import {
  ClipboardCheck,
  House,
  Images,
  Menu,
  Phone,
  Wrench,
  X,
} from "lucide-react"

import { LiquidNavbar, type LiquidNavItem } from "@/components/ui/liquid-glass-navbar"
import {
  SterlingGateKineticNavigation,
  type KineticNavItem,
} from "@/components/ui/sterling-gate-kinetic-navigation"
import { navigate as goTo } from "@/lib/router"
import "../site-nav.css"

const iconProps = { size: 18, strokeWidth: 1.8, "aria-hidden": true } as const

const NAV_ITEMS: LiquidNavItem[] = [
  { label: "Home", icon: <House {...iconProps} />, fx: "glow" },
  { label: "Check Car Status", icon: <ClipboardCheck {...iconProps} />, fx: "wave" },
  { label: "Services", icon: <Wrench {...iconProps} />, fx: "spin" },
  { label: "Gallery", icon: <Images {...iconProps} />, fx: "pop" },
  { label: "Contact", icon: <Phone {...iconProps} />, fx: "wave" },
]

/** Route for each tab, in the same order as NAV_ITEMS. */
const ROUTES = ["/", "/status", "/services", "/gallery", "/contact"] as const

/**
 * Top navbar shared by every public page. Desktop keeps the liquid pill;
 * mobile uses the Sterling Gate kinetic fullscreen menu from the hamburger.
 */
export function SiteNav({ path }: { path: string }) {
  const found = ROUTES.indexOf(path as (typeof ROUTES)[number])
  const active = found === -1 ? 0 : found
  const onHome = path === "/" || path === "/showcase" || path === ""
  const [mobileOpen, setMobileOpen] = useState(false)
  const [clear, setClear] = useState(onHome)
  const burgerRef = useRef<HTMLButtonElement>(null)

  const openChat = () => window.dispatchEvent(new Event("open-chat"))

  useEffect(() => {
    if (!onHome) {
      setClear(false)
      return
    }
    const update = () => {
      const mobile = window.matchMedia("(max-width: 860px)").matches
      setClear(!mobile && window.scrollY < 48)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update, { passive: true })
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [onHome, path])

  useEffect(() => {
    if (!mobileOpen) return
    const onResize = () => {
      if (window.innerWidth > 767) setMobileOpen(false)
    }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [mobileOpen])

  const navigate = (index: number) => {
    const to = ROUTES[index]
    if (to === (path === "/showcase" ? "/" : path)) window.scrollTo({ top: 0, behavior: "smooth" })
    else goTo(to)
  }

  const kineticItems: KineticNavItem[] = NAV_ITEMS.map((item, i) => ({
    label: item.label,
    active: i === active,
    onSelect: () => navigate(i),
  }))

  return (
    <>
      <header className={clear ? "nav nav--clear" : "nav"}>
        <a
          className="brand"
          href="/"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
            e.preventDefault()
            navigate(0)
          }}
        >
          <img
            className="brand-logo"
            src="/logo.webp"
            srcSet="/logo.webp 1x, /logo.png 2x"
            width={322}
            height={272}
            alt="Colmad Auto — German Engines Specialists"
            decoding="async"
            fetchPriority="high"
          />
        </a>

        <LiquidNavbar
          tone="light"
          items={NAV_ITEMS}
          active={active}
          className="nav-pill"
          onChange={(i) => navigate(i)}
        />

        <button type="button" className="cta" onClick={openChat}>
          Chat With Us
        </button>

        <button
          type="button"
          ref={burgerRef}
          className="burger"
          aria-expanded={mobileOpen}
          aria-controls="kinetic-mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? (
            <X size={22} strokeWidth={1.8} aria-hidden="true" />
          ) : (
            <Menu size={22} strokeWidth={1.8} aria-hidden="true" />
          )}
        </button>
      </header>

      <div id="kinetic-mobile-nav">
        <SterlingGateKineticNavigation
          open={mobileOpen}
          onOpenChange={setMobileOpen}
          items={kineticItems}
        />
      </div>
    </>
  )
}
