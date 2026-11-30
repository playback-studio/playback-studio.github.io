// @ts-check
import { defineConfig } from 'astro/config';

// Served from the root of https://playback-studio.github.io (repo is <owner>.github.io, so no `base`).
// To move to the custom domain later: set `site` to 'https://www.playback.studio' and add public/CNAME.
export default defineConfig({
  site: 'https://playback-studio.github.io',
  output: 'static',
  trailingSlash: 'always',
  // Old mockup URLs and current live-site URLs → new structure (static meta-refresh pages).
  redirects: {
    '/artists': '/solutions/#artists',
    '/labels': '/solutions/#small-labels',
    '/distributors': '/solutions/',
    '/terms-conditions': '/legal/terms/',
    '/privacy-policy': '/legal/privacy/',
  },
});
