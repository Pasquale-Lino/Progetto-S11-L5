// Ricerche.jsx
import React from 'react';

const Ricerche = ({ handleSearch }) => {
  const ricerche = [
    { id: 1, testo: 'Decenni' },
    { id: 2, testo: 'Rock' },
    { id: 3, testo: 'Pop' },
    { id: 5, testo: 'Hip Hop' },
    { id: 6, testo: 'Esplora per genere' },
    { id: 7, testo: 'Attività e mood' },
    { id: 8, testo: 'Classifiche' },
    { id: 9, testo: 'Audio spaziale' },
    { id: 10, testo: 'Video musicali' },
    { id: 11, testo: 'Nuovi artisti' },
    { id: 12, testo: 'Hit del passato' },
  ];

  return (
    <div>
      <h5 className="text-white">Ricerche popolari:</h5>
      <ul className="list-unstyled fs-5 text-danger">
        {ricerche.map((ricerca) => (
          <li
            key={ricerca.id}
            onClick={() => handleSearch(ricerca.testo)}
            style={{
              fontSize: '1rem',
              cursor: 'pointer',
              borderRadius: '10px',
              backgroundColor: '#111',
              padding: '5px 10px',
              transition: 'background-color 0.2s ease-in-out',
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = '#fff')}
            onMouseOut={(e) => (e.target.style.backgroundColor = '#000')}
            className="mb-2 text-center"
          >
            {ricerca.testo}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Ricerche;