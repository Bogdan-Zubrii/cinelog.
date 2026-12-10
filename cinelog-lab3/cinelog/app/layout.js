import Link from 'next/link';
import './globals.css';

export const metadata = { title: 'CineLog' };

export default function Layout({ children }) {
  return (
    <html lang="uk">
      <body>
        <header>
          <strong>CineLog</strong>
          <nav>
            <Link href="/">Головна</Link>
            <Link href="/search">Пошук</Link>
            <Link href="/movie-night">Кіновечір</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>Дані про фільми: TMDB (сайт не схвалений і не сертифікований TMDB). Погода: Open-Meteo.</footer>
      </body>
    </html>
  );
}
