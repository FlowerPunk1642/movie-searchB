import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MovieCard } from '../components/MovieCard';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const [inputValue, setInputValue] = useState(query);
  const [movies, setMovies] = useState([]);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);

  useEffect(() => {
    setInputValue(query);
  }, [query]);

  useEffect(() => {
    if (!query.trim()) {
      setMovies([]);
      setStatus('idle');
      setError(null);
      return;
    }

    const controller = new AbortController();

    const fetchMovies = async () => {
      setStatus('loading');
      setError(null);

      try {
        const res = await fetch(
          `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${API_KEY}`,
          { signal: controller.signal }
        );
        const data = await res.json();

        if (data.Error) {
          setMovies([]);
          setStatus('error');
          setError('Ничего не найдено. Попробуйте на английском.');
          return;
        }

        setMovies(data.Search || []);
        setStatus('success');
      } catch (err) {
        if (err.name !== 'AbortError') {
          setMovies([]);
          setStatus('error');
          setError('Ошибка сети');
        }
      }
    };

    fetchMovies();

    return () => controller.abort();
  }, [query]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setSearchParams({ q: inputValue.trim() });
    }
  };

  return (
    <div>
      <form onSubmit={handleSearch} className="search-bar">
        <input
          type="text"
          placeholder="Введите название фильма..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit" disabled={status === 'loading'}>Найти</button>
      </form>

      {status === 'idle' && <p className="message">Введите название фильма и нажмите «Найти».</p>}
      {status === 'loading' && <div className="spinner"></div>}
      {status === 'error' && <p className="message error">{error}</p>}

      {status === 'success' && movies.length > 0 && (
        <div className="movie-grid">
          {movies.map(movie => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}
