import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { X } from 'lucide-react'
import { A } from '../lib/router'
import { announcement, type Announcement as Notice } from '../data/announcement'
import { today } from '../data/consultation'
import { Arrow } from './ui'

const KEY = 'vyas-announcement-dismissed'
const dismissed = () => { try { return localStorage.getItem(KEY) } catch { return null } }
const showable = (n: Notice | null): n is Notice =>
  !!n && !(n.until && n.until < today()) && !(n.dismissible !== false && dismissed() === n.id)

/** Notice strip above the header, after Watermelon announcement-4. Renders nothing unless src/data/announcement.ts sets one. */
export function Announcement({ notice = announcement }: { notice?: Notice | null }) {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(() => showable(notice))
  const close = () => {
    setOpen(false)
    try { if (notice) localStorage.setItem(KEY, notice.id) } catch { /* storage unavailable: hidden for this visit only */ }
  }
  return (
    <AnimatePresence initial={false}>
      {open && notice && (
        <motion.div key={notice.id} role="region" aria-label="Notice from the firm" className="overflow-hidden border-b border-hair bg-stone"
          exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
          <div className="wrap relative flex min-h-11 flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2.5 pr-14 text-center text-[0.9375rem] sm:pl-14">
            <p className="m-0 text-balance">{notice.text}</p>
            {notice.link && <>
              <span aria-hidden="true" className="hidden h-1 w-1 bg-burgundy sm:block" />
              <A to={notice.link.to} className="group link inline-flex items-center gap-2 whitespace-nowrap no-underline">{notice.link.label}<Arrow className="transition-transform duration-300 group-hover:translate-x-0.5" /></A>
            </>}
            {notice.dismissible !== false && (
              <button type="button" onClick={close} aria-label="Dismiss this notice"
                className="absolute right-1 top-1/2 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-content-center bg-transparent text-ink transition-opacity duration-200 hover:opacity-60 sm:right-3">
                <X size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
