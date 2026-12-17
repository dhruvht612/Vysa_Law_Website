import { useSyncExternalStore } from 'react'

export type SlotId = 'hero' | 'portrait' | 'office'
export interface Slot { src: string; alt: string; x: number; y: number }
export const slots: { id: SlotId; label: string; where: string; shape: string; path: string; aspect: string; advice: string }[] = [
  { id: 'hero', label: 'Home page picture', where: 'Replaces the drawing beside the headline on the home page.', shape: 'Tall, about 5 wide by 6 high', path: '/', aspect: '5 / 6', advice: 'A calm photo of the office or a street scene works best. Keep faces and text away from the edges.' },
  { id: 'portrait', label: 'Portrait of Trupti Vyas', where: 'Home page attorney section and the attorney profile.', shape: 'Portrait, 4 wide by 5 high', path: '/attorney/trupti-vyas', aspect: '4 / 5', advice: 'Only use a photo the firm has approved, with Trupti Vyas’s consent.' },
  { id: 'office', label: 'Office or building', where: 'Contact page.', shape: 'Landscape, 3 wide by 2 high', path: '/contact', aspect: '3 / 2', advice: 'Helps visitors recognise the entrance at 90 Eastern Ave.' },
]

export const textFields: { key: string; label: string; where: string; fallback: string; max: number; path: string; multiline: boolean; hint?: string }[] = [
  { key: 'home.headline', label: 'Home page headline', where: 'Top of the home page.', fallback: 'Practical solutions to *real-world* legal problems.', max: 90, path: '/', multiline: false, hint: 'Put *stars* around a word to set it in italics.' },
  { key: 'home.intro', label: 'Home page introduction', where: 'Under the headline.', fallback: 'Vyas Law is a law firm in Brampton, Ontario. It handles real estate, family, civil litigation, business, wills and estates, and immigration matters.', max: 260, path: '/', multiline: true },
  { key: 'home.attorney', label: 'Attorney summary', where: 'Home page, under her name.', fallback: 'She began practising in 2000 at a law firm in Gujarat, in civil and family law, and now runs Vyas Law from Eastern Avenue in Brampton.', max: 300, path: '/', multiline: true },
  { key: 'firm.tagline', label: 'Footer line', where: 'Bottom of every page.', fallback: 'Practical solutions to real-world legal problems.', max: 80, path: '/', multiline: false },
]

interface State { media: Partial<Record<SlotId, Slot>>; text: Record<string, string> }
const KEY = 'vyas-site-editor-v1'
let state: State = { media: {}, text: {} }
try { const raw = localStorage.getItem(KEY); if (raw) { const s = JSON.parse(raw) as State; if (s?.media && s?.text) state = s } } catch { /* memory only */ }
const listeners = new Set<() => void>()
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l) } }
/** Returns false when the browser refused to store it (usually: storage full). */
function commit(next: State): boolean {
  let ok = true
  try { localStorage.setItem(KEY, JSON.stringify(next)) } catch { ok = false }
  state = next
  listeners.forEach((l) => l())
  return ok
}

export const useSlot = (id: SlotId) => useSyncExternalStore(subscribe, () => state.media[id])
export const useText = (key: string, fallback: string) => useSyncExternalStore(subscribe, () => state.text[key] ?? fallback)
export const useSiteState = () => useSyncExternalStore(subscribe, () => state)

export const siteActions = {
  setSlot: (id: SlotId, s: Slot) => commit({ ...state, media: { ...state.media, [id]: s } }),
  clearSlot: (id: SlotId) => { const m = { ...state.media }; delete m[id]; return commit({ ...state, media: m }) },
  setText: (key: string, v: string) => commit({ ...state, text: { ...state.text, [key]: v } }),
  clearText: (key: string) => { const t = { ...state.text }; delete t[key]; return commit({ ...state, text: t }) },
  resetAll: () => commit({ media: {}, text: {} }),
}

/** Reads a picked file, rejects anything but jpeg/png/webp, and returns a smaller, orientation-corrected JPEG. */
export async function prepareImage(file: File): Promise<string> {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) throw new Error('Please choose a JPEG, PNG or WebP picture.')
  if (file.size > 15 * 1024 * 1024) throw new Error('That file is over 15 MB. Please choose a smaller one.')
  const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' })
  const max = 1600
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height))
  const c = document.createElement('canvas')
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k)
  const g = c.getContext('2d')
  if (!g) throw new Error('This browser cannot prepare pictures.')
  g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height)
  g.drawImage(bmp, 0, 0, c.width, c.height)
  bmp.close()
  return c.toDataURL('image/jpeg', 0.84)
}

/** Turns `*word*` into italics. No other markup is allowed, so edited text cannot inject HTML. */
export function parseEm(text: string): (string | { em: string })[] {
  return text.split(/(\*[^*]+\*)/g).filter(Boolean).map((p) => (p.startsWith('*') && p.endsWith('*') && p.length > 2 ? { em: p.slice(1, -1) } : p))
}
