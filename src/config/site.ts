export const siteConfig = {
  name: 'Nivex Labs',
  legalName: 'Nivex Labs',
  tagline: 'Software, AI and automation under one roof.',
  description:
    'Nivex Labs is a full-service software and AI agency. We design, build and run web products, backend systems, cloud infrastructure, data platforms and AI automations for ambitious teams.',
  url: 'https://nivexlabs.com',
  email: 'info@nivexlabs.com',
  logo: '/nivex-labs-logo.svg',
  ogImage: '/og-image.png',
  socials: {
    linkedin: 'https://www.linkedin.com/company/nivex-labs/',
    github: 'https://github.com/nivex-labs',
  },
} as const;

export const contactConfig = {
  teamSizes: ['1–10', '11–50', '51–200', '201–1000', '1000+'],
  budgetRanges: ['< $10k', '$10k – $25k', '$25k – $75k', '$75k+', 'Not sure yet'],
} as const;

export const heroPoints = [
  'Strategy, design and engineering in one team',
  'AI and automation built for real operations',
  'You own the code, docs and cloud',
] as const;
