import { useEffect, useState, type FormEvent } from "react"
import { Loader2, MessageCircle, X } from "lucide-react"

import { BrandIcon } from "@/components/socials"
import { SITE } from "@/config/site"
import { apiUrl } from "@/lib/api"
import { useSiteContent } from "@/lib/site-content"

/** Open the WhatsApp lead gate from anywhere (FAB, socials, contact, footer). */
export function openWhatsAppGate() {
  window.dispatchEvent(new Event("open-whatsapp"))
}

function waHref(digits: string, name: string, phone: string) {
  const text = `Hi Colmad Auto — I'm ${name.trim()}. My number is ${phone.trim()}. I'd like a quote / enquiry.`
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
}

/**
 * Asks for name + phone before opening WhatsApp, and saves the lead via /api/book
 * so the workshop gets the contact in admin CRM.
 */
export function WhatsAppGate() {
  const site = useSiteContent()
  const waDigits = (site.contactDetails.whatsappNumber || SITE.whatsappNumber || "27782216944").replace(
    /\D/g,
    "",
  )

  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener("open-whatsapp", onOpen)
    return () => window.removeEventListener("open-whatsapp", onOpen)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !saving) setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, saving])

  const close = () => {
    if (saving) return
    setOpen(false)
    setError("")
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError("")
    const n = name.trim()
    const p = phone.trim()
    if (n.length < 2) {
      setError("Please enter your name.")
      return
    }
    if (p.replace(/\D/g, "").length < 9) {
      setError("Please enter a valid phone number.")
      return
    }

    setSaving(true)
    try {
      // Save lead for the workshop before sending them to WhatsApp
      await fetch(apiUrl("/api/book"), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: n,
          phone: p,
          service: "WhatsApp enquiry",
          message: "Customer opened WhatsApp after sharing name and number on the website.",
        }),
      }).catch(() => null)

      const url = waHref(waDigits, n, p)
      window.open(url, "_blank", "noopener,noreferrer")
      setOpen(false)
      setName("")
      setPhone("")
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  if (!open) return null

  const field =
    "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20"

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-950/45 p-0 sm:items-center sm:p-4"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="wa-gate-title"
        className="relative z-10 w-full max-w-md overflow-hidden rounded-t-3xl border border-slate-200 bg-white shadow-2xl sm:rounded-3xl"
      >
        <header className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-[#25D366] text-white">
              <BrandIcon id="whatsapp" className="size-5 text-white" />
            </span>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                WhatsApp
              </p>
              <h2 id="wa-gate-title" className="text-lg font-extrabold tracking-tight text-slate-900">
                Before we chat
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={close}
            disabled={saving}
            className="grid size-9 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50"
            aria-label="Close"
          >
            <X className="size-5" />
          </button>
        </header>

        <form onSubmit={submit} className="space-y-3.5 px-5 py-5">
          <p className="text-sm leading-relaxed text-slate-600">
            Share your name and number so we can help you faster — then we open WhatsApp.
          </p>

          <label className="block text-left">
            <span className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
              Name
            </span>
            <input
              required
              name="name"
              autoComplete="name"
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className={field}
            />
          </label>

          <label className="block text-left">
            <span className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
              Phone number
            </span>
            <input
              required
              type="tel"
              name="phone"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              className={field}
            />
          </label>

          {error ? (
            <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-800">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={saving}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/25 transition hover:bg-[#1ebe57] disabled:opacity-70"
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : <MessageCircle size={16} />}
            {saving ? "Opening…" : "Continue to WhatsApp"}
          </button>
        </form>
      </div>
    </div>
  )
}
