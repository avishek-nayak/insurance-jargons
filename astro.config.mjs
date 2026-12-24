import { defineConfig } from 'astro/config';

export default defineConfig({
  // Addresses from the earlier version of the site
  redirects: {
    '/type/health': '/insurance/health/',
    '/type/term': '/insurance/term-life/',
    '/type/accident': '/insurance/accident/',
    '/type/everyday': '/',
  },
});
