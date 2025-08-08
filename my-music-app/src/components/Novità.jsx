// Novità.jsx
import React from 'react';
import oneA from '/src/assets/images/1a.png';
import oneB from '/src/assets/images/1b.png';
import oneC from '/src/assets/images/1c.png';

const Novità = () => {
  return (
    <div className="d-flex flex-wrap justify-content-around m-3">
      <div className="card bg-dark text-white p-3 mb-3" style={{ width: '30%', minWidth: '250px' }}>
        <h5>NUOVA STAZIONE RADIO</h5>
        <p>Rilassati, al resto pensiamo noi. Ascolta Apple Music Chill</p>
        <img src={oneA} alt="Immagine 1" style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
      </div>
      <div className="card bg-dark text-white p-3 mb-3" style={{ width: '30%', minWidth: '250px' }}>
        <h5>NUOVA STAZIONE RADIO</h5>
        <p>Ecco la nuova casa della musica latina</p>
        <img src={oneB} alt="Immagine 2" style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
      </div>
      <div className="card bg-dark text-white p-3 mb-3" style={{ width: '30%', minWidth: '250px' }}>
        <h5>NUOVA STAZIONE RADIO</h5>
        <p>Musica Club qui per te da oggi</p>
        <img src={oneC} alt="Immagine 3" style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
      </div>
    </div>
  );
};

export default Novità;