import { A } from '../lib/router'
import { Seo } from '../lib/seo'
import { areas } from '../data/areas'
import { areaPath, routes } from '../data/routes'
import { Plate } from '../components/Plate'
import { Arrow, Reveal } from '../components/ui'
import { CtaBand, PageHead } from '../components/blocks'

export default function PracticeAreas() {
  const r = routes.find((x) => x.id === 'practice-areas')!
  return (
    <>
      <Seo title={r.title} description={r.description} path={r.path} />
      <PageHead title="Six areas of law. One office in Brampton.">
        <p className="lede m-0">Choose the one closest to your situation. If it spans more than one, call and say so: the same lawyer handles all six.</p>
      </PageHead>
      <section aria-label="Practice areas" className="wrap pb-20 md:pb-28">
        <ul className="m-0 list-none border-t border-ink/25 p-0">
          {areas.map((a) => (
            <li key={a.id} className="border-b border-ink/25">
              <Reveal>
                <A to={areaPath(a.id)} className="group grid gap-6 py-8 no-underline md:grid-cols-12 md:items-center md:gap-10 md:py-10">
                  <div className="md:col-span-7">
                    <h2 className="display m-0 text-[clamp(2.5rem,5vw,4.25rem)] transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-2">{a.name}</h2>
                    <p className="mb-0 mt-3 max-w-[46ch] text-subtle">{a.short}</p>
                    <p className="mb-0 mt-5 flex items-center gap-2 text-[0.9375rem]">Read more <Arrow className="transition-transform duration-300 group-hover:translate-x-1" /></p>
                  </div>
                  <div className="on-dark hidden bg-burgundy p-5 text-ivory transition-colors duration-500 group-hover:bg-ink md:col-span-5 md:block md:justify-self-end md:w-[16rem]">
                    <Plate kind={a.drawing} />
                  </div>
                </A>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand heading="Not sure which one is yours?" sub="Call and describe what happened. We will tell you whether it is something Vyas Law handles." />
    </>
  )
}
