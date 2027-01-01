export type HomeCategory = {
  name: string;
  slug: string;
  // Kolor tła koła, dopóki nie ma zdjęć kategorii z API.
  tone: string;
  image?: string;
};

export const homeCategories: HomeCategory[] = [
  { name: 'Sukienki', slug: 'sukienki', tone: '#e8ddd1' },
  { name: 'Kurtki i płaszcze', slug: 'kurtki-i-plaszcze', tone: '#dde5df' },
  { name: 'Swetry', slug: 'swetry', tone: '#efe4d6' },
  { name: 'Obuwie', slug: 'obuwie', tone: '#e4ddd8' },
  { name: 'Torebki', slug: 'torebki', tone: '#dde2e7' },
  { name: 'Dziecięce', slug: 'dzieciece', tone: '#f0e2da' },
];
