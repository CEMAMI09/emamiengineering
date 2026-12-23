import { PUBLIC_CONTACT_EMAIL, PUBLIC_SITE_URL } from 'astro:env/client';

export const site = {
  name: 'Emami Engineering',
  description: 'Emami Engineering builds SaaS products and custom apps, connects your tools, and helps improve software you already use.',
  email: PUBLIC_CONTACT_EMAIL || undefined,
  origin: PUBLIC_SITE_URL || import.meta.env.SITE || undefined,
};

export const mainLinks = [
  { href: '/#capabilities', label: 'Services' },
  { href: '/work/', label: 'Work' },
  { href: '/#studio', label: 'How we work' },
];
