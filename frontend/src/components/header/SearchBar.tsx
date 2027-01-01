'use client';

import { FormEvent, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CloseIcon, SearchIcon, SparkleIcon } from '../icons';
import styles from './SearchBar.module.css';

const PLACEHOLDER_NORMAL = 'Szukaj ubrań, marek lub opisz, czego szukasz…';
const PLACEHOLDER_AI = 'Opisz rzecz własnymi słowami, np. „coś na wesele w plenerze”';

export default function SearchBar() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  // Tryb AI = wyszukiwanie po znaczeniu opisu (embeddingi), a nie po słowach kluczowych.
  const [aiMode, setAiMode] = useState(false);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const phrase = query.trim();
    if (!phrase) {
      inputRef.current?.focus();
      return;
    }
    const params = new URLSearchParams({ q: phrase });
    if (aiMode) params.set('tryb', 'ai');
    router.push(`/szukaj?${params.toString()}`);
  }

  function toggleAiMode() {
    setAiMode((current) => !current);
    inputRef.current?.focus();
  }

  return (
    <form
      role="search"
      className={`${styles.search} ${aiMode ? styles.searchAi : ''}`}
      onSubmit={handleSubmit}
    >
      <button type="submit" className={styles.submit} aria-label="Szukaj">
        <SearchIcon />
      </button>

      <label htmlFor="site-search" className="visually-hidden">
        Szukaj w szafiarni
      </label>
      <input
        id="site-search"
        ref={inputRef}
        type="search"
        className={styles.input}
        placeholder={aiMode ? PLACEHOLDER_AI : PLACEHOLDER_NORMAL}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        autoComplete="off"
      />

      {query && (
        <button
          type="button"
          className={styles.clear}
          aria-label="Wyczyść wyszukiwanie"
          onClick={() => {
            setQuery('');
            inputRef.current?.focus();
          }}
        >
          <CloseIcon size={14} />
        </button>
      )}

      <button
        type="button"
        className={`${styles.aiToggle} ${aiMode ? styles.aiToggleActive : ''}`}
        aria-pressed={aiMode}
        onClick={toggleAiMode}
      >
        <SparkleIcon size={12} />
        Szukaj opisem
      </button>
    </form>
  );
}
