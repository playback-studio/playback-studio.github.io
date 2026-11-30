// Shared site constants and navigation. Edit links here, not in the components.

export const CONTACT_EMAIL = 'info@playback.studio';
export const LOGIN_HREF = 'https://app.playback.studio/';

// TODO: replace with the external meeting scheduler (Calendly, HubSpot meetings…) when it exists.
// Until then "Book a demo" opens an email, as on the current live site.
export const DEMO_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Book a demo')}`;
export const DEMO_IS_EXTERNAL = DEMO_HREF.startsWith('http');

// TODO: form endpoints (e.g. Formspree, HubSpot, Mailchimp). While empty, the forms open a
// pre-filled email to CONTACT_EMAIL instead of posting.
export const NEWSLETTER_ACTION = '';
export const CONTACT_FORM_ACTION = '';

export const SOCIAL = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/playback-cph/' },
  { label: 'Instagram', href: 'https://www.instagram.com/playbackstudiocph/' },
];

export type NavLink = { label: string; href: string; description?: string };
export type NavGroup = { heading: string; links: NavLink[] };
export type NavMenu = {
  label: string;
  groups: NavGroup[];
  more?: NavLink;
  featured?: { title: string; text: string };
};

export const CAPABILITIES: NavLink[] = [
  { label: 'Royalty Ingestion', href: '/features/#ingestion', description: 'Collect statements from every distributor, PRO, and DSP into one place.' },
  { label: 'Contract & Terms Engine', href: '/features/#terms', description: 'Model splits, caps, recoupment, and advances once — applied automatically.' },
  { label: 'Revenue Allocation', href: '/features/#allocation', description: 'Split earnings across shareholders by income type and territory.' },
  { label: 'Payouts & Cash Flow', href: '/features/#payouts', description: 'Pay the right people the right amount, on schedule, with a full audit trail.' },
  { label: 'Reporting & Statements', href: '/features/#reporting', description: 'Generate client-ready statements and reports your payees actually trust.' },
];

export const SOLUTIONS_BY_ROLE: NavLink[] = [
  { label: 'Independent Artists', href: '/solutions/#artists' },
  { label: 'Small Labels', href: '/solutions/#small-labels' },
  { label: 'Large Indie Labels', href: '/solutions/#large-labels' },
  { label: 'Managers & Accountants', href: '/solutions/#managers' },
];

export const SOLUTIONS_BY_NEED: NavLink[] = [
  { label: 'Royalty Accounting', href: '/solutions/#accounting' },
  { label: 'Payouts & Tax', href: '/solutions/#payouts-tax' },
  { label: 'Statement Delivery', href: '/solutions/#statement-delivery' },
  { label: 'Recoupment & Advances', href: '/solutions/#recoupment' },
];

// Guides, Help Center, Customer Stories, Careers and Security & Trust have no page yet:
// they point at the nearest existing page.
export const NAV: NavMenu[] = [
  {
    label: 'Platform',
    groups: [
      { heading: 'Capabilities', links: CAPABILITIES },
      { heading: 'Explore', links: [
        { label: 'Integrations', href: '/integrations/' },
        { label: 'How it works', href: '/#how-it-works' },
      ] },
    ],
    more: { label: 'See all features', href: '/features/' },
  },
  {
    label: 'Solutions',
    groups: [
      { heading: 'By role', links: SOLUTIONS_BY_ROLE },
      { heading: 'By need', links: SOLUTIONS_BY_NEED },
    ],
    more: { label: 'Explore solutions', href: '/solutions/' },
    featured: { title: 'Not sure where you fit?', text: 'See Playback matched to your workflow.' },
  },
  {
    label: 'Resources',
    groups: [
      { heading: 'Content', links: [
        { label: 'Blog', href: '/blog/', description: 'Latest posts, categories and the full archive.' },
        { label: 'Guides / Learn', href: '/blog/category/guides/' },
      ] },
      { heading: 'Support', links: [
        { label: 'Help Center', href: '/faq/' },
        { label: 'FAQ', href: '/faq/' },
        { label: 'Customer Stories', href: '/about/#customers' },
      ] },
    ],
  },
  {
    label: 'Company',
    groups: [
      { heading: 'About Playback', links: [
        { label: 'About', href: '/about/' },
        { label: 'Careers', href: '/about/#careers' },
        { label: 'Contact', href: '/contact/' },
        { label: 'Security & Trust', href: '/about/#security' },
      ] },
    ],
  },
];

// Pricing sits between Resources and Company as a plain link.
export const NAV_ORDER: (NavMenu | NavLink)[] = [NAV[0], NAV[1], NAV[2], { label: 'Pricing', href: '/pricing/' }, NAV[3]];

export const LEGAL: NavLink[] = [
  { label: 'Contact', href: '/contact/' },
  { label: 'Terms', href: '/legal/terms/' },
  { label: 'Privacy', href: '/legal/privacy/' },
  { label: 'Cookie Policy', href: '/legal/cookie-policy/' },
];
