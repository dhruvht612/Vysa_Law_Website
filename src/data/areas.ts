export type DrawingKey = 'house' | 'table' | 'bridge' | 'frame' | 'arch' | 'stair'

export interface Area {
  id: string            // also the hash name in preview mode and the URL slug
  name: string
  short: string         // one sentence for indexes
  say: string           // how a client might put it
  drawing: DrawingKey
  title: string         // <title>
  description: string   // meta description
  h1: string
  intro: string
  matters: [string, string][]
  bring: string[]
  faq: [string, string][]
  articles: string[]    // article slugs
}

export const areas: Area[] = [
  {
    id: 'real-estate-law', name: 'Real estate law', drawing: 'house',
    say: 'I am buying or selling a home.',
    short: 'Purchases, sales, mortgages and refinancing, condos and new builds.',
    title: 'Real Estate Lawyer in Brampton | Vyas Law',
    description: 'Real estate lawyer in Brampton, Ontario: home purchases and sales, mortgages and refinancing, condos and title issues. Call Vyas Law at 416-601-3676.',
    h1: 'A closing date is a deadline.',
    intro: 'Buying, selling or refinancing in Ontario puts a lot of money and a fixed date on one set of documents. The work is to read them first, flag what could go wrong, and have everything ready when the day comes.',
    matters: [
      ['Buying a home', 'Reviewing the agreement of purchase and sale, searching title, arranging the mortgage paperwork and closing.'],
      ['Selling a home', 'Reviewing offers and conditions, paying out your existing mortgage, and transferring title to the buyer.'],
      ['Mortgages and refinancing', 'Registering a new mortgage, or paying one out, when you change lenders or borrow against your home.'],
      ['Condos and new builds', 'Reading status certificates and builder agreements, where most of the risk sits in the fine print.'],
      ['Title problems', 'Sorting out liens, errors on title or unregistered changes before they hold up a sale.'],
    ],
    bring: [
      'The signed agreement of purchase and sale, or the offer if it is not signed yet',
      'Your closing date, and the dates any conditions expire',
      'Photo ID for everyone who will be on title',
      'Your lender\u2019s name and mortgage commitment, if you have one',
      'Your real estate agent\u2019s contact details',
    ],
    faq: [
      ['Should I call before I sign or after?', 'Before is better. While conditions are still open, a lawyer can read the agreement and ask for changes. After you sign the options narrow, though calling late beats not calling.'],
      ['What costs come on top of the price?', 'Land transfer tax, legal fees and disbursements, title insurance, and adjustments for things like property tax. In Brampton you pay Ontario\u2019s land transfer tax only; the additional municipal tax is a Toronto charge. First-time buyer refunds may apply.'],
      ['What happens on closing day?', 'Lawyers for both sides exchange funds and documents and register the transfer electronically. Once your lawyer confirms registration, your agent can hand over the keys.'],
    ],
    articles: ['costs-of-buying-a-home-in-brampton'],
  },
  {
    id: 'family-law', name: 'Family law', drawing: 'table',
    say: 'We are separating.',
    short: 'Separation, divorce, parenting, support and property.',
    title: 'Family Lawyer in Brampton | Vyas Law',
    description: 'Family law in Brampton, Ontario: separation agreements, divorce, parenting time, child and spousal support, and property. Speak with Vyas Law: 416-601-3676.',
    h1: 'Most separations come down to the kids, the money and the house.',
    intro: 'Family law covers what happens when a relationship ends, and what happens when the arrangements made afterwards stop working. The first step is understanding where you stand, before anything is signed or filed.',
    matters: [
      ['Separation agreements', 'Putting in writing who has the children when, who pays what, and how property is divided.'],
      ['Divorce', 'Applying for the divorce itself, once the other issues are settled or decided.'],
      ['Parenting', 'Parenting time and decision-making responsibility, the legal terms that replaced custody and access.'],
      ['Support', 'Child support and spousal support, and changing either when income or circumstances change.'],
      ['Property and the home', 'Dividing what was built up during the marriage, including the matrimonial home.'],
    ],
    bring: [
      'The date you married and the date you separated',
      'Your children\u2019s names, birth dates and the current schedule',
      'Recent income tax returns and notices of assessment, yours and theirs if you have them',
      'Pay stubs, and a list of what you own and owe',
      'Any existing agreement, court order or court papers',
    ],
    faq: [
      ['Do we have to go to court?', 'Many separations are settled by agreement and never see a judge. Court is for the questions you cannot resolve, and for getting an order when you need one.'],
      ['How long before I can divorce?', 'Canadian law needs the marriage to have broken down. The usual way to show that is living separate and apart for one year. You do not have to wait a year to settle parenting, support and property.'],
      ['Does it matter whose name is on the house?', 'Less than people expect. Married spouses in Ontario both have a right to live in the matrimonial home, whoever is on title.'],
    ],
    articles: ['separation-and-the-matrimonial-home'],
  },
  {
    id: 'civil-litigation', name: 'Civil litigation', drawing: 'bridge',
    say: 'I am owed money, or I am being sued.',
    short: 'Debts, contract disputes, being sued, and Small Claims Court.',
    title: 'Civil Litigation Lawyer in Brampton | Vyas Law',
    description: 'Civil litigation in Brampton, Ontario: unpaid debts, contract disputes, defending a claim and Small Claims Court. Talk to Vyas Law on 416-601-3676.',
    h1: 'Most civil claims in Ontario have a two-year clock.',
    intro: 'A civil dispute is one person or business making a claim against another, usually for money, or to make something happen or stop. Many end in a settlement and some need a judge. The clock matters either way.',
    matters: [
      ['Unpaid money', 'Debts, invoices and loans: demand letters first, and claims when letters are ignored.'],
      ['Contract disputes', 'Someone did not deliver, did not pay, or says the deal meant something else.'],
      ['Property and neighbours', 'Boundaries, damage, access and repairs that talking did not fix.'],
      ['Being sued', 'Reading the claim, setting the response deadline, and deciding whether to fight, settle or both.'],
      ['Small Claims Court', 'Claims up to $50,000 go there, under a simpler procedure than the main court.'],
    ],
    bring: [
      'Contracts, invoices, receipts and anything signed',
      'Emails, texts and letters between you and the other side',
      'Any claim or notice you have received, and the date it reached you',
      'A short timeline of what happened, in order',
      'The other party\u2019s full name and address, if you have it',
    ],
    faq: [
      ['How long do I have to start a claim?', 'In most cases two years from when you knew, or should have known, about it. There are exceptions, so ask early instead of assuming you are inside the window.'],
      ['I have been served with a claim. Now what?', 'Do not set it aside. The deadline to respond is short, 20 days in many cases, and missing it can let the other side win by default. Bring the papers and the date you received them.'],
      ['Is it worth suing?', 'It depends on the amount, the evidence, and whether the other side can pay. Those are the first things to go through, before costs start.'],
    ],
    articles: ['two-year-limitation-period-ontario'],
  },
  {
    id: 'business-law', name: 'Business law', drawing: 'frame',
    say: 'I am starting or selling a business.',
    short: 'Incorporation, shareholder agreements, buying and selling, leases.',
    title: 'Business Lawyer in Brampton | Vyas Law',
    description: 'Business law in Brampton, Ontario: incorporation, shareholder agreements, buying or selling a business and commercial leases. Call Vyas Law: 416-601-3676.',
    h1: 'Put it in writing before there is anything to argue about.',
    intro: 'Starting, running, buying or selling a business in Ontario is mostly a stack of agreements and filings. The ones skipped early tend to come back when the owners disagree or a buyer shows up.',
    matters: [
      ['Incorporating', 'Setting up a corporation, federally or in Ontario, and organizing its records.'],
      ['Shareholder and partnership agreements', 'What happens when an owner wants out, dies, or stops agreeing.'],
      ['Buying or selling a business', 'The contracts, the checking of what you are buying, and the closing.'],
      ['Commercial leases', 'Reading the lease before you sign it: renewal, repairs, and who pays for what.'],
      ['Everyday contracts', 'Terms with customers, suppliers and contractors.'],
    ],
    bring: [
      'The business name you want, or the one you already use',
      'Who owns what share, and who does what',
      'Any draft agreement, lease or offer you have been given',
      'Your accountant\u2019s contact details',
      'A line on what the business sells, and to whom',
    ],
    faq: [
      ['Should I incorporate?', 'It depends on liability, tax and what you plan to do next. It is usually a conversation between a lawyer and an accountant, and the lawyer can tell you what to ask the accountant.'],
      ['Do friends and family need a shareholder agreement?', 'Often more than strangers do. It settles in advance what happens if someone leaves, dies or wants to sell, at a time when nobody wants to raise it.'],
      ['What is a minute book?', 'The corporation\u2019s own record: its directors, shareholders, share issues and major decisions. Banks and buyers ask to see it.'],
    ],
    articles: ['why-a-shareholder-agreement-matters'],
  },
  {
    id: 'wills-and-estates', name: 'Wills & estates', drawing: 'arch',
    say: 'I need a will, or someone has died.',
    short: 'Wills, powers of attorney, and handling an estate after a death.',
    title: 'Wills and Estates Lawyer in Brampton | Vyas Law',
    description: 'Wills, powers of attorney and estate administration in Brampton, Ontario. Plan ahead or settle an estate with Vyas Law: 416-601-3676.',
    h1: 'Without a will, Ontario law decides who gets what.',
    intro: 'A will is a legal document with rules of its own: it has to be signed in front of two witnesses, not just written down. Estates are the other half, the work that follows after someone has died.',
    matters: [
      ['Wills', 'Who inherits, who looks after young children, and who carries out your instructions.'],
      ['Powers of attorney', 'Someone you choose to handle your money, or your personal care, if you cannot.'],
      ['Estate administration', 'Applying for the court certificate that gives an executor authority (often called probate), then paying debts and distributing what is left.'],
      ['Acting as executor', 'What an estate trustee has to do, and in what order.'],
      ['Updating a will', 'After a marriage, a separation, a new child or a move.'],
    ],
    bring: [
      'A list of what you own and owe, with rough values',
      'Names and addresses of the people you would name as executor and, for children, guardian',
      'Any will you already have',
      'For an estate: the death certificate and the original will',
      'Beneficiary designations on insurance and registered accounts',
    ],
    faq: [
      ['What happens if I die without a will?', 'Ontario\u2019s default rules decide, and they follow legal relationships instead of wishes. An unmarried partner, for example, does not inherit under those rules.'],
      ['Does getting married change my will?', 'In Ontario, marriage cancels a will made before it, unless the will says it was made with that marriage in mind. It is one of the first things to check.'],
      ['Are a will and a power of attorney the same thing?', 'No. A will only matters after death. Powers of attorney work while you are alive, if you cannot manage your money or your care yourself.'],
    ],
    articles: ['marriage-and-your-will-in-ontario'],
  },
  {
    id: 'immigration-law', name: 'Immigration law', drawing: 'stair',
    say: 'I want to stay in Canada, or bring family here.',
    short: 'Permanent residence, sponsorship, permits, citizenship, and refusals.',
    title: 'Immigration Lawyer in Brampton | Vyas Law',
    description: 'Immigration law in Brampton, Ontario: permanent residence, family sponsorship, work and study permits, citizenship and refusals. Vyas Law: 416-601-3676.',
    h1: 'The officer deciding your file only knows what the paper says.',
    intro: 'Canadian immigration decisions are made largely on documents. The work is choosing the right route, getting the file complete and correct, and meeting the deadlines.',
    matters: [
      ['Permanent residence', 'Express Entry and other routes to becoming a permanent resident.'],
      ['Family sponsorship', 'Bringing a spouse, partner, child or parent.'],
      ['Work and study permits', 'Applying, extending, or changing status while in Canada.'],
      ['Visitor visas and super visas', 'For family visiting from abroad.'],
      ['Citizenship', 'Applications, and the residence documents behind them.'],
      ['After a refusal', 'Reading the letter, and deciding between applying again and challenging the decision.'],
    ],
    bring: [
      'Passports, and any past visas, permits or approvals',
      'The dates you entered and left Canada',
      'Education records and language test results',
      'Work history, with letters from employers',
      'Any refusal letter or request from the government, with its deadline',
    ],
    faq: [
      ['Who is allowed to give immigration advice in Canada?', 'For a fee, only licensed lawyers, Quebec notaries and licensed immigration consultants. Ask for the licence number and check it with the regulator.'],
      ['What if my application was refused?', 'The letter gives reasons, and the options depend on the type of application. Time limits can be short, so bring the letter as soon as you have it.'],
      ['Does a small mistake on a form really matter?', 'It can. A wrong or missing answer can be treated as misrepresentation, which can bar a person from applying again for years.'],
    ],
    articles: ['who-can-give-immigration-advice-in-canada'],
  },
]

export const areaById = (id: string) => areas.find((a) => a.id === id)
