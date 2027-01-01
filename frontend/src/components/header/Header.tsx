import Link from 'next/link';
import { UserIcon } from '../icons';
import CategoryNav from './CategoryNav';
import SearchBar from './SearchBar';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.promo}>
        Darmowa wysyłka przy pierwszym zakupie · Ochrona kupującego przy każdej transakcji
      </div>

      <div className={`container ${styles.bar}`}>
        <Link href="/" className={styles.logo}>
          szafiarnia<span className={styles.logoDot} aria-hidden="true" />
        </Link>

        <SearchBar />

        <div className={styles.actions}>
          <Link href="/logowanie" className={styles.loginButton} aria-label="Zaloguj się">
            <UserIcon />
            <span className={styles.loginLabel}>Zaloguj się</span>
          </Link>
          <Link href="/sprzedaj" className={styles.sellButton}>
            Sprzedaj
          </Link>
        </div>
      </div>

      <CategoryNav />
    </header>
  );
}
