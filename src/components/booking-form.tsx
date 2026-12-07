import { useEffect, useId, useState, type FormEvent } from "react"
import { CheckCircle2, Loader2, X } from "lucide-react"

import { SITE } from "@/config/site"
import { apiUrl } from "@/lib/api"

export type BookingOpenDetail = { service?: string }

function openBooking(service?: string) {
  window.dispatchEvent(new CustomEvent<BookingOpenDetail>("open-booking", { detail: { service } }))
}

export { openBooking }

export function BookingForm() {
  const titleId = useId()
  const [open, setOpen] = useState(false)
  const [service, setService] = useState("")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [make, setMake] = useState("")
  const [model, setModel] = useState("")
  const [year, setYear] = useState("")
  const [message, setMessage] = useState("")
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")
  const [done, setDone] = useState(false)

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<BookingOpenDetail>).detail
      setService(detail?.service?.trim() || "")
      setDone(false)
      setError("")
      setOpen(true)
    }
    window.addEventListener("open-booking", onOpen)
    return () => window.removeEventListener("open-booking", onOpen)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !saving) setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, saving])

  const reset = () => {
    setName("")
    setPhone("")
    setEmail("")
    setMake("")
    setModel("")
    setYear("")
    setMessage("")
    setService("")
    setError("")
    setDone(false)
  }

  const close = () => {
    if (saving) return
    setOpen(false)
    if (done) reset()
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError("")
    try {
      const res = await fetch(apiUrl("/api/book"), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, phone, email, make, model, year, service, message }),
      })
      const data = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) throw new Error(data.error || "Could not send booking.")
      setDone(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send booking.")
    } finally {
      setSaving(false)
    }
  }

  if (!open) return null

  const field =
    "w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 sm:items-center sm:p-4" role="presentation">
      <button type="button" className="absolute inset-0 cursor-default" aria-label="Close booking form" onClick={close} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 flex max-h-[min(92vh,44rem)] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
      >
        <header className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-blue-600 uppercase">Book with {SITE.name}</p>
            <h2 id={titleId} className="mt-1 text-xl font-extrabold tracking-tight text-slate-900">
              {done ? "Request sent" : "Book a service"}
            </h2>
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

        {done ? (
          <div className="space-y-4 px-5 py-8 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="size-8" aria-hidden="true" />
            </span>
            <p className="text-base font-semibold text-slate-900">Thanks — we have your booking request.</p>
            <p className="text-sm leading-relaxed text-slate-600">
              Our team will contact you on {phone || "your number"} shortly. You can also check progress later under Check Car
              Status using the same phone number.
            </p>
            <button
              type="button"
              onClick={() => {
                reset()
                setOpen(false)
              }}
              className="inline-flex rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={(e) => void submit(e)} className="flex min-h-0 flex-1 flex-col">
            <div className="space-y-3 overflow-y-auto px-5 py-4">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold tracking-wide text-slate-500 uppercase">Your name</span>
                <input required value={name} onChange={(e) => setName(e.target.value)} className={field} autoComplete="name" />
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold tracking-wide text-slate-500 uppercase">Phone</span>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={field}
                    autoComplete="tel"
                    placeholder="e.g. 078 221 6944"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-semibold tracking-wide text-slate-500 uppercase">Email (optional)</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={field}
                    autoComplete="email"
                  />
                </label>
              </div>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold tracking-wide text-slate-500 uppercase">Service</span>
                <input
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className={field}
                  placeholder="e.g. Diagnostics"
                />
              </label>
              <div className="grid gap-3 sm:grid-cols-3">
                <label className="block sm:col-span-1">
                  <span className="mb-1 block text-xs font-semibold tracking-wide text-slate-500 uppercase">Car brand</span>
                  <input value={make} onChange={(e) => setMake(e.target.value)} className={field} placeholder="BMW" />
                </label>
                <label className="block sm:col-span-1">
                  <span className="mb-1 block text-xs font-semibold tracking-wide text-slate-500 uppercase">Model</span>
                  <input value={model} onChange={(e) => setModel(e.target.value)} className={field} placeholder="320d" />
                </label>
                <label className="block sm:col-span-1">
                  <span className="mb-1 block text-xs font-semibold tracking-wide text-slate-500 uppercase">Year</span>
                  <input value={year} onChange={(e) => setYear(e.target.value)} className={field} placeholder="2018" />
                </label>
              </div>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold tracking-wide text-slate-500 uppercase">
                  What do you need? (optional)
                </span>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  className={field}
                  placeholder="Short note about the problem or preferred day"
                />
              </label>
              {error && <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700">{error}</p>}
            </div>
            <div className="border-t border-slate-100 px-5 py-4">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
              >
                {saving ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  "Submit booking"
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
