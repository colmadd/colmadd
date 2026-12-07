import { lazy, startTransition, Suspense, useEffect, useState } from "react"
import { createRoot } from "react-dom/client"

import { BookingForm } from "@/components/booking-form"
import { ChatWidget } from "@/components/chat-widget"
import { PageFooter } from "@/components/page-footer"
import { PageLoader } from "@/components/page-loader"
import { SiteNav } from "@/components/site-nav"
import { WhatsAppGate } from "@/components/whatsapp-gate"
import { usePath } from "@/lib/router"
import Home from "./home"
import "./style.css"

// Public site only. Staff dashboard lives in /admin (separate Vite app on :5174).
const loaders = {
  showcase: () => import("./showcase"),
  services: () => import("./services"),
  status: () => import("./status"),
  gallery: () => import("./gallery"),
  contact: () => import("./contact"),
}

const Showcase = lazy(loaders.showcase)
const ServicesPage = lazy(loaders.services)
const StatusPage = lazy(loaders.status)
const Gallery = lazy(loaders.gallery)
const ContactPage = lazy(loaders.contact)

const TITLES: Record<string, string> = {
  "/services": "Services — Colmad Auto",
  "/status": "Check Car Status — Colmad Auto",
  "/gallery": "Heritage Gallery — Colmad Auto",
  "/contact": "Contact — Colmad Auto",
}
const DEFAULT_TITLE = "Colmad Auto — German Engines Specialists"

function PublicPage({ path }: { path: string }) {
  switch (path) {
    case "/services":
      return <ServicesPage />
    case "/status":
      return <StatusPage />
    case "/gallery":
      return <Gallery />
    case "/contact":
      return <ContactPage />
    default:
      return <Showcase />
  }
}

function PublicSite() {
  const navPath = usePath()
  const [pagePath, setPagePath] = useState(navPath)
  const [booting, setBooting] = useState(true)

  useEffect(() => {
    startTransition(() => setPagePath(navPath))
  }, [navPath])

  useEffect(() => {
    document.title = TITLES[pagePath] ?? DEFAULT_TITLE
    if (!location.hash) window.scrollTo({ top: 0, behavior: "instant" })
  }, [pagePath])

  useEffect(() => {
    const warm = () => {
      loaders.services()
      loaders.status()
      loaders.gallery()
      loaders.contact()
      loaders.showcase()
    }
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number }
    if (w.requestIdleCallback) w.requestIdleCallback(warm)
    else setTimeout(warm, 2000)
  }, [])

  useEffect(() => {
    const min = window.setTimeout(() => setBooting(false), 900)
    return () => window.clearTimeout(min)
  }, [])

  return (
    <>
      {booting ? <PageLoader label="Starting" /> : null}
      <SiteNav path={navPath} />
      <Suspense fallback={<PageLoader fullScreen={false} label="Loading" />}>
        <PublicPage path={pagePath} />
      </Suspense>
      <PageFooter />
      <ChatWidget />
      <BookingForm />
      <WhatsAppGate />
    </>
  )
}

function App() {
  const path = usePath()
  if (path === "/home") {
    return (
      <>
        <Home />
        <WhatsAppGate />
      </>
    )
  }
  return <PublicSite />
}

createRoot(document.getElementById("root")!).render(<App />)
