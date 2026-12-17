import { A } from '../lib/router'
import { Seo } from '../lib/seo'
import { firm } from '../data/firm'
import { routes } from '../data/routes'
import { Arrow } from '../components/ui'
import { Facts, PageHead } from '../components/blocks'
import { SlotImage } from '../components/SlotImage'
import { useSlot } from '../lib/siteContent'

export default function Contact() {
  const office = useSlot('office')
  const r = routes.find((x) => x.id === 'contact')!
  return (
    <>
      <Seo title={r.title} description={r.description} path={r.path} />
      <PageHead title="Call, visit, or write.">
        <p className="lede m-0">The quickest way to reach a person is the telephone. If you would rather describe the matter first, use the consultation request.</p>
      </PageHead>
      <section className="wrap grid gap-12 pb-20 md:grid-cols-12 md:pb-28" aria-label="Contact details">
        <div className="md:col-span-7">
          <a href={`tel:${firm.phoneTel}`} className="tnum link-draw mb-10 inline-block font-serif text-[clamp(3rem,8vw,6rem)] leading-none no-underline">{firm.phone}</a>
          <Facts rows={[
            ['Mobile', <a href={`tel:${firm.mobileTel}`} className="tnum link">{firm.mobile}</a>],
            ['Fax', <span className="tnum">{firm.fax}</span>],
            ['Email', <><a href={`mailto:${firm.email}`} className="link">{firm.email}</a><br /><span className="text-[0.9375rem] text-subtle">For an initial discussion with Trupti: <a href={`mailto:${firm.emailAttorney}`} className="link">{firm.emailAttorney}</a></span></>],
            ['Office', <>{firm.address.street}<br />{firm.address.city}, {firm.address.region} {firm.address.postal}</>],
            ['Hours', <>{firm.hours.weekdays}<br />{firm.hours.weekend}</>],
          ]} />
          <p className="mt-6"><a href={firm.mapsUrl} className="link inline-flex items-center gap-2">Open the office in Google Maps <Arrow /></a></p>
        </div>
        <aside className="md:col-span-4 md:col-start-9">
          {office && <div className="mb-8 aspect-[3/2] overflow-hidden bg-stone"><SlotImage id="office" className="h-full" /></div>}
          <div className="on-dark bg-burgundy p-8 text-ivory md:p-10">
            <h2 className="display m-0 text-[2.25rem]">Prefer to write it down first?</h2>
            <p className="mb-8 mt-4 text-ivory/85">Three short steps: what it is about, the details, and how to reach you.</p>
            <A to="/consultation" className="btn btn-light">Request a consultation <Arrow /></A>
          </div>
          <p className="mt-6 text-[0.9375rem] text-subtle">Please do not send confidential details until the firm has confirmed it can act for you. See the <A to="/legal-notice" className="link">legal notice</A>.</p>
        </aside>
      </section>
    </>
  )
}
