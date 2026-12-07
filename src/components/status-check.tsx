import { useState } from "react"
import { CheckCircle2, ClipboardCheck, MessageCircle, Phone, Search, XCircle } from "lucide-react"

import { apiUrl } from "@/lib/api"

type Status = "new" | "contacted" | "closed"

const STATUS_LABEL: Record<Status, string> = {
  new: "Received — our team will contact you shortly",
  contacted: "Our team has contacted you",
  closed: "Completed — your car is ready for collection",
}

type Result =
  | { kind: "found"; status: Status; vehicle: { make: string; model: string; year: string }; updatedAt: string }
  | { kind: "notfound" }

export function StatusCheck() {
  const [phone, setPhone] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<Result | null>(null)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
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
        setResult({ kind: "found", status: data.status, vehicle: data.vehicle, updatedAt: data.updatedAt })
      } else {
        setResult({ kind: "notfound" })
      }
    } catch {
      setError("Could not reach the server. Please check your connection and try again.")
    } finally {
      setLoading(false)
    }
  }

  const vehicleName =
    result?.kind === "found"
      ? [result.vehicle.make, result.vehicle.model, result.vehicle.year].filter(Boolean).join(" ")
      : ""

  return (
    <div className="status-card">
      <form className="status-form" onSubmit={submit}>
        <label className="status-field">
          <Phone size={18} aria-hidden="true" />
          <input
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Phone number used when contacting us"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-label="Phone number"
          />
        </label>
        <button className="btn primary" type="submit" disabled={loading}>
          <Search size={16} aria-hidden="true" />
          {loading ? "Checking…" : "Check Status"}
        </button>
      </form>

      {error && (
        <p className="status-msg status-msg-error" role="alert">
          <XCircle size={16} aria-hidden="true" />
          {error}
        </p>
      )}

      {result?.kind === "found" && (
        <div className="status-msg status-msg-ok" role="status">
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>
            <strong>{vehicleName || "Your car"}</strong>
            <br />
            {STATUS_LABEL[result.status]}
          </span>
        </div>
      )}

      {result?.kind === "notfound" && (
        <div className="status-msg status-msg-warn" role="status">
          <ClipboardCheck size={18} aria-hidden="true" />
          <span>
            No job found for that number yet. If you have not contacted us, or used a
            different number, chat with us below and we will get you booked in.
          </span>
        </div>
      )}

      <button
        className="btn ghost status-chat"
        type="button"
        onClick={() => window.dispatchEvent(new Event("open-chat"))}
      >
        <MessageCircle size={16} aria-hidden="true" />
        Chat With Us
      </button>
    </div>
  )
}
