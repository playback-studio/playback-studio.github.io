// Royalty sources shown in the Home logo grid and on /integrations/.
// MOCKUP: only ADA is a confirmed partner. Every other name is a placeholder until the real list
// (and permission to show logos) is confirmed — the pages flag this with a TBC note.
export type Source = { name: string; confirmed?: boolean };
export type SourceGroup = { id: string; title: string; text: string; sources: Source[] };

export const SOURCE_GROUPS: SourceGroup[] = [
  {
    id: 'distributors',
    title: 'Distributors',
    text: 'Streaming and download income, in each distributor’s own statement format and period.',
    sources: [{ name: 'ADA', confirmed: true }, { name: 'The Orchard' }, { name: 'Believe' }, { name: 'FUGA' }, { name: 'DistroKid' }, { name: 'CD Baby' }],
  },
  {
    id: 'pros',
    title: 'PROs and collecting societies',
    text: 'Performing and mechanical rights income, collected when songs are played or reproduced.',
    sources: [{ name: 'Koda' }, { name: 'STIM' }, { name: 'TONO' }, { name: 'Teosto' }, { name: 'PRS for Music' }],
  },
  {
    id: 'neighbouring',
    title: 'Neighbouring rights',
    text: 'Income for performers and master owners when recordings are broadcast or played in public.',
    sources: [{ name: 'Gramex' }, { name: 'SAMI' }, { name: 'IFPI Sweden' }, { name: 'PPL' }],
  },
  {
    id: 'dsps',
    title: 'DSPs and direct sales',
    text: 'Reports straight from platforms and your own channels, on the same statement.',
    sources: [{ name: 'Spotify' }, { name: 'Apple Music' }, { name: 'YouTube' }, { name: 'Bandcamp' }, { name: 'Shopify' }],
  },
];

export const LOGO_GRID: Source[] = SOURCE_GROUPS.flatMap((g) => g.sources.slice(0, 3));
