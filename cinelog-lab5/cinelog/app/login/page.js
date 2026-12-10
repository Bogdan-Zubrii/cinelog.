import { login } from '../actions';

const errors = { wrong: 'Неправильний логін або пароль.', blocked: 'Акаунт заблоковано.' };

export default async function Page({ searchParams }) {
  const { error } = await searchParams;
  return (
    <>
      <h1>Вхід</h1>
      <form action={login}>
        <input name="login" placeholder="Логін" aria-label="Логін" required />
        <input name="password" type="password" placeholder="Пароль" aria-label="Пароль" required />
        <button>Вхід</button>
      </form>
      {error && <p className="error" role="alert">{errors[error]}</p>}
    </>
  );
}
