import Link from 'next/link';
import { SparkleIcon } from '../icons';
import styles from './AiBanner.module.css';

const EXAMPLE_QUERY = 'coś lekkiego na wesele w plenerze, w odcieniach zieleni';

export default function AiBanner() {
  const exampleHref = `/szukaj?${new URLSearchParams({ q: EXAMPLE_QUERY, tryb: 'ai' })}`;

  return (
    <section className={styles.banner}>
      <SparkleIcon size={32} className={styles.icon} />
      <div className={styles.text}>
        <h2 className={styles.title}>Nie wiesz, jak to nazwać? Opisz to.</h2>
        <p className={styles.subtitle}>
          Wyszukiwanie AI rozumie sens: „{EXAMPLE_QUERY}”.
        </p>
      </div>
      <Link href={exampleHref} className={styles.button}>
        Wypróbuj
      </Link>
    </section>
  );
}
