export interface Article {
  slug: string
  area: string          // practice area id
  title: string
  summary: string
  /** Paragraphs; a line starting with "## " is a sub-heading. */
  body: string[]
}

// General information drafted for the firm's review before publication. Not legal advice.
export const articles: Article[] = [
  {
    slug: 'two-year-limitation-period-ontario',
    area: 'civil-litigation',
    title: 'The two-year clock on civil claims in Ontario',
    summary: 'Most claims must be started within two years. What starts the clock, what can change it, and what to do first.',
    body: [
      'Most civil claims in Ontario have to be started within two years. That window is called a limitation period, and it comes from the Limitations Act, 2002. If it runs out, the other side can ask a court to dismiss the claim without ever deciding whether you were right.',
      '## When the clock starts',
      'In general it starts on the day you discovered the claim: the day you knew, or reasonably should have known, that you had suffered a loss, that someone was responsible for it, and that going to court was an appropriate response. For an unpaid invoice that is usually the day payment was due and missed.',
      '## Exceptions',
      'There are exceptions. Some claims fall under other statutes with their own periods, the clock can be paused for people who are minors or cannot manage their own affairs, and there is a separate 15-year outer limit counted from the act or omission that caused the loss. Do not assume your situation is the ordinary one.',
      '## Small Claims Court',
      'The same two-year period generally applies in Small Claims Court, which hears claims up to $50,000.',
      '## What to do first',
      'Write down the date you first knew about the problem, gather the documents, and ask early. If you are the one being sued, the deadline to respond to the claim is separate and much shorter, so bring the papers as soon as they arrive.',
    ],
  },
  {
    slug: 'marriage-and-your-will-in-ontario',
    area: 'wills-and-estates',
    title: 'Does getting married cancel your will in Ontario?',
    summary: 'Usually, yes. What marriage, separation and divorce each do to a will, and why unmarried partners are treated differently.',
    body: [
      'In Ontario, marriage usually cancels a will made before the wedding. Under the Succession Law Reform Act, a will is revoked by the marriage of the person who made it, unless the will states that it was made in contemplation of that marriage.',
      '## What that means in practice',
      'If you marry without making a new will, you may be treated as having no will at all. Ontario\u2019s default rules for people who die without a will would then decide who inherits, and they follow legal relationships instead of your wishes.',
      '## Separation and divorce',
      'Separation on its own does not change a will. Divorce generally does: gifts to a former spouse are treated as if that person had died before you, unless the will clearly says otherwise. Neither is a substitute for updating the will itself.',
      '## Living together without marrying',
      'Unmarried partners are not spouses under Ontario\u2019s default inheritance rules. If you die without a will, a partner you never married does not inherit under those rules, however long you lived together.',
      '## A short list of moments to review a will',
      'A marriage, a separation or divorce, the birth or adoption of a child, a move to another province or country, buying or selling a business or home, and the death of someone named in the will.',
    ],
  },
  {
    slug: 'costs-of-buying-a-home-in-brampton',
    area: 'real-estate-law',
    title: 'What buying a home costs beyond the price',
    summary: 'Land transfer tax, legal fees, title insurance and adjustments: the costs buyers in Brampton meet at closing.',
    body: [
      'The price on the agreement of purchase and sale is not the amount you need on closing day. Several other costs arrive at the same moment, and it helps to know them before you remove your conditions.',
      '## Land transfer tax',
      'Ontario charges land transfer tax on most purchases, calculated on a sliding scale of the price. Buyers in Brampton pay the provincial tax only. Toronto adds a second, municipal land transfer tax that does not apply here. Eligible first-time buyers may qualify for a refund of some or all of the provincial tax.',
      '## Legal fees and disbursements',
      'Your lawyer\u2019s fee covers the work of reviewing documents, searching title, arranging the mortgage and registering the transfer. Disbursements are the out-of-pocket costs that come with it, such as title searches and registration fees.',
      '## Title insurance',
      'Most purchases include a title insurance policy, which protects against certain problems with ownership that a search may not reveal. It is paid once, at closing.',
      '## Adjustments',
      'If the seller has prepaid property tax, utilities or condominium fees past the closing date, the amounts are adjusted so that each side pays for the period it owns the home.',
      '## Having the money ready',
      'Your funds need to reach your lawyer\u2019s trust account before closing, so ask early what the total will be and how to send it. A lawyer can give you an estimate while your conditions are still open.',
    ],
  },
  {
    slug: 'who-can-give-immigration-advice-in-canada',
    area: 'immigration-law',
    title: 'Who is allowed to give immigration advice in Canada',
    summary: 'Only some people may charge to represent you. How to check, and the warning signs to watch for.',
    body: [
      'In Canada, only certain people may give immigration advice or represent you for a fee: lawyers licensed by a provincial or territorial law society, Quebec notaries, and immigration consultants licensed by the College of Immigration and Citizenship Consultants. Anyone else charging for that work is not authorized to do it.',
      '## How to check',
      'Ask for the person\u2019s licence number. Lawyers can be looked up through their law society, and licensed consultants through the College\u2019s public register. A professional will expect the question.',
      '## Warning signs',
      'Be careful with anyone who guarantees an outcome, asks you to sign blank forms, holds your passport or original documents, has no written agreement about fees and services, or tells you to leave out information.',
      '## You remain responsible for the application',
      'Even when someone else fills in the forms, the answers are yours. A wrong or missing answer can be treated as misrepresentation, which can make a person inadmissible to Canada for a period of years. Read everything before you sign, and keep copies.',
      '## If something has gone wrong',
      'If an application was refused, or you think a representative made a mistake, the time limits to respond can be short. Bring the letters and the dates as soon as you can.',
    ],
  },
  {
    slug: 'separation-and-the-matrimonial-home',
    area: 'family-law',
    title: 'Separation and the family home: what Ontario law says',
    summary: 'Whose name is on title matters less than people expect. Rights to the matrimonial home, and why to wait before moving out or selling.',
    body: [
      'When a marriage ends, the family home is usually the biggest question. In Ontario the answer depends less on whose name is on the deed than on whether the couple is married.',
      '## Married spouses',
      'Both married spouses have an equal right to live in the matrimonial home, whoever owns it. Neither can sell or mortgage it without the other\u2019s consent or a court order. Moving out does not by itself give that right up.',
      '## Unmarried partners',
      'The matrimonial home rules in the Family Law Act apply to married spouses. Unmarried partners may still have claims to a share of property, but those claims are made on different legal grounds and are handled differently.',
      '## Before you move out, sell or refinance',
      'Talk to a lawyer first. Leaving, listing the house or taking out a new mortgage can affect your position, and a lender or buyer will want to know that the other spouse has agreed.',
      '## Safety comes first',
      'If you or your children are in danger, call 911. Courts can make orders about who stays in the home when safety is at stake.',
    ],
  },
  {
    slug: 'why-a-shareholder-agreement-matters',
    area: 'business-law',
    title: 'Why a shareholder agreement matters, even among friends',
    summary: 'Default corporate rules do not answer the hard questions. What an agreement settles before anyone needs it.',
    body: [
      'When two or three people start a corporation together, the paperwork often stops at incorporation. The company exists, the shares are issued, and everyone gets to work. The questions that cause trouble later are not answered by that paperwork.',
      '## What the default rules leave open',
      'What happens if one owner wants to leave, becomes ill or dies? How is the business valued if someone is bought out? Who decides when the owners are split fifty-fifty? Can a shareholder sell to an outsider? Corporate statutes set a framework, but they do not answer these questions in your favour or anyone else\u2019s.',
      '## What an agreement does',
      'A shareholder agreement records the answers in advance, while everyone still agrees. Typical topics are how decisions are made, restrictions on selling shares, buy-out terms and valuation, what happens on death or disability, and a way out of a deadlock.',
      '## Why friends and family need it most',
      'Trust makes it uncomfortable to raise these questions, which is exactly why they go unaddressed. Writing them down early is cheaper than disagreeing about them later.',
      '## Keep the minute book current',
      'A corporation also keeps its own records: directors, shareholders, share issues and major decisions. Buyers, banks and the tax authorities may ask to see them.',
    ],
  },
]

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug)
export const readMinutes = (a: Article) => Math.max(2, Math.round(a.body.join(' ').split(/\s+/).length / 210))
