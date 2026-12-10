export async function getJson(url) {
  let response;
  try {
    response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  } catch (error) {
    throw new Error(error.name === 'TimeoutError' ? 'Сервер не відповів за 8 секунд' : 'Немає з’єднання із сервером');
  }
  if (!response.ok) throw new Error(`Помилка запиту: ${response.status}`);
  return response.json();
}

export function movieUrl(query, page) {
  return `/api/movies?${new URLSearchParams({ query, page })}`;
}
