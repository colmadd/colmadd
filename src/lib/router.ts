import { useSyncExternalStore } from "react"

/**
 * Tiny client-side router for the public pages. Switching tabs in the navbar
 * uses history.pushState instead of a full page reload, so the navbar, chat
 * and JS bundle stay alive and only the page content swaps.
 */
const EVENT = "app:navigate"

export function normalizePath(p: string) {
  const clean = p.replace(/\/+$/, "")
  return clean === "" ? "/" : clean
}

export function currentPath() {
  return normalizePath(location.pathname)
}

/** Go to another public page without reloading. Falls back to a normal load for other targets. */
export function navigate(to: string) {
  const url = new URL(to, location.origin)
  if (url.origin !== location.origin) {
    location.href = to
    return
  }
  const same = normalizePath(url.pathname) === currentPath() && url.hash === location.hash
  if (!same) history.pushState(null, "", url.pathname + url.search + url.hash)
  window.dispatchEvent(new Event(EVENT))
}

function subscribe(cb: () => void) {
  window.addEventListener("popstate", cb)
  window.addEventListener(EVENT, cb)
  return () => {
    window.removeEventListener("popstate", cb)
    window.removeEventListener(EVENT, cb)
  }
}

/** The current pathname, updating immediately on navigation and back/forward. */
export function usePath() {
  return useSyncExternalStore(subscribe, currentPath, () => "/")
}
