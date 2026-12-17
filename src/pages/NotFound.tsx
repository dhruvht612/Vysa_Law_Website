import { A } from '../lib/router'
import { Seo } from '../lib/seo'
import { areas } from '../data/areas'
import { areaPath } from '../data/routes'
import { PageHead } from '../components/blocks'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found | Vyas Law" description="This page does not exist." path="/404" noindex />
      <PageHead title="That page is not here.">
        <p className="lede m-0">It may have moved when the site was redesigned. Try one of these instead.</p>
        <ul className="m-0 mt-8 flex list-none flex-wrap gap-x-8 gap-y-3 p-0">
          <li><A to="/" className="link">Home</A></li>
          {areas.map((a) => <li key={a.id}><A to={areaPath(a.id)} className="link">{a.name}</A></li>)}
          <li><A to="/contact" className="link">Contact</A></li>
        </ul>
      </PageHead>
    </>
  )
}
