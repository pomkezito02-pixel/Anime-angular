import { useEffect, useState } from 'react';
import { getTopAnime, searchAnime } from './services/animeService';
import AnimeCard from './components/AnimeCard';
import AnimeModal from './components/AnimeModal';
import './App.css';

export default function App() {
  const [animes, setAnimes] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    getTopAnime()
      .then(setAnimes)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleSearch(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      setAnimes(query.trim() ? await searchAnime(query) : await getTopAnime());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header className="navbar">
        <h1>AnimeStream</h1>
        <form onSubmit={handleSearch}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar anime..."
          />
          <button type="submit">Buscar</button>
        </form>
      </header>

      <main>
        {loading && <p>Cargando...</p>}
        {error && <p className="error">{error}</p>}
        <section className="grid">
          {animes.map((a) => (
            <AnimeCard key={a.mal_id} anime={a} onSelect={setSelected} />
          ))}
        </section>
      </main>

      <AnimeModal anime={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
