export type ProductCardData = {
  id: number;
  title: string;
  price: number;
  size: string | null;
  condition: string;
  seller: string;
  likes: number;
  // Kolor tła zamiast zdjęcia, dopóki karty nie pobierają danych z /api/products.
  tone: string;
  image?: string;
};
