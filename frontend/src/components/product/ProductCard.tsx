import Link from 'next/link';
import type { ProductCardData } from '@/lib/types';
import LikeButton from './LikeButton';
import styles from './ProductCard.module.css';

const priceFormat = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
  maximumFractionDigits: 0,
});

const avatarTones = ['#c9b8a4', '#a3b5ab', '#c4a9a4', '#b3b6c5', '#c5bfa0'];

function avatarTone(seller: string) {
  const sum = [...seller].reduce((total, char) => total + char.charCodeAt(0), 0);
  return avatarTones[sum % avatarTones.length];
}

export default function ProductCard({ product }: { product: ProductCardData }) {
  return (
    <article className={styles.card}>
      <div className={styles.seller}>
        <span
          className={styles.avatar}
          style={{ backgroundColor: avatarTone(product.seller) }}
          aria-hidden="true"
        />
        {product.seller}
      </div>

      <Link href={`/produkt/${product.id}`} className={styles.link}>
        <div
          className={styles.photo}
          style={{
            backgroundColor: product.tone,
            backgroundImage: product.image ? `url(${product.image})` : undefined,
          }}
        >
          <LikeButton initialCount={product.likes} productTitle={product.title} />
        </div>

        <p className={styles.price}>{priceFormat.format(product.price)}</p>
        <h3 className={styles.title}>{product.title}</h3>
        <p className={styles.meta}>
          {product.size ?? '—'} · {product.condition}
        </p>
      </Link>
    </article>
  );
}
