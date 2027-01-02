import { BoxIcon, CardIcon, ShieldIcon } from '../icons';
import styles from './Features.module.css';

const features = [
  {
    icon: ShieldIcon,
    title: 'Ochrona kupującego',
    text: 'Zwrot pieniędzy, jeśli rzecz nie dotrze.',
  },
  {
    icon: CardIcon,
    title: 'Bezpieczne płatności',
    text: 'Płacisz dopiero przy zakupie w aplikacji.',
  },
  {
    icon: BoxIcon,
    title: 'Wysyłka do paczkomatu',
    text: 'Etykieta generuje się automatycznie.',
  },
];

export default function Features() {
  return (
    <section id="jak-to-dziala" className={styles.features} aria-label="Jak to działa">
      {features.map(({ icon: Icon, title, text }) => (
        <div key={title} className={styles.item}>
          <span className={styles.iconWrap}>
            <Icon />
          </span>
          <div>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.text}>{text}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
