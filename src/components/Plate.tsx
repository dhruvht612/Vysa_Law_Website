import type { CSSProperties, ReactNode } from 'react'

export type PlateKind = 'door' | 'house' | 'table' | 'bridge' | 'frame' | 'arch' | 'stair' | 'court'

const boxes: Partial<Record<PlateKind, string>> = { court: '0 0 1440 420' }

type Vars = CSSProperties & { '--i'?: number }
const rect = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`
const circle = (cx: number, cy: number, r: number) => `M${cx + r} ${cy}a${r} ${r} 0 1 0 ${-2 * r} 0a${r} ${r} 0 1 0 ${2 * r} 0`
const pt = (cx: number, cy: number, r: number, deg: number) => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)] as const
const f = (n: number) => Math.round(n * 10) / 10

/** Builds the SVG children of one section drawing. Each stroke draws itself in order; filled "poche" (the solid colour architects use for cut material) fades in behind. */
function build(kind: PlateKind): ReactNode[] {
  const out: ReactNode[] = []
  let i = 0
  const ln = (d: string, cls = '') => out.push(<path key={out.length} d={d} pathLength={1} className={`ln ${cls}`} style={{ '--i': i++ } as Vars} />)
  const fl = (d: string, evenodd = false) => out.push(<path key={out.length} d={d} fillRule={evenodd ? 'evenodd' : undefined} className="fl" style={{ '--i': i++ } as Vars} />)
  const lt = (d: string) => out.push(<path key={out.length} d={d} className="lt" style={{ '--i': i++ } as Vars} />)
  const tick = (x: number, y: number) => ln(`M${x - 6} ${y + 6}L${x + 6} ${y - 6}`)

  switch (kind) {
    case 'door': {
      fl(rect(24, 24, 432, 476) + rect(170, 170, 140, 330), true)
      lt(rect(170, 170, 140, 330))
      ln(rect(158, 158, 164, 342))
      ln('M170 170L246 188V488L170 500Z')
      ln('M182 198L234 206V296L182 292Z', 'thin')
      ln('M182 318L234 314V468L182 476Z', 'thin')
      ln(circle(240, 342, 3), 'thin')
      ln('M0 500H480')
      ln('M150 512H330', 'thin')
      lt('M170 500H310L362 546H118Z')
      ln('M196 500L160 546M226 500L214 546M256 500L268 546M286 500L322 546', 'thin')
      ln('M364 170V500', 'thin'); tick(364, 170); tick(364, 500)
      ln('M322 170H376', 'thin')
      break
    }
    case 'house': {
      ln('M0 470H480')
      fl(rect(90, 452, 300, 18))
      fl(rect(90, 262, 18, 60)); fl(rect(90, 372, 18, 80))
      fl(rect(372, 262, 18, 90))
      fl(rect(108, 350, 264, 12))
      fl('M64 262L240 118L416 262H390L240 144L90 262Z')
      ln('M300 152V96H326V168')
      ln('M86 322H112M86 372H112M99 322V372', 'thin')
      ln('M372 352H392M390 452H412V461H430V470', 'thin')
      ln('M240 144L150 262M240 144L330 262M240 362V452', 'thin')
      lt(rect(108, 362, 264, 90))
      ln('M90 504H390', 'thin'); tick(90, 504); tick(390, 504)
      break
    }
    case 'table': {
      // Family law: a refined balance / scales motif, architectural and calm.
      ln('M0 500H480')
      fl(rect(70, 452, 340, 18))
      fl(rect(226, 170, 28, 282))
      ln(rect(218, 452, 44, 26), 'thin')
      ln('M240 170V128', 'thin')
      ln('M150 176H330')
      ln('M150 176L122 290M150 176L178 290M330 176L302 290M330 176L358 290')
      ln('M122 290Q150 338 178 290Z')
      ln('M302 290Q330 338 358 290Z')
      fl('M122 290Q150 338 178 290Z')
      fl('M302 290Q330 338 358 290Z')
      ln('M136 290Q150 322 164 290', 'thin')
      ln('M316 290Q330 322 344 290', 'thin')
      ln(circle(240, 152, 18), 'thin')
      ln('M240 140V164M228 152H252', 'thin')
      ln('M104 356H216M264 356H376', 'thin')
      ln('M104 372H196M284 372H376', 'thin')
      lt(rect(120, 392, 240, 60))
      ln(rect(120, 392, 240, 60))
      ln('M240 392V452', 'thin')
      ln('M70 536H410', 'thin'); tick(70, 536); tick(410, 536)
      break
    }
    case 'bridge': {
      // Civil litigation: courthouse / courtroom architecture.
      ln('M0 500H480')
      fl(rect(60, 460, 360, 20))
      fl(rect(84, 430, 312, 16))
      fl(rect(84, 214, 312, 20))
      ln(rect(84, 214, 312, 20))
      for (let k = 0; k < 6; k++) {
        const x = 104 + k * 48
        fl(rect(x, 234, 24, 196))
        ln(rect(x, 234, 24, 196))
        ln(`M${x + 7} 242V422M${x + 17} 242V422`, 'thin')
        ln(rect(x - 4, 226, 32, 8), 'thin')
        ln(rect(x - 4, 430, 32, 8), 'thin')
      }
      fl('M60 214L240 96L420 214Z')
      lt('M90 206L240 118L390 206Z')
      ln('M90 206L240 118L390 206Z', 'thin')
      ln(rect(96, 186, 288, 10), 'thin')
      ln(circle(240, 164, 18), 'thin')
      ln('M240 152V176M233 176H247M228 160H252M228 160L224 168M228 160L232 168M252 160L248 168M252 160L256 168', 'thin')
      lt(rect(190, 320, 100, 110))
      ln(rect(190, 320, 100, 110))
      ln('M240 320V430', 'thin')
      ln('M60 536H420', 'thin'); tick(60, 536); tick(420, 536)
      break
    }
    case 'frame': {
      // Business law: geometric corporate building.
      ln('M0 500H480')
      fl(rect(96, 130, 170, 370))
      ln(rect(96, 130, 170, 370))
      fl(rect(266, 210, 118, 290))
      ln(rect(266, 210, 118, 290))
      fl(rect(126, 100, 40, 30))
      ln(rect(126, 100, 40, 30))
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 3; c++) {
          const x = 116 + c * 46
          const y = 160 + r * 58
          lt(rect(x, y, 28, 34))
          ln(rect(x, y, 28, 34), 'thin')
        }
      }
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 2; c++) {
          const x = 286 + c * 40
          const y = 244 + r * 56
          lt(rect(x, y, 24, 30))
          ln(rect(x, y, 24, 30), 'thin')
        }
      }
      lt(rect(156, 430, 50, 70))
      ln(rect(156, 430, 50, 70))
      ln('M300 430H360M300 450H348M300 470H360', 'thin')
      ln('M96 130H266M266 210H384', 'thin')
      ln('M72 536H408', 'thin'); tick(72, 536); tick(408, 536)
      break
    }
    case 'arch': {
      const cx = 240, cy = 300
      const archPath = `M170 500V${cy}A70 70 0 0 1 310 ${cy}V500Z`
      fl(rect(40, 70, 400, 430) + archPath, true)
      lt(archPath)
      ln(`M${cx - 92} ${cy}A92 92 0 0 1 ${cx + 92} ${cy}`, 'thin')
      for (let k = 1; k <= 7; k++) {
        const [x1, y1] = pt(cx, cy, 70, k * 22.5), [x2, y2] = pt(cx, cy, 92, k * 22.5)
        ln(`M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`, 'thin')
      }
      ln('M0 500H480'); ln(rect(150, 500, 180, 10), 'thin')
      ln('M170 440H310')
      ln(rect(214, 394, 52, 46)); ln('M222 406H258M222 416H258M222 426H244', 'thin')
      break
    }
    case 'stair': {
      // Immigration: architectural gateway / doorway.
      ln('M0 500H480')
      fl(rect(56, 140, 52, 360))
      fl(rect(372, 140, 52, 360))
      fl(rect(56, 118, 368, 28))
      ln(rect(56, 118, 368, 28))
      ln(rect(44, 488, 392, 12), 'thin')
      const ax = 130, ay = 500, aw = 220, ah = 290
      ln(`M${ax} ${ay}V${ay - ah + 110}A${aw / 2} ${aw / 2} 0 0 1 ${ax + aw} ${ay - ah + 110}V${ay}`)
      const ix = ax + 28, iw = aw - 56, ih = ah - 30
      lt(`M${ix} ${ay}V${ay - ih + 90}A${iw / 2} ${iw / 2} 0 0 1 ${ix + iw} ${ay - ih + 90}V${ay}Z`)
      ln(`M${ix} ${ay}V${ay - ih + 90}A${iw / 2} ${iw / 2} 0 0 1 ${ix + iw} ${ay - ih + 90}V${ay}`, 'thin')
      for (let k = 1; k <= 6; k++) {
        const a = k * 25.7
        const r1 = iw / 2, r2 = aw / 2
        const cxm = 240, cym = ay - ih + 90
        const x1 = cxm + r1 * Math.cos(((180 - a) * Math.PI) / 180)
        const y1 = cym - r1 * Math.sin(((180 - a) * Math.PI) / 180)
        const x2 = cxm + r2 * Math.cos(((180 - a) * Math.PI) / 180)
        const y2 = cym - r2 * Math.sin(((180 - a) * Math.PI) / 180)
        ln(`M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`, 'thin')
      }
      fl(rect(210, 360, 60, 140))
      ln(rect(210, 360, 60, 140))
      ln('M240 360V500', 'thin')
      ln(circle(250, 434, 3), 'thin')
      ln('M150 500H330M164 486H316M178 472H302', 'thin')
      fl(rect(228, 188, 24, 28))
      ln(rect(228, 188, 24, 28))
      ln('M56 536H424', 'thin'); tick(56, 536); tick(424, 536)
      break
    }
    case 'court': {
      // Wide elevation of a courthouse: two wings, a columned portico, a pediment with a scales roundel.
      ln('M0 380H1440')
      for (const x of [170, 1020]) {
        ln(rect(x, 204, 250, 176))
        fl(rect(x - 10, 192, 270, 12))
        for (let k = 0; k < 3; k++) {
          const wx = x + 34 + k * 77
          lt(rect(wx, 240, 36, 96)); ln(rect(wx, 240, 36, 96), 'thin'); ln(`M${wx + 18} 240V336`, 'thin')
        }
      }
      fl('M420 380V364H440V348H460V332H980V348H1000V364H1020V380Z')
      lt(rect(700, 230, 40, 102)); ln(rect(700, 230, 40, 102), 'thin')
      for (let k = 0; k < 8; k++) {
        const x = 463 + k * 70
        ln(rect(x, 160, 24, 162))
        ln(rect(x - 5, 150, 34, 10), 'thin'); ln(rect(x - 5, 322, 34, 10), 'thin')
        ln(`M${x + 8} 166V316M${x + 16} 166V316`, 'thin')
      }
      fl(rect(450, 118, 540, 32)); ln('M450 134H990', 'thin')
      fl('M436 118L720 30L1004 118Z' + 'M484 110L720 46L956 110Z', true)
      lt('M484 110L720 46L956 110Z')
      ln(circle(720, 84, 24), 'thin')
      ln('M720 70V96M713 96H727M706 78H734M706 78L701 88M706 78L711 88M734 78L729 88M734 78L739 88M699 88H713M727 88H741', 'thin')
      ln('M160 404H1280', 'thin'); tick(160, 404); tick(1280, 404)
      break
    }
  }
  return out
}

export function Plate({ kind, className = '', ink = false, delayMs = 0 }: { kind: PlateKind; className?: string; ink?: boolean; delayMs?: number }) {
  return (
    <svg className={`plate ${ink ? 'ink' : ''} ${className}`} viewBox={boxes[kind] ?? '0 0 480 560'} aria-hidden="true" focusable="false" style={delayMs ? ({ ['--plate-delay' as string]: `${delayMs}ms` } as CSSProperties) : undefined}>
      {build(kind)}
    </svg>
  )
}
