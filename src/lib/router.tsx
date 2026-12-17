import { useEffect, useRef, type ReactNode, type AnchorHTMLAttributes } from 'react'
import { BrowserRouter, MemoryRouter, Link, useLocation, useNavigate } from 'react-router'
import { hashForPath, pathForHash } from '../data/routes'

/** 'hash' keeps the address in a plain #name (needed in sandboxed previews); 'browser' uses real paths. */
export const ROUTER_MODE: 'hash' | 'browser' = import.meta.env.VITE_ROUTER === 'hash' ? 'hash' : 'browser'

function currentHashPath() {
  const h = window.location.hash.replace(/^#/, '')
  return h ? pathForHash(h) : '/'
}

/** Keeps a memory router and window.location.hash in step, in both directions. */
function HashSync() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const pathRef = useRef(pathname)
  pathRef.current = pathname

  useEffect(() => {
    const want = hashForPath(pathname)
    if (window.location.hash.replace(/^#/, '') !== want) window.location.hash = want
  }, [pathname])

  useEffect(() => {
    const onHash = () => {
      const p = currentHashPath()
      if (p !== pathRef.current) navigate(p)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [navigate])
  return null
}

export function AppRouter({ children }: { children: ReactNode }) {
  if (ROUTER_MODE === 'browser') return <BrowserRouter>{children}</BrowserRouter>
  return (
    <MemoryRouter initialEntries={[currentHashPath()]}>
      <HashSync />
      {children}
    </MemoryRouter>
  )
}

type AProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { to: string }

/** Internal link. In hash mode it renders a real #name href so it can be copied and opened in a new tab. */
export function A({ to, children, ...rest }: AProps) {
  if (ROUTER_MODE === 'hash') {
    return <a href={`#${hashForPath(to)}`} {...rest}>{children}</a>
  }
  return <Link to={to} {...rest}>{children}</Link>
}

export function useGo() {
  const navigate = useNavigate()
  return (to: string) => navigate(to)
}
