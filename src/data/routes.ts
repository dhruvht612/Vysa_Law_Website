import { areas } from './areas'
import { articles } from './articles'

export interface RouteDef { id: string; path: string; hash: string; title: string; description: string; noindex?: boolean }

const base: RouteDef[] = [
  { id: 'home', path: '/', hash: 'home', title: 'Vyas Law | Lawyer in Brampton, Ontario', description: 'Vyas Law is a Brampton, Ontario law firm for real estate, family, civil litigation, business, wills and estates, and immigration matters. Call 416-601-3676.' },
  { id: 'about', path: '/about', hash: 'about', title: 'About the firm | Vyas Law, Brampton', description: 'Vyas Law Professional Corporation is a Brampton, Ontario law firm serving individuals and businesses in six areas of law. Meet the firm and see how to reach it.' },
  { id: 'practice-areas', path: '/practice-areas', hash: 'practice-areas', title: 'Practice areas | Vyas Law, Brampton', description: 'Real estate, family, civil litigation, business, wills and estates, and immigration law from a single office in Brampton, Ontario.' },
  { id: 'attorney', path: '/attorney/trupti-vyas', hash: 'trupti-vyas', title: 'Trupti Vyas, Lawyer in Brampton | Vyas Law', description: 'Trupti Vyas is a Barrister and Solicitor licensed by the Law Society of Ontario, qualified in Canada and India, working in English, Gujarati and Hindi.' },
  { id: 'insights', path: '/insights', hash: 'insights', title: 'Insights: plain-language legal articles | Vyas Law', description: 'Short, plain-language articles on Ontario law: limitation periods, wills and marriage, buying a home, immigration advisers, separation and shareholder agreements.' },
  { id: 'resources', path: '/resources', hash: 'resources', title: 'Help and resources | Vyas Law, Brampton', description: 'Search first questions, checklists of what to bring, and step-by-step guides for real estate, family, civil, business, wills and estates, and immigration matters in Ontario.' },
  { id: 'closing-costs', path: '/resources/closing-costs', hash: 'closing-costs', title: 'Land transfer tax and closing cost estimator | Vyas Law', description: 'Estimate Ontario and Toronto land transfer tax, first-time buyer refunds and your other closing costs, with the working shown band by band.' },
  { id: 'contact', path: '/contact', hash: 'contact', title: 'Contact Vyas Law | 90 Eastern Ave., Brampton', description: 'Call 416-601-3676 or visit 90 Eastern Ave., Unit 12, Brampton, ON L6W 0B6. Monday to Friday, 9 to 5; weekends by appointment.' },
  { id: 'consultation', path: '/consultation', hash: 'consultation', title: 'Request a consultation | Vyas Law, Brampton', description: 'Tell Vyas Law about your matter in three short steps: what it is about, the details, and how to reach you.' },
  { id: 'privacy', path: '/privacy', hash: 'privacy', title: 'Privacy policy | Vyas Law', description: 'How Vyas Law handles the personal information you give it through this website.' },
  { id: 'legal-notice', path: '/legal-notice', hash: 'legal-notice', title: 'Legal notice and disclaimers | Vyas Law', description: 'This website gives general information, not legal advice. Read the notice about lawyer-client relationships and confidentiality.' },
  { id: 'admin', path: '/admin', hash: 'admin', title: 'Staff area | Vyas Law', description: 'Staff area.', noindex: true },
  { id: 'admin-enquiries', path: '/admin/enquiries', hash: 'admin-enquiries', title: 'Enquiries | Vyas Law staff', description: 'Staff area.', noindex: true },
  { id: 'admin-appointments', path: '/admin/appointments', hash: 'admin-appointments', title: 'Appointments | Vyas Law staff', description: 'Staff area.', noindex: true },
  { id: 'admin-analytics', path: '/admin/analytics', hash: 'admin-analytics', title: 'Analytics | Vyas Law staff', description: 'Staff area.', noindex: true },
  { id: 'admin-site', path: '/admin/site', hash: 'admin-site', title: 'Site editor | Vyas Law staff', description: 'Staff area.', noindex: true },
  { id: 'admin-articles', path: '/admin/articles', hash: 'admin-articles', title: 'Articles | Vyas Law staff', description: 'Staff area.', noindex: true },
  { id: 'admin-settings', path: '/admin/settings', hash: 'admin-settings', title: 'Settings | Vyas Law staff', description: 'Staff area.', noindex: true },
]

export const routes: RouteDef[] = [
  ...base,
  ...areas.map((a): RouteDef => ({ id: a.id, path: `/practice-areas/${a.id}`, hash: a.id, title: a.title, description: a.description })),
  ...articles.map((a): RouteDef => ({ id: `insight:${a.slug}`, path: `/insights/${a.slug}`, hash: `insight-${a.slug}`, title: `${a.title} | Vyas Law`, description: a.summary })),
]

const byPath = new Map(routes.map((r) => [r.path, r]))
const byHash = new Map(routes.map((r) => [r.hash, r]))
export const routeForPath = (p: string) => byPath.get(p.length > 1 ? p.replace(/\/+$/, '') : p)
export const routeForHash = (h: string) => byHash.get(h)
export const hashForPath = (p: string) => routeForPath(p)?.hash ?? 'home'
export const pathForHash = (h: string) => routeForHash(h)?.path ?? '/'
export const insightPath = (slug: string) => `/insights/${slug}`
export const areaPath = (id: string) => `/practice-areas/${id}`
