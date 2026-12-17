import { A } from '../lib/router'
import { Seo } from '../lib/seo'
import { firm } from '../data/firm'
import { areas } from '../data/areas'
import { areaPath, routes } from '../data/routes'
import { Arrow } from '../components/ui'
import { CtaBand, Facts, PageHead, SplitSection } from '../components/blocks'

export default function About() {
  const r = routes.find((x) => x.id === 'about')!
  return (
    <>
      <Seo title={r.title} description={r.description} path={r.path} />
      <PageHead title="A Brampton law firm for the paperwork behind real life.">
        <p className="lede m-0">Vyas Law Professional Corporation serves individuals and businesses from one office on Eastern Avenue. The work is homes, families, businesses, wills and estates, disputes, and immigration.</p>
      </PageHead>

      <SplitSection id="what-h" title="What the firm does">
        <ul className="m-0 list-none border-t border-ink/25 p-0">
          {areas.map((a) => (
            <li key={a.id} className="border-b border-ink/25">
              <A to={areaPath(a.id)} className="row-hover group flex items-baseline justify-between gap-6 py-5 no-underline">
                <span><span className="font-serif text-[1.75rem] leading-tight">{a.name}</span><span className="mt-1 block text-[0.9375rem] opacity-75">{a.short}</span></span>
                <Arrow className="flex-none" />
              </A>
            </li>
          ))}
        </ul>
      </SplitSection>

      <SplitSection id="aims-h" tone="stone" title="What the firm says it aims for">
        <div className="prose-vyas">
          <p>The firm describes its goal as high-quality legal counsel, delivered as personalized and cost-effective service to both businesses and individuals. It points to timely closings on real estate transactions and to help with immigration matters as two commitments it makes to clients.</p>
          <p>Its approach, in its own words, is to listen to the client first and then tailor a strategy, with attention to detail and a stress-free experience as the aim. For the person behind that approach, read <A to="/attorney/trupti-vyas">the profile of Trupti Vyas</A>.</p>
        </div>
      </SplitSection>

      <SplitSection id="office-h" title="Office and memberships">
        <Facts rows={[
          ['Address', <>{firm.address.street}<br />{firm.address.city}, {firm.address.region} {firm.address.postal}<br /><a href={firm.mapsUrl} className="link">Directions in Google Maps</a></>],
          ['Hours', <>{firm.hours.weekdays}<br />{firm.hours.weekend}</>],
          ['Telephone', <a href={`tel:${firm.phoneTel}`} className="tnum link">{firm.phone}</a>],
          ['Email', <a href={`mailto:${firm.email}`} className="link">{firm.email}</a>],
          ['Memberships', <>{firm.memberships.join(', ')}</>],
          ['Regulator', 'Trupti Vyas is licensed by the Law Society of Ontario as a Barrister and Solicitor.'],
        ]} />
      </SplitSection>

      <CtaBand heading="Start with a conversation." sub="Tell us what is going on and we will say whether it is something Vyas Law handles." />
    </>
  )
}
