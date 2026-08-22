// @ts-check
import { defineConfig } from 'astro/config';

// Locales mirror kingshot-rally-web/src/i18n so both sites offer the same set.
export default defineConfig({
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de', 'tr', 'fr', 'pl', 'zh', 'ar', 'ja', 'es'],
    routing: { prefixDefaultLocale: false },
  },
});
