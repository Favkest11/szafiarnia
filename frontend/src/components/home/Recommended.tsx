import Link from 'next/link';
import ProductCard from '@/components/product/ProductCard';
import { recommendedProducts } from '@/lib/mockProducts';
import { ArrowRightIcon } from '../icons';
import styles from './Recommended.module.css';

export default function Recommended() {
  return (
    <section className={styles.section} aria-labelledby="polecane-title">
      <div className={styles.head}>
        <h2 id="polecane-title" className={styles.title}>
          Polecane dla Ciebie
        </h2>
        <Link href="/katalog" className={styles.more}>
          Zobacz więcej <ArrowRightIcon />
        </Link>
      </div>

      <div className={styles.grid}>
        {recommendedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
