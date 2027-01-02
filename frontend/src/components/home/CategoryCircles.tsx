import Link from 'next/link';
import { homeCategories } from '@/lib/homeCategories';
import styles from './CategoryCircles.module.css';

export default function CategoryCircles() {
  return (
    <section className={styles.section} aria-labelledby="kategorie-title">
      <h2 id="kategorie-title" className={styles.title}>
        Kategorie
      </h2>

      <ul className={styles.list}>
        {homeCategories.map((category) => (
          <li key={category.slug}>
            <Link href={`/kategoria/${category.slug}`} className={styles.item}>
              <span
                className={styles.circle}
                style={{
                  backgroundColor: category.tone,
                  backgroundImage: category.image ? `url(${category.image})` : undefined,
                }}
              />
              <span className={styles.name}>{category.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
