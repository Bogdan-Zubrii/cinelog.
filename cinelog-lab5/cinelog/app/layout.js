import Link from 'next/link';
import { cookies } from 'next/headers';
import { getUser } from '../lib/auth';
import { logout, toggleTheme } from './actions';
import './globals.css';

export const metadata = { title: 'CineLog' };

export default async function Layout({ children }) {
  const user = await getUser();
  const hour = new Date().getHours();
  const theme = (await cookies()).get('theme')?.value ?? (hour >= 7 && hour < 19 ? 'light' : 'dark');
  return (
    <html lang="uk" data-theme={theme}>
      <body>
        <header>
          <strong>CineLog</strong>
          <nav>
            <Link href="/">Головна</Link>
            <Link href="/search">Пошук</Link>
            <Link href="/diary">Щоденник</Link>
            <Link href="/movie-night">Кіновечір</Link>
            {user?.role === 'admin' && <Link href="/admin">Адмін</Link>}
            {!user && <><Link href="/login">Вхід</Link><Link href="/register">Реєстрація</Link></>}
          </nav>
          <form action={toggleTheme}><button name="theme" value={theme === 'light' ? 'dark' : 'light'}>Змінити тему</button></form>
          {user && <form action={logout}><button>Вийти ({user.login})</button></form>}
        </header>
        <main>{children}</main>
        <footer>Дані про фільми: TMDB (сайт не схвалений і не сертифікований TMDB). Погода: Open-Meteo.</footer>
      </body>
    </html>
  );
}
