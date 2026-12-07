import { useEffect, useState } from "react"
import {
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Download,
  Loader2,
  MessageCircle,
  Search,
  ShieldCheck,
  Smartphone,
  Wrench,
  XCircle,
} from "lucide-react"

import { GooeyInput } from "@/components/ui/gooey-input"
import { SITE } from "@/config/site"
import { apiUrl } from "@/lib/api"
import { navigate } from "@/lib/router"
import { useSiteContent } from "@/lib/site-content"

type WorkshopStage = "received" | "in_progress" | "ready" | "paid"

type Found = {
  id?: string
  status: string
  workshopStage: WorkshopStage
  progressPercent: number
  paymentConfirmed: boolean
  paidAt: string | null
  invoiceNumber: string | null
  invoiceAmount: number | null
  invoiceDescription: string
  invoiceCurrency: string
  vehicle: { make: string; model: string; year: string; plate?: string }
  issue: string
  fixNotes: string
  repairs: { id: string; text: string; done: boolean }[]
  photos: { url: string; thumbUrl: string; caption: string }[]
  updatedAt: string
}

type Result = { kind: "found"; data: Found } | { kind: "notfound" }

const STEPS: {
  key: WorkshopStage
  title: string
  text: string
  icon: typeof ClipboardCheck
}[] = [
  { key: "received", title: "Received", text: "Logged in our workshop queue", icon: ClipboardCheck },
  { key: "in_progress", title: "In progress", text: "Technicians are on it", icon: Wrench },
  { key: "ready", title: "Ready", text: "Ready for collection", icon: CheckCircle2 },
  { key: "paid", title: "Paid", text: "Payment confirmed", icon: ShieldCheck },
]

const HEADLINE: Record<WorkshopStage, string> = {
  received: "We have received your request",
  in_progress: "Your repair is underway",
  ready: "Your car is ready for collection",
  paid: "Payment confirmed — thank you",
}

const HOW = [
  {
    icon: Smartphone,
    title: "Enter your mobile number",
    text: "Use the number you gave us when your car was booked in.",
  },
  {
    icon: Search,
    title: "See live progress",
    text: "View the problem logged, what we are fixing, repair %, and photos.",
  },
  {
    icon: Download,
    title: "Download your invoice",
    text: "Once payment is confirmed, download your invoice here.",
  },
]

function mapLegacyStatus(status: string, paymentConfirmed?: boolean): WorkshopStage {
  if (paymentConfirmed) return "paid"
  if (status === "closed") return "ready"
  if (status === "contacted") return "in_progress"
  return "received"
}

function formatDate(iso: string | null | undefined) {
  if (!iso) return ""
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ""
  return d.toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric" })
}

function formatMoney(amount: number, currency: string) {
  try {
    return new Intl.NumberFormat("en-ZA", { style: "currency", currency: currency || "ZAR" }).format(amount)
  } catch {
    return `R ${amount.toFixed(2)}`
  }
}

function badgeTone(stage: WorkshopStage) {
  if (stage === "paid") return "bg-emerald-50 text-emerald-700"
  if (stage === "ready") return "bg-blue-50 text-blue-700"
  if (stage === "in_progress") return "bg-amber-50 text-amber-800"
  return "bg-orange-50 text-orange-700"
}

export default function StatusPage() {
  const site = useSiteContent()
  const [phone, setPhone] = useState("")
  const [loading, setLoading] = useState(false)
  const [invoiceBusy, setInvoiceBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<Result | null>(null)

  useEffect(() => {
    document.title = "Check Car Status — Colmad Auto"
  }, [])

  async function runLookup() {
    setError(null)
    setResult(null)
    if (phone.replace(/\D/g, "").length < 9) {
      setError("Please enter the phone number you used when contacting us.")
      return
    }
    setLoading(true)
    try {
      const res = await fetch(apiUrl("/api/status"), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ phone }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok) {
        setError(data?.error ?? "Something went wrong. Please try again.")
      } else if (data?.found) {
        const paid = Boolean(data.paymentConfirmed) || data.workshopStage === "paid"
        const stage =
          (data.workshopStage as WorkshopStage) || mapLegacyStatus(data.status, paid)
        const progress =
          typeof data.progressPercent === "number"
            ? data.progressPercent
            : stage === "paid" || stage === "ready"
              ? 100
              : stage === "in_progress"
                ? 45
                : 15
        setResult({
          kind: "found",
          data: {
            id: data.id,
            status: data.status,
            workshopStage: paid ? "paid" : stage,
            progressPercent: progress,
            paymentConfirmed: paid,
            paidAt: data.paidAt ?? null,
            invoiceNumber: data.invoiceNumber ?? null,
            invoiceAmount: typeof data.invoiceAmount === "number" ? data.invoiceAmount : null,
            invoiceDescription: typeof data.invoiceDescription === "string" ? data.invoiceDescription : "",
            invoiceCurrency: data.invoiceCurrency ?? "ZAR",
            vehicle: data.vehicle,
            issue: typeof data.issue === "string" ? data.issue : "",
            fixNotes: typeof data.fixNotes === "string" ? data.fixNotes : "",
            repairs: Array.isArray(data.repairs)
              ? data.repairs.map((r: { id?: string; text?: string; done?: boolean }, i: number) => ({
                  id: r.id || `r-${i}`,
                  text: r.text || "",
                  done: Boolean(r.done),
                }))
              : [],
            photos: Array.isArray(data.photos) ? data.photos : [],
            updatedAt: data.updatedAt,
          },
        })
      } else {
        setResult({ kind: "notfound" })
      }
    } catch {
      setError("Could not reach the server. Please check your connection and try again.")
    } finally {
      setLoading(false)
    }
  }

  async function downloadInvoice() {
    setInvoiceBusy(true)
    setError(null)
    try {
      const res = await fetch(apiUrl("/api/status/invoice"), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ phone }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error ?? "Could not download invoice")
      }
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${found?.invoiceNumber || "invoice"}.pdf`
      document.body.appendChild(a)
      a.click()
      a.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 60_000)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invoice download failed")
    } finally {
      setInvoiceBusy(false)
    }
  }

  const openChat = () => window.dispatchEvent(new Event("open-chat"))

  const found = result?.kind === "found" ? result.data : null
  const vehicle = found
    ? [found.vehicle.year, found.vehicle.make, found.vehicle.model].filter(Boolean).join(" ")
    : ""
  const stepIndex = found ? STEPS.findIndex((s) => s.key === found.workshopStage) : -1
  const progress = found ? Math.min(100, Math.max(0, found.progressPercent)) : 0

  return (
    <div className="min-h-dvh w-full max-w-full overflow-x-hidden bg-[#f4f7fb] text-slate-900">
      <main className="w-full">
        <section className="relative w-full overflow-hidden px-4 pt-24 pb-8 sm:px-6 sm:pt-36 sm:pb-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-white via-blue-50/70 to-transparent"
          />

          <div className="relative mx-auto w-full max-w-xl text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-blue-600 uppercase">{site.statusPage.eyebrow}</p>
            <h1 className="mt-2 text-[1.75rem] font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              {site.statusPage.title}
            </h1>
            <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-slate-600 sm:mt-3 sm:text-base">
              {site.statusPage.lead}
            </p>

            <div className="mx-auto mt-6 flex w-full max-w-lg flex-col items-center gap-4 sm:mt-8">
              <GooeyInput
                placeholder="Phone number"
                type="tel"
                inputMode="tel"
                aria-label="Phone number"
                value={phone}
                onValueChange={setPhone}
                onSubmit={runLookup}
                defaultOpen
                clearOnCollapse={false}
                fillWidth
                disabled={loading}
                gooeyBlur={0}
                classNames={{
                  root: "w-full",
                  trigger:
                    "status-glass-bubble h-16 w-full gap-3 border-0 px-6 text-base font-medium tracking-[-0.015em] text-[#0B132B] ring-0 focus-within:ring-2 focus-within:ring-[#010180]/25",
                  bubbleSurface: "hidden",
                  input:
                    "text-base font-medium tracking-[-0.015em] text-[#0B132B] placeholder:text-[rgba(11,19,43,0.42)]",
                  filterWrap: "h-16 w-full",
                  buttonRow: "h-16 w-full",
                  bubble: "hidden",
                }}
              />
              <button
                type="button"
                onClick={runLookup}
                disabled={loading}
                className="status-glass-cta inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-semibold tracking-[-0.01em] text-[#0B132B] transition disabled:opacity-70"
              >
                {loading ? <Loader2 size={18} className="animate-spin text-[#010180]" /> : <Search size={18} className="text-[#010180]" />}
                {loading ? "Checking…" : "Check Status"}
              </button>
            </div>

            {error && (
              <p
                role="alert"
                className="mx-auto mt-4 flex max-w-lg items-start gap-2 rounded-2xl bg-red-50 px-4 py-3 text-left text-sm text-red-800"
              >
                <XCircle size={16} className="mt-0.5 flex-none" />
                {error}
              </p>
            )}
          </div>

          {found && (
            <div
              role="status"
              className="relative mx-auto mt-6 w-full max-w-2xl rounded-[1.75rem] border border-slate-200/80 bg-white p-4 shadow-xl shadow-slate-900/5 sm:mt-8 sm:p-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-slate-400 uppercase">Your vehicle</p>
                  <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">{vehicle || "Your car"}</h2>
                  {found.vehicle.plate && (
                    <p className="mt-1 text-sm text-slate-500">Plate {found.vehicle.plate}</p>
                  )}
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${badgeTone(found.workshopStage)}`}
                >
                  {found.workshopStage === "paid" ? (
                    <CheckCircle2 size={14} aria-hidden="true" />
                  ) : null}
                  {STEPS[stepIndex]?.title}
                </span>
              </div>

              <p className="mt-3 text-base text-slate-700">{HEADLINE[found.workshopStage]}.</p>

              {(found.issue || found.fixNotes || found.repairs.length > 0) && (
                <div className="mt-5 space-y-3 text-left">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {found.issue ? (
                      <div className="min-w-0 overflow-hidden rounded-2xl border border-amber-200/80 bg-amber-50/70 px-4 py-3">
                        <p className="text-[11px] font-semibold tracking-[0.14em] text-amber-700/80 uppercase">
                          Problem spotted
                        </p>
                        <p className="mt-1.5 break-words text-sm leading-relaxed break-all text-amber-950 whitespace-pre-wrap">
                          {found.issue}
                        </p>
                      </div>
                    ) : null}
                    {found.fixNotes ? (
                      <div className="min-w-0 overflow-hidden rounded-2xl border border-blue-200/80 bg-blue-50/70 px-4 py-3">
                        <p className="text-[11px] font-semibold tracking-[0.14em] text-blue-700/80 uppercase">
                          What we&rsquo;re fixing
                        </p>
                        <p className="mt-1.5 break-words text-sm leading-relaxed break-all text-blue-950 whitespace-pre-wrap">
                          {found.fixNotes}
                        </p>
                      </div>
                    ) : null}
                  </div>
                  {found.repairs.length > 0 && (
                    <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                      <p className="text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
                        Repair checklist
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {found.repairs.map((r) => (
                          <li key={r.id} className="flex min-w-0 items-start gap-2 text-sm">
                            {r.done ? (
                              <CheckCircle2 size={16} className="mt-0.5 flex-none text-emerald-600" />
                            ) : (
                              <Circle size={16} className="mt-0.5 flex-none text-slate-300" />
                            )}
                            <span
                              className={`min-w-0 break-words break-all ${
                                r.done ? "text-slate-400 line-through" : "text-slate-800"
                              }`}
                            >
                              {r.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Progress */}
              <div className="mt-6 rounded-2xl bg-slate-50 px-4 py-4">
                <div className="mb-2 flex items-end justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-700">Repair progress</p>
                  <p className="text-2xl font-extrabold tabular-nums text-blue-700">{progress}%</p>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-200/80">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-700 transition-all duration-700 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Stages */}
              <ol className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-2">
                {STEPS.map((step, i) => {
                  const done = i < stepIndex || (found.workshopStage === "paid" && i <= stepIndex)
                  const current = i === stepIndex
                  const Icon = step.icon
                  const complete = done || (current && found.workshopStage === "paid")
                  return (
                    <li key={step.key} className="text-center">
                      <span
                        className={`mx-auto grid size-11 place-items-center rounded-full border-2 transition ${
                          complete || current
                            ? "border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-600/25"
                            : "border-slate-200 bg-white text-slate-300"
                        }`}
                      >
                        {complete && !current ? (
                          <CheckCircle2 size={20} aria-hidden="true" />
                        ) : (
                          <Icon size={18} aria-hidden="true" />
                        )}
                      </span>
                      <p className={`mt-2 text-sm font-bold ${current || complete ? "text-slate-900" : "text-slate-400"}`}>
                        {step.title}
                      </p>
                      <p className={`mt-0.5 text-[11px] leading-snug ${current ? "text-slate-500" : "text-slate-400"}`}>
                        {step.text}
                      </p>
                    </li>
                  )
                })}
              </ol>

              {!found.paymentConfirmed && found.invoiceAmount != null && (
                <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 px-4 py-4">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-blue-600 uppercase">Amount to bring</p>
                  <p className="mt-1 text-2xl font-extrabold tracking-tight text-[#010180]">
                    {formatMoney(found.invoiceAmount, found.invoiceCurrency)}
                  </p>
                  {found.invoiceDescription ? (
                    <p className="mt-1 text-sm text-slate-600">{found.invoiceDescription}</p>
                  ) : (
                    <p className="mt-1 text-sm text-slate-600">Please bring this amount when you collect your car.</p>
                  )}
                </div>
              )}

              {found.paymentConfirmed && (
                <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-emerald-600 text-white">
                      <CheckCircle2 size={20} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-bold text-emerald-900">Paid — confirmed by workshop</p>
                      <p className="text-sm text-emerald-800">
                        {found.invoiceNumber ? `${found.invoiceNumber} · ` : ""}
                        {found.invoiceAmount != null
                          ? formatMoney(found.invoiceAmount, found.invoiceCurrency)
                          : "Invoice ready"}
                        {found.paidAt ? ` · ${formatDate(found.paidAt)}` : ""}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={invoiceBusy}
                    onClick={() => void downloadInvoice()}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-70"
                  >
                    {invoiceBusy ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
                    Download invoice
                  </button>
                </div>
              )}

              {found.photos.length > 0 && (
                <div className="mt-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-slate-400 uppercase">Workshop photos</p>
                  <ul className="mt-2 grid grid-cols-3 gap-2">
                    {found.photos.map((p, i) => (
                      <li key={`${p.url}-${i}`} className="overflow-hidden rounded-xl bg-slate-100">
                        <a href={p.url} target="_blank" rel="noopener noreferrer">
                          <img
                            src={p.thumbUrl || p.url}
                            alt={p.caption || "Workshop update"}
                            className="aspect-square w-full object-cover"
                            onError={(e) => {
                              const el = e.currentTarget
                              if (p.url && el.src !== p.url) el.src = p.url
                            }}
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                {formatDate(found.updatedAt) && (
                  <p className="text-xs text-slate-400">Last updated {formatDate(found.updatedAt)}</p>
                )}
                <button
                  type="button"
                  onClick={openChat}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white"
                >
                  <MessageCircle size={15} />
                  Questions? Chat with us
                </button>
              </div>
            </div>
          )}

          {result?.kind === "notfound" && (
            <div
              role="status"
              className="relative mx-auto mt-8 flex max-w-2xl flex-col gap-4 rounded-[1.75rem] border border-amber-200 bg-amber-50 p-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h2 className="font-bold text-amber-900">No job found for that number yet</h2>
                <p className="mt-1 text-sm text-amber-800">
                  Chat with us if you used a different number or still need to book in.
                </p>
              </div>
              <button
                type="button"
                onClick={openChat}
                className="inline-flex flex-none items-center justify-center gap-2 rounded-full bg-amber-900 px-5 py-2.5 text-sm font-semibold text-white"
              >
                <MessageCircle size={16} />
                Chat With Us
              </button>
            </div>
          )}
        </section>

        <section className="mx-auto w-full max-w-4xl px-4 pb-12 sm:px-6 sm:pb-16">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-blue-600 uppercase">How it works</p>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight sm:text-3xl">Simple and clear</h2>
          </div>
          <ul className="mt-5 grid gap-3 sm:mt-8 sm:gap-4 md:grid-cols-3">
            {HOW.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
                <span className="grid size-10 place-items-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={20} />
                </span>
                <p className="mt-3 text-[11px] font-semibold tracking-[0.14em] text-slate-400 uppercase">Step {i + 1}</p>
                <h3 className="mt-1 font-bold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="w-full px-4 pb-24 sm:px-6 sm:pb-16">
          <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-4 rounded-[1.75rem] bg-slate-900 px-5 py-8 text-center text-white sm:px-6 sm:py-10">
            <h2 className="text-xl font-extrabold sm:text-2xl">Need a hand?</h2>
            <p className="max-w-md text-sm text-slate-300">
              Can&rsquo;t find your car, or want to book a new job? Chat with {SITE.name}.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={openChat}
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold hover:bg-blue-500"
              >
                <MessageCircle size={15} />
                Chat With Us
              </button>
              <button
                type="button"
                onClick={() => navigate("/")}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold hover:bg-white/10"
              >
                Back to home
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
