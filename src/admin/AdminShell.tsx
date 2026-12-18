import type { ReactNode } from 'react'
import { useLocation } from 'react-router'
import { BarChart3, CalendarClock, ImagePlus, Inbox, LayoutDashboard, FileText, Settings as Cog, LogOut, ArrowUpRight } from 'lucide-react'
import { A } from '../lib/router'
import { Seo } from '../lib/seo'
import { setEntered, useEntered, useAdmin } from './store'
import { Notice } from './ui'

const nav = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard },
  { to: '/admin/enquiries', label: 'Enquiries', icon: Inbox },
  { to: '/admin/appointments', label: 'Appointments', icon: CalendarClock },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/admin/site', label: 'Site editor', icon: ImagePlus },
  { to: '/admin/articles', label: 'Articles', icon: FileText },
  { to: '/admin/settings', label: 'Settings', icon: Cog },
]

function SignIn() {
  return (
    <div className="grid min-h-svh md:grid-cols-2">
      <div className="on-dark flex flex-col justify-between bg-burgundy p-8 text-ivory md:p-14">
        <A to="/" className="font-serif text-[2rem] leading-none no-underline">Vyas Law</A>
        <p className="display m-0 max-w-[14ch] text-[clamp(2.5rem,5vw,4.5rem)]">The front office, in one place.</p>
        <p className="m-0 text-[0.9375rem] text-ivory/80">Staff area. Not linked from the public site.</p>
      </div>
      <div className="flex items-center p-8 md:p-14">
        <div className="w-full max-w-[26rem]">
          <h1 className="display m-0 text-[clamp(2rem,3vw,2.5rem)]">Sign in</h1>
          <div className="mt-6"><Notice>This build has no server, so there is no real sign-in. The button opens a demo with sample enquiries. Real access control must be added on the server before this is used with client information.</Notice></div>
          <button type="button" className="btn mt-8 w-full justify-center" onClick={() => setEntered(true)}>Open the demo workspace</button>
        </div>
      </div>
    </div>
  )
}

export function AdminShell({ title, children, actions }: { title: string; children: ReactNode; actions?: ReactNode }) {
  const entered = useEntered()
  const { pathname } = useLocation()
  const { enquiries } = useAdmin()
  const fresh = enquiries.filter((e) => e.status === 'new').length
  return (
    <>
      <Seo title={`${title} | Vyas Law staff`} description="Vyas Law staff area." path={pathname} noindex />
      {!entered ? <SignIn /> : (
        <div className="min-h-svh md:grid md:grid-cols-[15rem_1fr]">
          <aside className="on-dark bg-ink text-ivory md:sticky md:top-0 md:flex md:h-svh md:flex-col md:justify-between md:py-8">
            <div>
              <div className="flex items-center justify-between px-5 py-4 md:block md:px-6 md:py-0">
                <A to="/admin" className="font-serif text-[1.75rem] leading-none no-underline">Vyas Law</A>
                <span className="text-[0.8125rem] text-ivory/70 md:mt-2 md:block">Staff area · demo</span>
              </div>
              <nav aria-label="Staff" className="flex gap-1 overflow-x-auto px-3 pb-3 md:mt-8 md:block md:overflow-visible md:px-3 md:pb-0">
                {nav.map((n) => {
                  const on = n.to === '/admin' ? pathname === '/admin' : pathname.startsWith(n.to)
                  return (
                    <A key={n.to} to={n.to} aria-current={on ? 'page' : undefined}
                      className={`flex min-h-11 flex-none items-center gap-3 px-3 text-[0.9375rem] no-underline transition-colors duration-200 md:w-full ${on ? 'bg-ivory !text-ink' : '!text-ivory hover:bg-ivory/10'}`}>
                      <n.icon size={18} strokeWidth={1.5} aria-hidden="true" />
                      <span>{n.label}</span>
                      {n.to === '/admin/enquiries' && fresh > 0 && <span className={`ml-auto border px-1.5 text-[0.8125rem] ${on ? 'border-ink' : 'border-ivory/60'}`}>{fresh}<span className="sr-only"> new</span></span>}
                    </A>
                  )
                })}
              </nav>
            </div>
            <div className="hidden px-3 md:block">
              <A to="/" className="flex min-h-11 items-center gap-3 px-3 text-[0.9375rem] text-ivory no-underline hover:bg-ivory/10"><ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />View website</A>
              <button type="button" onClick={() => setEntered(false)} className="flex min-h-11 w-full cursor-pointer items-center gap-3 bg-transparent px-3 text-left text-[0.9375rem] text-ivory hover:bg-ivory/10"><LogOut size={18} strokeWidth={1.5} aria-hidden="true" />Leave demo</button>
            </div>
          </aside>
          <div className="min-w-0 px-5 pb-16 pt-6 md:px-10 md:pt-10">
            <div className="mb-8"><Notice>Sample data. Nothing here is a real client, and changes are kept only in this browser.</Notice></div>
            <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
              <h1 className="display m-0 text-[clamp(2rem,3.4vw,2.75rem)]">{title}</h1>
              {actions}
            </div>
            {children}
          </div>
        </div>
      )}
    </>
  )
}
