'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { mainNav } from '@/lib/navigation';
import styles from './Header.module.css';

export default function CategoryNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Kategorie">
      <ul className={`container ${styles.navList}`}>
        {mainNav.map((item) => {
          const active = pathname.startsWith(item.href);
          const classes = [
            styles.navLink,
            item.highlight ? styles.navLinkHighlight : '',
            active ? styles.navLinkActive : '',
          ].join(' ');

          return (
            <li key={item.href}>
              <Link href={item.href} className={classes} aria-current={active ? 'page' : undefined}>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
