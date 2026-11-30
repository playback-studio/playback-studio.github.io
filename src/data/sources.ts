// Royalty sources shown in the Home logo strip and the /integrations/ ledger.
// The logos are the ones in the source carousel on the current playback.studio (white artwork on a
// transparent 360 × 360 canvas, recoloured with CSS). Files: public/logos/sources/.
export type Source = { name: string; logo: string };
export type SourceGroup = { id: string; title: string; text: string; sources: Source[] };

const logo = (file: string) => `/logos/sources/${file}.png`;

export const SOURCES = {
  ada: { name: 'ADA (Warner Music Group)', logo: logo('warner-ada') },
  orchard: { name: 'The Orchard', logo: logo('the-orchard') },
  believe: { name: 'Believe', logo: logo('believe') },
  virgin: { name: 'Virgin Music Group', logo: logo('virgin') },
  distrokid: { name: 'DistroKid', logo: logo('distrokid') },
  digidi: { name: 'DiGiDi', logo: logo('digidi') },
  gramex: { name: 'Gramex', logo: logo('gramex') },
  bandcamp: { name: 'Bandcamp', logo: logo('bandcamp') },
} satisfies Record<string, Source>;

export const SOURCE_GROUPS: SourceGroup[] = [
  {
    id: 'distributors',
    title: 'Distributors',
    text: 'Streaming and download income, in each distributor’s own statement format and period.',
    sources: [SOURCES.ada, SOURCES.orchard, SOURCES.believe, SOURCES.virgin, SOURCES.distrokid, SOURCES.digidi],
  },
  {
    id: 'neighbouring',
    title: 'Neighbouring rights',
    text: 'Income for performers and master owners when recordings are broadcast or played in public.',
    sources: [SOURCES.gramex],
  },
  {
    id: 'direct',
    title: 'Direct sales',
    text: 'Income from your own channels, on the same statement as everything else.',
    sources: [SOURCES.bandcamp],
  },
];

// Home logo strip: all 8 logos, in this order.
export const LOGO_GRID: Source[] = [
  SOURCES.ada, SOURCES.orchard, SOURCES.believe, SOURCES.virgin,
  SOURCES.distrokid, SOURCES.digidi, SOURCES.gramex, SOURCES.bandcamp,
];
