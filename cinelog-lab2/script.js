const $ = (selector) => document.querySelector(selector);

function show(element, text, isError = false) {
  element.textContent = text;
  element.classList.toggle('error', isError);
}

// Перевірка реєстрації
const rules = {
  login: [/^[A-Za-z0-9_]{3,20}$/, 'Логін: 3–20 латинських літер, цифр або _'],
  email: [/^\S+@\S+\.\S+$/, 'Введіть пошту у форматі name@example.com'],
  password: [/^.{8,}$/, 'Пароль має бути не коротшим за 8 символів'],
};

function validate(id) {
  const input = $('#' + id);
  const [pattern, message] = rules[id];
  const ok = pattern.test(input.value);
  $(`#${id}-error`).textContent = ok ? '' : message;
  input.setAttribute('aria-invalid', String(!ok));
  return ok;
}

const registerForm = $('#register-form');
if (registerForm) {
  Object.keys(rules).forEach((id) => $('#' + id).addEventListener('blur', () => validate(id)));

  registerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const valid = Object.keys(rules).map(validate).every(Boolean);
    const agreed = registerForm.elements.rules.checked;
    const ok = valid && agreed;
    show($('#register-message'), ok ? 'Дані правильні' : 'Виправте помилки та погодьтеся з правилами', !ok);
  });

  // Вхід: порівняння з наперед заданими даними (лише для лаби)
  $('#login-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const ok = $('#user').value === 'admin' && $('#pass').value === 'cinelog123';
    show($('#login-message'), ok ? 'Вітаю, admin!' : 'Неправильний логін або пароль', !ok);
  });
}

// Щоденник
const addForm = $('#add-form');
if (addForm) {
  const body = $('tbody');
  const message = $('#diary-message');
  const today = () => new Date().toLocaleDateString('uk-UA');

  addForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = $('#title').value.trim();
    if (!title) {
      show(message, 'Введіть назву фільму', true);
      return;
    }
    const status = $('#status').value;
    const row = body.insertRow();
    [title, status, '—', status === 'Переглянув' ? today() : '—'].forEach((text) => {
      row.insertCell().textContent = text;
    });
    addForm.reset();
    show(message, `Додано: ${title}`);
  });

  // Одна кнопка, різні дії: назва події береться зі списку, без if
  $('#actions-form').addEventListener('submit', (event) => {
    event.preventDefault();
    document.dispatchEvent(new CustomEvent($('#action').value));
  });

  document.addEventListener('count', () => show(message, `Фільмів у списку: ${body.rows.length}`));

  document.addEventListener('mark-all', () => {
    Array.from(body.rows).forEach((row) => {
      row.cells[1].textContent = 'Переглянув';
      row.cells[3].textContent = row.cells[3].textContent.replace('—', today());
    });
    show(message, 'Усі фільми позначено переглянутими');
  });

  document.addEventListener('remove-last', () => {
    body.rows[body.rows.length - 1]?.remove();
    show(message, `Залишилося фільмів: ${body.rows.length}`);
  });
}
