import Link from 'next/link';
import styles from './Footer.module.css';

const REPO_URL = 'https://github.com/Favkest11/szafiarnia';

const columns = [
  {
    title: 'Szafiarnia',
    links: [
      { label: 'O nas', href: '/o-nas' },
      { label: 'Jak to działa', href: '/#jak-to-dziala' },
    ],
  },
  {
    title: 'Pomoc',
    links: [
      { label: 'Centrum pomocy', href: '/pomoc' },
      { label: 'Bezpieczeństwo', href: '/bezpieczenstwo' },
    ],
  },
  {
    title: 'Projekt',
    links: [
      { label: 'GitHub', href: REPO_URL },
      { label: 'Dokumentacja', href: `${REPO_URL}#readme` },
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.about}>
            <p className={styles.logo}>szafiarnia</p>
            <p>Marketplace odzieży z drugiej ręki z wyszukiwaniem AI.</p>
            <p>Projekt dyplomowy · Next.js · Express · PostgreSQL + pgvector</p>
          </div>

          <nav className={styles.columns} aria-label="Stopka">
            {columns.map((column) => (
              <div key={column.title}>
                <p className={styles.columnTitle}>{column.title}</p>
                <ul className={styles.links}>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <p className={styles.copyright}>
          © {new Date().getFullYear()} szafiarnia – praca dyplomowa
        </p>
      </div>
    </footer>
  );
}
