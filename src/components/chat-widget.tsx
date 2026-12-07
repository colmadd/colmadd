import { useCallback, useEffect, useRef, useState } from "react"
import { CheckCircle2, MessageCircle, RotateCcw, SendHorizontal, UserRound, X } from "lucide-react"

import { BrandIcon } from "@/components/socials"
import { SITE } from "@/config/site"
import { apiUrl } from "@/lib/api"
import { cn } from "@/lib/utils"

type Msg = { role: "user" | "assistant"; content: string; error?: boolean }
type Saved = { sessionId: string; messages: Msg[]; handedOver: boolean }

const STORAGE_KEY = "colmad-chat-v1"
const GREETING = `Hi! I'm the ${SITE.name} assistant. Tell me about your car and what it needs, and I'll make sure our team has everything to help you.`
const QUICK = ["I need a service", "Engine problem", "Get a quote", "Talk to a person"]

function newSession(): Saved {
  return { sessionId: crypto.randomUUID(), messages: [], handedOver: false }
}

function load(): Saved {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Saved
      if (parsed.sessionId && Array.isArray(parsed.messages)) return parsed
    }
  } catch {
    /* ignore corrupt storage */
  }
  return newSession()
}

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [state, setState] = useState<Saved>(load)
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  // lets other parts of the page (e.g. the "Contact" nav item) open the chat
  useEffect(() => {
    const openChat = () => setOpen(true)
    window.addEventListener("open-chat", openChat)
    return () => window.removeEventListener("open-chat", openChat)
  }, [])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" })
  }, [state.messages, loading, open])

  const send = useCallback(
    async (text: string) => {
      const content = text.trim()
      if (!content || loading) return
      const next: Msg[] = [...state.messages, { role: "user", content }]
      setState((s) => ({ ...s, messages: next }))
      setInput("")
      setLoading(true)
      try {
        const res = await fetch(apiUrl("/api/chat"), {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            sessionId: state.sessionId,
            messages: next.filter((m) => !m.error).map(({ role, content }) => ({ role, content })),
          }),
        })
        const data = await res.json().catch(() => ({}))
        if (!res.ok) throw new Error(data.error ?? "Request failed")
        setState((s) => ({
          ...s,
          handedOver: s.handedOver || !!data.handedOver,
          messages: [...next, { role: "assistant", content: data.reply }],
        }))
      } catch (err) {
        const reason = err instanceof Error ? err.message : "Something went wrong."
        setState((s) => ({
          ...s,
          messages: [
            ...next,
            {
              role: "assistant",
              error: true,
              content: `${reason} You can also reach us on WhatsApp.`,
            },
          ],
        }))
      } finally {
        setLoading(false)
      }
    },
    [loading, state.messages, state.sessionId]
  )

  const reset = () => {
    if (loading) return
    setState(newSession())
    setInput("")
  }

  const started = state.messages.length > 0

  return (
    <div className="fixed right-4 bottom-[max(1.1rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-2.5 font-sans sm:right-5 sm:bottom-5 sm:gap-3">
      {open && (
        <section
          role="dialog"
          aria-label={`Chat with ${SITE.name}`}
          className="flex h-[min(34rem,calc(100vh-7rem))] w-[min(23rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-slate-900/10 bg-white shadow-2xl shadow-slate-900/20"
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        >
          <header className="flex items-center gap-3 bg-gradient-to-r from-blue-700 to-blue-600 px-4 py-3 text-white">
            <span className="grid size-9 place-items-center rounded-full bg-white/15">
              <MessageCircle className="size-5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{SITE.name} assistant</p>
              <p className="truncate text-xs text-blue-100">{SITE.tagline}</p>
            </div>
            <button
              type="button"
              onClick={reset}
              title="Start a new chat"
              aria-label="Start a new chat"
              className="grid size-8 place-items-center rounded-full text-blue-100 transition hover:bg-white/15 hover:text-white"
            >
              <RotateCcw className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="grid size-8 place-items-center rounded-full text-blue-100 transition hover:bg-white/15 hover:text-white"
            >
              <X className="size-5" />
            </button>
          </header>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-slate-50 px-4 py-4" aria-live="polite">
            <Bubble role="assistant">{GREETING}</Bubble>
            {state.messages.map((m, i) => (
              <Bubble key={i} role={m.role} error={m.error}>
                {m.content}
              </Bubble>
            ))}
            {loading && (
              <div className="flex w-fit items-center gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm" aria-label="Typing">
                {[0, 150, 300].map((d) => (
                  <span
                    key={d}
                    className="size-1.5 animate-bounce rounded-full bg-slate-400"
                    style={{ animationDelay: `${d}ms` }}
                  />
                ))}
              </div>
            )}
            {!started && (
              <div className="flex flex-wrap gap-2 pt-1">
                {QUICK.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => send(q)}
                    className="rounded-full border border-blue-600/30 bg-white px-3 py-1.5 text-xs font-medium text-blue-700 transition hover:bg-blue-50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {state.handedOver && (
            <div className="flex items-center gap-2 border-t border-emerald-200 bg-emerald-50 px-4 py-2 text-xs text-emerald-800">
              <CheckCircle2 className="size-4 shrink-0" aria-hidden />
              Our team has your details and will contact you shortly.
            </div>
          )}

          <form
            className="flex items-center gap-2 border-t border-slate-900/10 bg-white p-3"
            onSubmit={(e) => {
              e.preventDefault()
              void send(input)
            }}
          >
            {started && !state.handedOver && (
              <button
                type="button"
                onClick={() => send("I'd like to speak to a person")}
                title="Talk to a person"
                aria-label="Talk to a person"
                className="grid size-9 shrink-0 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <UserRound className="size-5" />
              </button>
            )}
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={1000}
              placeholder="Type your message…"
              aria-label="Your message"
              className="min-w-0 flex-1 rounded-full border border-slate-900/15 bg-slate-50 px-4 py-2 text-sm outline-none transition focus:border-blue-600 focus:bg-white"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send"
              className="grid size-9 shrink-0 place-items-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <SendHorizontal className="size-4" />
            </button>
          </form>
          <p className="bg-white px-4 pb-3 text-[11px] leading-snug text-slate-400">
            By chatting you agree we may store your details to help with your enquiry. AI replies can be wrong — our team
            confirms prices and bookings.
          </p>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Chat with us"}
        aria-expanded={open}
        className="grid size-12 place-items-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/40 transition hover:scale-105 hover:bg-blue-700 sm:size-14"
      >
        {open ? <X className="size-5 sm:size-6" /> : <MessageCircle className="size-5 sm:size-6" />}
      </button>

      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event("open-whatsapp"))}
        aria-label="WhatsApp us for quotes and inquiries"
        title="WhatsApp — quotes & inquiries · 078 221 6944"
        className="grid size-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-600/35 transition hover:scale-105 hover:bg-[#1ebe57] sm:size-14"
      >
        <BrandIcon id="whatsapp" className="size-6 text-white sm:size-7" />
      </button>
    </div>
  )
}

function Bubble({
  role,
  error,
  children,
}: {
  role: "user" | "assistant"
  error?: boolean
  children: React.ReactNode
}) {
  const mine = role === "user"
  return (
    <div className={cn("flex", mine && "justify-end")}>
      <p
        className={cn(
          "max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm",
          mine
            ? "rounded-br-md bg-blue-600 text-white"
            : "rounded-bl-md bg-white text-slate-800",
          error && "border border-red-200 bg-red-50 text-red-700"
        )}
      >
        {children}
      </p>
    </div>
  )
}
