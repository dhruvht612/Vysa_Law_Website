// Optional, cookieless visit counting with Plausible. Off unless VITE_PLAUSIBLE_DOMAIN is set at build time.
// No personal details are ever sent: events carry only a name and, for the form, the step number.
type Plausible = (name: string, opts?: { props?: Record<string, string | number> }) => void
const domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN
export const analyticsOn = Boolean(domain)

export function initAnalytics() {
  if (!domain || document.querySelector('script[data-analytics]')) return
  const s = document.createElement('script')
  s.defer = true
  s.dataset.domain = domain
  s.dataset.analytics = 'plausible'
  s.src = 'https://plausible.io/js/script.js'
  document.head.appendChild(s)
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href^="tel:"]')
    if (a) track('Phone click')
  })
}

export function track(name: string, props?: Record<string, string | number>) {
  try { (window as unknown as { plausible?: Plausible }).plausible?.(name, props ? { props } : undefined) } catch { /* analytics must never break the page */ }
}
