import { defineConfig, envField } from 'astro/config';

const productionDomain = process.env.VERCEL_ENV === 'production'
  ? process.env.VERCEL_PROJECT_PRODUCTION_URL
  : undefined;

export default defineConfig({
  trailingSlash: 'always',
  site: productionDomain ? `https://${productionDomain}` : undefined,
  env: {
    schema: {
      PUBLIC_SITE_URL: envField.string({ context: 'client', access: 'public', optional: true, url: true }),
      PUBLIC_CONTACT_EMAIL: envField.string({ context: 'client', access: 'public', optional: true, email: true }),
      PUBLIC_FORMSPREE_ENDPOINT: envField.string({
        context: 'client',
        access: 'public',
        url: true,
        default: 'https://formspree.io/f/mbgypbwz',
      }),
    },
  },
});
