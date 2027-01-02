'use client';

import { useState } from 'react';
import { HeartIcon } from '../icons';
import styles from './ProductCard.module.css';

type Props = {
  initialCount: number;
  productTitle: string;
};

export default function LikeButton({ initialCount, productTitle }: Props) {
  const [liked, setLiked] = useState(false);
  const count = initialCount + (liked ? 1 : 0);

  return (
    <button
      type="button"
      className={`${styles.like} ${liked ? styles.likeActive : ''}`}
      aria-pressed={liked}
      aria-label={`${liked ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}: ${productTitle}`}
      onClick={(event) => {
        // Karta jest linkiem, więc kliknięcie serduszka nie może otwierać produktu.
        event.preventDefault();
        setLiked((current) => !current);
      }}
    >
      <HeartIcon filled={liked} />
      {count}
    </button>
  );
}
