'use client';
import { useState } from 'react';

export default function SearchBar({ onSearch, disabled }) {
  const [text, setText] = useState('');
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSearch(text.trim()); }}>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Назва фільму" aria-label="Назва фільму" />
      <button disabled={disabled}>Шукати</button>
    </form>
  );
}
