import { useSlot, type SlotId } from '../lib/siteContent'

/** Shows a picture chosen in the staff area, or nothing when none has been chosen. */
export function SlotImage({ id, className = '', eager = false }: { id: SlotId; className?: string; eager?: boolean }) {
  const s = useSlot(id)
  if (!s) return null
  return <img src={s.src} alt={s.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className={`block w-full object-cover ${className}`} style={{ objectPosition: `${s.x}% ${s.y}%` }} />
}
