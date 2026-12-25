import React, { useState, useEffect } from 'react';
import { MovieCard } from '../components/MovieCard';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?s=Marvel&apikey=${API_KEY}`)
      .then(res => res.json())
      .then(data => {
        if (data.Search) {
          setMovies(data.Search);
        } else {
          setError(data.Error || 'Не удалось загрузить подборку');
        }
        setLoading(false);
      })
      .catch(() => {
        setError('Ошибка сети');
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="spinner"></div>;
  if (error) return <p className="message error">Ошибка: {error}</p>;

  return (
    <div>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Популярные фильмы</h1>
      <div className="movie-grid">
        {movies.map(movie => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}