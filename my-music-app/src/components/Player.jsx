// Player.jsx
import React, { useState } from 'react';
import { FaRandom, FaStepBackward, FaPlay, FaPause, FaStepForward, FaVolumeUp } from 'react-icons/fa';
import apple from '../assets/logos/apple.svg';

const Player = ({ currentTrack, playing, handlePlay, handlePause }) => {
  const [volumeOpen, setVolumeOpen] = useState(false);

  const handleVolumeChange = (e) => {
    const audio = document.querySelector('audio');
    if (audio) {
      audio.volume = e.target.value / 100;
    }
  };

  return (
    <div className="bg-black text-white p-3 mb-3 d-flex justify-content-between align-items-center position-relative" style={{
              borderRadius: '10px',
            }}>
      {currentTrack && (
        <div className="d-flex align-items-center">
          <img src={currentTrack.album.cover_small} alt={currentTrack.title} style={{ width: '50px', height: '50px' }} />
          <div className="d-none d-md-block ms-2">
            <span>{currentTrack.title}</span>
            <span className="d-block">{currentTrack.artist.name}</span>
          </div>
        </div>
      )}
      
      <div className="d-flex align-items-center">
        <button variant="outline-light" className="me-2 border-0 bg-transparent text-white"><FaRandom /></button>
        <button variant="outline-light" className="me-2 border-0 bg-transparent text-white"><FaStepBackward /></button>
        <button variant="outline-light" className="me-2 border-0 bg-transparent text-white" onClick={playing ? handlePause : handlePlay}>
          {playing ? <FaPause /> : <FaPlay />}
        </button>
        <button variant="outline-light" className="me-2 border-0 bg-transparent text-white"><FaStepForward /></button>
      </div>
      <div className="d-none d-md-block mx-auto">
        <img src={apple} alt="Apple Logo" style={{filter: "brightness(0) invert(1)", width: '30px', height: '30px' }} />
      </div>
      <div className="d-flex align-items-center position-relative">
        <button className="d-md-none border-0 bg-transparent text-white" onClick={() => setVolumeOpen(!volumeOpen)}>
          <FaVolumeUp />
        </button>
        <div className={`d-none d-md-block`}>
          <FaVolumeUp className="me-2" />
          <input type="range" min="0" max="100" defaultValue="100" className="bg-transparent" onChange={handleVolumeChange} />
        </div>
        {volumeOpen && (
          <div className="d-md-none position-absolute bg-transparent p-2" style={{ bottom: '100%', right: 0 }}>
            <input type="range" min="0" max="100" defaultValue="100" className="bg-transparent" onChange={handleVolumeChange} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Player;