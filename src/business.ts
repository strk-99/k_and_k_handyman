/**
 * Every business fact on the website comes from this file.
 * Evidence for each one is in research/01-research-report.md.
 *
 * null or [] means "not confirmed yet". The preview build marks those gaps;
 * the live build leaves them out.
 */
export interface Service {
  name: string
  detail: string
  /** Set to true only after the owner confirms the service. */
  confirmed: boolean
}

export interface Hours {
  days: string
  /** 24-hour times, used in structured data. */
  opens: string
  closes: string
  /** Schema.org day names, e.g. ['Monday', 'Tuesday']. */
  schemaDays: string[]
  label: string
}

export interface Business {
  ownerApproved: boolean
  siteUrl: string | null
  formEndpoint: string | null
  name: string
  phone: { display: string; href: string; e164: string }
  address: { street: string; city: string; region: string; postalCode: string }
  showAddress: boolean
  googleProfile: string
  rating: { value: string; checked: string } | null
  hours: Hours[]
  services: Service[]
}

export const business: Business = {
  // The live build refuses to run until this is true.
  ownerApproved: false,
  // The final address with https:// and no trailing slash.
  siteUrl: null,
  // HTTPS address of the form service (see research/04-deployment.md).
  formEndpoint: null,

  name: 'K&K Handyman Services',
  phone: { display: '(865) 257-9277', href: 'tel:+18652579277', e164: '+1-865-257-9277' },
  address: {
    street: '8320 Richland Colony Rd',
    city: 'Knoxville',
    region: 'TN',
    postalCode: '37923',
  },
  showAddress: true,
  googleProfile: 'https://www.google.com/maps?cid=16784625879072436270',

  // Recheck before launch, or set to null to hide it.
  rating: { value: '5.0', checked: 'December 2026' },

  // Only Wednesday (8 AM–8 PM) could be seen on Google, so nothing is listed yet.
  hours: [],

  // Electrical and plumbing are left out on purpose: they are regulated trades.
  services: [
    { name: 'General home repairs', detail: 'The small fixes that build up around a house.', confirmed: false },
    { name: 'Carpentry', detail: 'Trim, shelves, doors and other small wood jobs.', confirmed: false },
    { name: 'Drywall', detail: 'Patching holes, dents and cracks.', confirmed: false },
    { name: 'Painting', detail: 'Rooms, trim and touch-ups.', confirmed: false },
    { name: 'Caulking and sealing', detail: 'Around windows, doors, tubs and counters.', confirmed: false },
    { name: 'Assembly and installation', detail: 'Furniture, shelving and fixtures put together or put up.', confirmed: false },
    { name: 'Home maintenance', detail: 'Routine upkeep, inside and out.', confirmed: false },
  ],
}
