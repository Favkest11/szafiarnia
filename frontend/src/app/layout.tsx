import type { Metadata } from 'next';
import Header from '@/components/header/Header';
import './globals.css';

export const metadata: Metadata = {
  title: 'szafiarnia — ubrania z drugiej ręki',
  description: 'Marketplace odzieży z drugiej ręki z wyszukiwaniem AI.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
