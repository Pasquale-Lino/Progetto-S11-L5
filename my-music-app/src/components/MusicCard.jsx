// MusicCard.jsx
import React, { useState } from 'react';
import { FaHeart, FaRegHeart, FaPlay } from 'react-icons/fa';

const MusicCard = ({ title, artist, image, track, setCurrentTrack, handlePlay }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handlePlayClick = () => {
    setCurrentTrack(track);
    handlePlay();
  };

  return (
    <div
      onMouseOver={() => setIsHovered(true)}
      onMouseOut={() => setIsHovered(false)}
    >
      <div style={{ position: 'relative' }}>
        <img
          src={image}
          alt={title}
          style={{
            filter: isHovered ? 'brightness(50%)' : 'none',
            transition: 'filter 0.2s ease-in-out',
          }}
        />
        {isHovered && (
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              fontSize: '24px',
              cursor: 'pointer',
            }}
            onClick={handlePlayClick}
          >
            <FaPlay />
          </div>
        )}
      </div>
      <h6 className="text-white">{title}</h6>
      <p className="text-white">{artist}</p>
      <button className="text-white bg-transparent border-0 mb-5 fs-4">
        <FaHeart />
      </button>
    </div>
  );
};

export default MusicCard;
