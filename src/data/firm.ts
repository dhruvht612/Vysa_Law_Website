// Verified facts from https://www.vyaslaw.ca/ (retrieved 2026-12-17). Do not add claims that are not in this file's sources.
export const firm = {
  name: 'Vyas Law',
  legalName: 'Vyas Law Professional Corporation',
  tagline: 'Practical solutions to real-world legal problems.',
  url: 'https://www.vyaslaw.ca',
  phone: '416-601-3676',
  phoneTel: '+14166013676',
  mobile: '647-567-4551',
  mobileTel: '+16475674551',
  fax: '416-601-3677',
  email: 'info@vyaslaw.ca',
  emailAttorney: 'trupti@vyaslaw.ca',
  address: { street: '90 Eastern Ave., Unit 12', city: 'Brampton', region: 'ON', postal: 'L6W 0B6', country: 'CA' },
  hours: { weekdays: 'Monday to Friday, 9 to 5', weekend: 'Saturday and Sunday by appointment' },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=90+Eastern+Ave+Unit+12+Brampton+ON+L6W+0B6',
  memberships: ['Law Society of Ontario', 'Toronto Lawyers Association', 'Peel Law Association'],
  attorney: {
    name: 'Trupti Vyas',
    role: 'Founder and principal attorney',
    licence: 'Barrister and Solicitor, Law Society of Ontario',
    startedYear: 2000,
    languages: ['English', 'Gujarati', 'Hindi'],
  },
} as const

export const addressLine = `${firm.address.street}, ${firm.address.city}, ${firm.address.region} ${firm.address.postal}`
