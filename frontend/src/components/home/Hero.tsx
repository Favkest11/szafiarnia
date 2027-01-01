import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <p className={styles.eyebrow}>Garderoba z drugiej ręki</p>
        <h1 className={styles.title}>
          Daj ubraniom <br />
          drugie życie
        </h1>
        <p className={styles.lead}>
          Sprzedawaj to, czego nie nosisz. Kupuj wyjątkowe rzeczy w dobrych cenach – bez prowizji
          dla sprzedających.
        </p>
        <div className={styles.buttons}>
          <Link href="/sprzedaj" className={styles.primary}>
            Zacznij sprzedawać
          </Link>
          <Link href="#jak-to-dziala" className={styles.secondary}>
            Jak to działa?
          </Link>
        </div>
      </div>

      <div className={styles.photos} aria-hidden="true">
        <div className={`${styles.photo} ${styles.photoMain}`}>
          <span className={styles.priceTag}>od 25 zł · stan: bardzo dobry</span>
        </div>
        <div className={`${styles.photo} ${styles.photoBag}`} />
        <div className={`${styles.photo} ${styles.photoShoes}`} />
      </div>
    </section>
  );
}
