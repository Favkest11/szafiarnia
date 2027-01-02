import AiBanner from '@/components/home/AiBanner';
import CategoryCircles from '@/components/home/CategoryCircles';
import Features from '@/components/home/Features';
import Hero from '@/components/home/Hero';
import Recommended from '@/components/home/Recommended';

export default function HomePage() {
  return (
    <main className="container">
      <Hero />
      <CategoryCircles />
      <Recommended />
      <AiBanner />
      <Features />
    </main>
  );
}
