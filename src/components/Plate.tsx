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
      fl(rect(50, 110, 380, 340) + rect(66, 126, 348, 308), true)
      fl(rect(242, 126, 16, 100)); fl(rect(242, 300, 16, 134))
      ln('M258 300H328'); ln('M328 300A70 70 0 0 0 258 230', 'thin')
      ln(circle(150, 280, 38))
      ln(rect(139, 218, 22, 14)); ln(rect(139, 328, 22, 14)); ln(rect(88, 269, 14, 22)); ln(rect(198, 269, 14, 22))
      ln(rect(300, 142, 100, 130)); ln(rect(310, 152, 38, 22), 'thin'); ln(rect(352, 152, 38, 22), 'thin'); ln('M300 202H400', 'thin')
      ln(rect(290, 362, 110, 50)); ln(rect(290, 362, 110, 12), 'thin')
      lt(rect(66, 126, 176, 308))
      ln('M50 486H430', 'thin'); tick(50, 486); tick(430, 486)
      break
    }
    case 'bridge': {
      ln('M0 520H480')
      fl(rect(30, 300, 130, 220)); fl(rect(320, 300, 130, 220))
      fl(rect(110, 262, 260, 34))
      ln('M160 460L240 296M320 460L240 296')
      ln('M110 262V222M370 262V222M110 222H370')
      for (let x = 142; x < 370; x += 32) ln(`M${x} 222V262`, 'thin')
      ln('M160 380H320', 'thin'); ln('M160 372V388M320 372V388', 'thin')
      for (const y of [490, 504]) ln(`M170 ${y}q10 -7 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0`, 'thin')
      lt(rect(160, 296, 160, 224))
      break
    }
    case 'frame': {
      ln('M0 500H480')
      for (const x of [56, 176, 296, 416]) { fl(rect(x, 150, 16, 350)); ln(rect(x - 7, 494, 30, 6), 'thin') }
      fl(rect(56, 150, 376, 16)); fl(rect(56, 310, 376, 14))
      ln('M56 150V130H432V150')
      ln('M192 166L296 310M296 166L192 310M192 324L296 500M296 324L192 500', 'thin')
      lt(rect(312, 324, 104, 176))
      ln('M56 536H432', 'thin'); tick(56, 536); tick(432, 536)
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
      let d = 'M30 500', x = 30, y = 500
      for (let k = 0; k < 8; k++) { y -= 26; d += `V${y}`; x += 34; d += `H${x}` }
      d += `H440V500Z`
      fl(d)
      fl(rect(402, 60, 38, 92))
      lt('M402 152L480 112V292H402Z')
      ln('M402 152V292', 'thin')
      ln('M0 500H30')
      ln('M30 430L302 222', 'thin'); ln('M64 474V404M166 396V326M302 266V222', 'thin')
      ln('M440 500H480', 'thin')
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
