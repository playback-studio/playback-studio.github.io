// @ts-check
import { defineConfig } from 'astro/config';

// Served from the root of https://playback-studio.github.io (repo is <owner>.github.io, so no `base`).
// To move to the custom domain later: set `site` to 'https://www.playback.studio' and add public/CNAME.
export default defineConfig({
  site: 'https://playback-studio.github.io',
  output: 'static',
});
