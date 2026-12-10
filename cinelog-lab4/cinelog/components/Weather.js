'use client';
import { useState } from 'react';
import { getJson } from '../lib/api';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';

const cities = { Київ: [50.45, 30.52], Львів: [49.84, 24.03], Одеса: [46.48, 30.73] };

export default function Weather() {
  const [days, setDays] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [coords, setCoords] = useState(cities['Київ']);

  async function load([lat, lon]) {
    setCoords([lat, lon]);
    setLoading(true);
    setError('');
    setDays(null);
    try {
      const { daily } = await getJson(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=5`);
      setDays(daily.time.map((date, i) => ({
        date, max: daily.temperature_2m_max[i], min: daily.temperature_2m_min[i], rain: daily.precipitation_probability_max[i],
      })));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  function locate() {
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (p) => load([p.coords.latitude, p.coords.longitude]),
      () => { setLoading(false); setError('Не вдалося визначити місце. Оберіть місто.'); },
      { timeout: 8000 },
    );
  }

  return (
    <>
      <h1>Погода на кіновечір</h1>
      <fieldset disabled={loading}>
        {Object.entries(cities).map(([name, c]) => <button key={name} onClick={() => load(c)}>{name}</button>)}
        <button onClick={locate}>Моє місце</button>
      </fieldset>
      {loading && <Loader />}
      {error && <ErrorMessage text={error} onRetry={() => load(coords)} />}
      <div className="grid">
        {days?.map((d) => (
          <article key={d.date} className="card">
            <h3>{d.date}</h3>
            <p>{d.min}…{d.max} °C</p>
            <p>Опади: {d.rain}%</p>
          </article>
        ))}
      </div>
    </>
  );
}
