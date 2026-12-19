export type NavLink = { label: string; to: string };

export const primaryNav: NavLink[] = [
  { label: 'Services', to: '/services' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Case studies', to: '/case-studies' },
  { label: 'Industries', to: '/industries' },
  { label: 'Technology', to: '/technology' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const ctaNav = { label: 'Build with us', to: '/contact' };
