import { register } from '../actions';

const errors = { format: 'Логін: 3–20 латинських літер, цифр або _. Пароль: 8–72 символи.', taken: 'Такий логін уже є.' };

export default async function Page({ searchParams }) {
  const { error } = await searchParams;
  return (
    <>
      <h1>Реєстрація</h1>
      <form action={register}>
        <input name="login" placeholder="Логін" aria-label="Логін" required />
        <input name="password" type="password" placeholder="Пароль" aria-label="Пароль" required />
        <button>Реєстрація</button>
      </form>
      {error && <p className="error" role="alert">{errors[error]}</p>}
    </>
  );
}
