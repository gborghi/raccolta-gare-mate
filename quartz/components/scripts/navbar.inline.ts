// Measure the real masthead height into --navbar-h so the sticky sidebars / search
// popout offset correctly under the full-width navbar (rendered at <body> level by
// renderPage.tsx). Self-registers; runs on load, resize and SPA "nav".
function setNavH() {
  const n = document.querySelector(".navbar") as HTMLElement | null
  if (n) document.documentElement.style.setProperty("--navbar-h", n.offsetHeight + "px")
}
setNavH()
window.addEventListener("resize", setNavH)
document.addEventListener("nav", setNavH)

// Rename the graph panel label "Vista grafico" -> "Vista grafo" (override the
// community graph plugin's it-IT i18n string without forking the plugin).
function fixGraphLabel() {
  document.querySelectorAll(".graph > h3").forEach((h) => {
    if (h.textContent === "Vista grafico") h.textContent = "Vista grafo"
  })
}
fixGraphLabel()
document.addEventListener("nav", fixGraphLabel)

// Left-sidebar toggle. Preference is persisted in localStorage and reflected as a
// `left-collapsed` class on <html> and <body>; custom.scss reflows the grid to
// reclaim the column and clips the sidebar to nothing (the fixed search modal
// still escapes, exactly like on the home page). The class is also applied on
// <html> by an inline <head> script so the first paint already matches the
// saved state (no flash). Re-applied on every SPA nav because micromorph
// re-renders <body> from the server HTML, which never carries the class.
const LEFT_KEY = "raccolta-left-collapsed"
const isMobile = () => window.matchMedia("(max-width: 799px)").matches
function initialLeftCollapsed(): boolean {
  const preset = (window as any).__rgmLeftCollapsed
  if (typeof preset === "boolean") return preset
  try {
    const v = localStorage.getItem(LEFT_KEY)
    return isMobile() ? true : v === "1"
  } catch {
    return isMobile()
  }
}
let leftCollapsed = initialLeftCollapsed()
function applyLeftCollapsed() {
  document.documentElement.classList.toggle("left-collapsed", leftCollapsed)
  document.body.classList.toggle("left-collapsed", leftCollapsed)
  const btn = document.querySelector(".navbar-toggle-left")
  if (btn) {
    btn.setAttribute("aria-expanded", String(!leftCollapsed))
    btn.setAttribute(
      "aria-label",
      leftCollapsed ? "Mostra la barra laterale" : "Nascondi la barra laterale",
    )
  }
}
applyLeftCollapsed()
document.addEventListener("nav", applyLeftCollapsed)

// Masthead lens -> search modal. The modal (and its hidden `.search-button` host) is
// built by searchDepth.inline.ts; if the lens is tapped before that script has run
// (slow phone, big bundle) the tap used to vanish. Now the request is remembered
// (`__rgmSearchPending`, consumed by searchDepth once its UI exists) and, if nothing
// opens within a moment, we fall back to the /cerca page, which carries the same
// search. Never a dead tap.
function openSearchFromLens() {
  const w = window as any
  const btn = document.querySelector(".search-button") as HTMLElement | null
  // searchDepth clears the flag when the modal opens. If nothing opens within 2 s (stale
  // cached script, slow phone, script error) go to /cerca instead of a dead tap.
  w.__rgmSearchPending = true
  if (btn) btn.click()
  window.setTimeout(() => {
    if (!w.__rgmSearchPending) return
    w.__rgmSearchPending = false
    if (/\/cerca(\.html)?\/?$/.test(location.pathname)) {
      ;(document.querySelector(".cerca-searchbar input, .qtable-search") as HTMLElement | null)?.focus()
      return
    }
    const base = (document.body && document.body.dataset.basepath) || w.__basepath || ""
    window.location.assign(`${base}/cerca`)
  }, 2000)
}

// Wire the two masthead icon buttons to the existing Quartz controls that live in the
// left sidebar (search modal + darkmode). We delegate on `document` — which persists
// across SPA navigations — so a single listener keeps working without rebinding, and no
// search/theme logic is duplicated here. The theme button's sun/moon glyphs are swapped
// purely by CSS off `:root[saved-theme]`, so a click that flips the attribute is enough.
if (!(window as any).__navbarToolsBound) {
  ;(window as any).__navbarToolsBound = true
  document.addEventListener("click", (e) => {
    const el = e.target as HTMLElement | null
    if (!el) return
    if (el.closest(".navbar-search")) {
      e.preventDefault()
      openSearchFromLens()
    } else if (el.closest(".navbar-dark")) {
      e.preventDefault()
      ;(document.querySelector(".darkmode") as HTMLElement | null)?.click()
    } else if (el.closest(".navbar-toggle-left")) {
      e.preventDefault()
      leftCollapsed = !leftCollapsed
      try {
        localStorage.setItem(LEFT_KEY, leftCollapsed ? "1" : "0")
      } catch {}
      ;(window as any).__rgmLeftCollapsed = leftCollapsed
      applyLeftCollapsed()
    }
  })
}
