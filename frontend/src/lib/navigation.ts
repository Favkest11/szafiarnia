export type NavItem = {
  label: string;
  href: string;
  highlight?: boolean;
};

// Kolejność jak w makiecie strony głównej.
export const mainNav: NavItem[] = [
  { label: 'Kobiety', href: '/kategoria/kobiety' },
  { label: 'Mężczyźni', href: '/kategoria/mezczyzni' },
  { label: 'Dzieci', href: '/kategoria/dzieci' },
  { label: 'Obuwie', href: '/kategoria/obuwie' },
  { label: 'Torebki', href: '/kategoria/torebki' },
  { label: 'Akcesoria', href: '/kategoria/akcesoria' },
  { label: 'Dom i tekstylia', href: '/kategoria/dom-i-tekstylia' },
  { label: 'Vintage', href: '/kategoria/vintage' },
  { label: 'Okazje', href: '/okazje', highlight: true },
];
