import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

export default function MovieDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [movie, setMovie] = useState(location.state?.movie || null);
  const [loading, setLoading] = useState(!location.state?.movie);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchDetails = async () => {
      if (!movie) setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `https://www.omdbapi.com/?i=${id}&plot=full&apikey=${API_KEY}`,
          { signal: controller.signal }
        );
        const data = await res.json();

        if (data.Error) {
          setError(data.Error);
          setMovie(null);
        } else {
          setMovie(data);
        }
        setLoading(false);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Ошибка сети');
          setLoading(false);
        }
      }
    };

    if (id) {
      fetchDetails();
    }

    return () => controller.abort();
  }, [id]);

  if (loading) return <div className="spinner"></div>;
  if (error) return <div className="message error">Ошибка: {error}</div>;
  if (!movie) return null;

  return (
    <div className="details-container">
      <button onClick={() => navigate(-1)} className="back-btn">← Назад</button>

      <div className="details-content">
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : '/no-poster.svg'}
          alt={movie.Title}
          className="details-poster"
        />

        <div className="details-info">
          <h1>{movie.Title}</h1>
          <p><strong>Год:</strong> {movie.Year}</p>
          <p><strong>Жанр:</strong> {movie.Genre || '—'}</p>
          <p><strong>Режиссер:</strong> {movie.Director || '—'}</p>
          <p><strong>Рейтинг:</strong> ⭐ {movie.imdbRating || '—'}</p>
          <div className="plot">
            <h3>Описание:</h3>
            <p>{movie.Plot && movie.Plot !== 'N/A' ? movie.Plot : 'Описание отсутствует.'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}