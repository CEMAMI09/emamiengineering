import { defineConfig, envField } from 'astro/config';

export default defineConfig({
  trailingSlash: 'always',
  env: {
    schema: {
      PUBLIC_SITE_URL: envField.string({ context: 'client', access: 'public', optional: true, url: true }),
      PUBLIC_CONTACT_EMAIL: envField.string({ context: 'client', access: 'public', optional: true, email: true }),
    },
  },
});
