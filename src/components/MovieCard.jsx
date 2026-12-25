import React from 'react';
import { Link } from 'react-router-dom';

export function MovieCard({ movie }) {
  const posterUrl = movie.Poster !== 'N/A' ? movie.Poster : '/no-poster.svg';

  return (
    <article className="movie-card">
      <Link to={`/movie/${movie.imdbID}`} state={{ movie }} className="movie-link">
        <img src={posterUrl} alt={movie.Title} className="movie-poster" />
        <div className="movie-info">
          <h3>{movie.Title}</h3>
          <p className="movie-year">{movie.Year}</p>
        </div>
      </Link>
    </article>
  );
}