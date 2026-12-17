import { Seo } from '../lib/seo'
import { analyticsOn } from '../lib/analytics'
import { firm } from '../data/firm'
import { routes } from '../data/routes'
import { PageHead } from '../components/blocks'

function LegalPage({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  const r = routes.find((x) => x.id === id)!
  return (
    <>
      <Seo title={r.title} description={r.description} path={r.path} />
      <PageHead title={title} />
      <div className="wrap pb-24"><div className="prose-vyas border-t border-hair pt-8 md:text-[1.0625rem]">{children}</div></div>
    </>
  )
}

export function Privacy() {
  return (
    <LegalPage id="privacy" title="Privacy policy.">
      <p>This page explains what {firm.legalName} does with personal information collected through this website. It is a plain-language draft prepared for the firm to review before publication.</p>
      <h2>What this website collects</h2>
      <p>If you use the consultation form, the website handles the details you type into it: your name, telephone number, email address, preferred language, the kind of matter, and the description you write. {analyticsOn ? 'The site counts visits with Plausible, a cookieless service that records which pages are viewed and roughly where visitors come from, without storing your IP address or placing cookies on your device. It records that a form step was reached, never what you typed. The site uses no advertising cookies.' : 'This build installs no analytics, advertising or tracking cookies.'}</p>
      <h2>How the form is used</h2>
      <p>The details are used to respond to your enquiry and to decide whether the firm can act for you. Depending on how the site is configured, the form either sends the enquiry to the firm or prepares a message for you to send yourself by email. Nothing is shared with advertisers.</p>
      <h2>Please keep early messages short</h2>
      <p>Sending an enquiry does not create a lawyer-client relationship, and an email is not a secure channel. Leave out account numbers, passwords and anything highly sensitive until the firm has confirmed that it can act for you.</p>
      <h2>Keeping and sharing information</h2>
      <p>The firm keeps client information in line with its professional obligations as a law firm regulated by the Law Society of Ontario, including the duty of confidentiality. Information from enquiries that do not become files is kept only as long as needed to respond. The firm may disclose personal information only where you agree or where the law requires it.</p>
      <h2>Your choices</h2>
      <p>You may ask what information the firm holds about you, ask for a correction, or ask for your enquiry to be deleted, subject to the firm&rsquo;s professional and legal obligations. Canada&rsquo;s federal private-sector privacy law, PIPEDA, and Ontario&rsquo;s professional rules for lawyers set the framework.</p>
      <h2>Contact</h2>
      <p>Questions about privacy can be sent to <a href={`mailto:${firm.email}`}>{firm.email}</a> or by post to {firm.legalName}, {firm.address.street}, {firm.address.city}, {firm.address.region} {firm.address.postal}.</p>
    </LegalPage>
  )
}

export function LegalNotice() {
  return (
    <LegalPage id="legal-notice" title="Legal notice.">
      <p>This notice applies to the website of {firm.legalName}. It is a plain-language draft prepared for the firm to review before publication.</p>
      <h2>General information, not legal advice</h2>
      <p>Everything on this website, including the articles under Insights, is general information about Ontario and Canadian law. It is not legal advice, it may be out of date, and it cannot take your particular facts into account. Do not act on it without speaking to a lawyer.</p>
      <h2>No lawyer-client relationship until confirmed</h2>
      <p>Reading this website, calling the office or sending an enquiry does not make {firm.name} your lawyer. A lawyer-client relationship begins only when the firm confirms that it will act for you, usually in writing.</p>
      <h2>Confidentiality of early messages</h2>
      <p>Messages sent before a relationship is confirmed may not be protected in the way communications with a client are. Keep first messages brief and leave out sensitive detail.</p>
      <h2>No promise of results</h2>
      <p>Descriptions of the kinds of matters the firm handles are not guarantees of any outcome. Every matter depends on its own facts and on the law at the time.</p>
      <h2>Regulation</h2>
      <p>{firm.attorney.name} is a Barrister and Solicitor licensed by the Law Society of Ontario.</p>
      <h2>Links</h2>
      <p>This website links to other websites, such as maps, for your convenience. The firm is not responsible for their content.</p>
    </LegalPage>
  )
}
