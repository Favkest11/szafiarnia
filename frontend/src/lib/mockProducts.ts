import type { ProductCardData } from './types';

// Dane z makiety. Zostaną zastąpione odpowiedzią GET /api/products.
export const recommendedProducts: ProductCardData[] = [
  { id: 1, title: 'Wełniany płaszcz', price: 189, size: 'M', condition: 'bardzo dobry', seller: 'ania_k', likes: 24, tone: '#e8ddd1' },
  { id: 2, title: 'Lniana sukienka', price: 95, size: 'S', condition: 'nowy z metką', seller: 'tomek.w', likes: 41, tone: '#d8e0db' },
  { id: 3, title: 'Sweter oversize', price: 60, size: 'L', condition: 'dobry', seller: 'kasia_m', likes: 12, tone: '#ece1de' },
  { id: 4, title: 'Skórzane botki', price: 140, size: '38', condition: 'bardzo dobry', seller: 'ola.vintage', likes: 33, tone: '#dfdad3' },
  { id: 5, title: 'Koszula w kratę', price: 45, size: 'M', condition: 'dobry', seller: 'marta_z', likes: 8, tone: '#e2e5ec' },
  { id: 6, title: 'Torebka na ramię', price: 120, size: null, condition: 'nowy bez metki', seller: 'szafa_ewy', likes: 57, tone: '#efe6d9' },
  { id: 7, title: 'Jeansy prosto', price: 70, size: 'W30', condition: 'bardzo dobry', seller: 'piotr88', likes: 19, tone: '#d8e0dc' },
  { id: 8, title: 'Kurtka dziecięca', price: 55, size: '116', condition: 'dobry', seller: 'mama_janka', likes: 6, tone: '#e5dcd6' },
  { id: 9, title: 'Kardigan vintage', price: 80, size: 'M', condition: 'dobry', seller: 'retro.lu', likes: 29, tone: '#e7e4d9' },
  { id: 10, title: 'Szal z kaszmiru', price: 99, size: null, condition: 'bardzo dobry', seller: 'zuza.b', likes: 15, tone: '#dedde5' },
];
