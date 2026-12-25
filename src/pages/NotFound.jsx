import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', marginTop: '4rem' }}>
      <h1 style={{ fontSize: '4rem', color: '#dc2626', marginBottom: '1rem' }}>404</h1>
      <h2>Страница не найдена</h2>
      <p style={{ marginTop: '1rem', color: '#666' }}>Возможно, вы ввели неверный адрес.</p>
      <Link to="/" style={{ display: 'inline-block', marginTop: '2rem', color: '#2563eb', textDecoration: 'underline' }}>
        Вернуться на главную
      </Link>
    </div>
  );
}