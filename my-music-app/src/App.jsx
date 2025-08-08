// App.js
import React, { useState, useEffect, useRef } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaBars } from 'react-icons/fa';
import NavbarComponent from './components/NavbarComponent';
import MusicCard from './components/MusicCard';
import Section from './components/Section';
import Player from './components/Player';
import Footer from './components/Footer';
import Novità from './components/Novità';

const App = () => {
  const [musicData, setMusicData] = useState([]);
  const [showNavbar, setShowNavbar] = useState(false);
  const [searchTerm, setSearchTerm] = useState('queen');
  const [currentTrack, setCurrentTrack] = useState(null);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  const fetchMusicData = async (term = 'queen') => {
    try {
      const response = await fetch(`https://striveschool-api.herokuapp.com/api/deezer/search?q=${term}`);
      const data = await response.json();
      console.log('Dati recuperati:', data);
      setMusicData(data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    fetchMusicData(term);
  };

  const handlePlay = () => {
    setPlaying(true);
    audioRef.current.play();
  };

  const handlePause = () => {
    setPlaying(false);
    audioRef.current.pause();
  };

  useEffect(() => {
    fetchMusicData();
  }, []);

  useEffect(() => {
    if (audioRef.current && currentTrack) {
      audioRef.current.src = currentTrack.preview;
      if (playing) {
        audioRef.current.play();
      }
    }
  }, [currentTrack, playing]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
    <Container fluid className="vh-100">
      <Row className="h-100">
        <div className="d-block d-md-none bg-dark text-white p-2">
          <Button variant="outline-light" className="border-0" onClick={() => setShowNavbar(!showNavbar)}>
            <FaBars />
          </Button>
        </div>
        <Col xs={12} md={2} className={`bg-dark text-white p-3 ${showNavbar ? 'd-block' : 'd-none d-md-block'}`}>
          <NavbarComponent searchTerm={searchTerm} handleSearch={handleSearch} />
        </Col>
        <Col xs={12} md={10} className="p-3" style={{ backgroundColor: '#222', height: '100%', display: 'flex', flexDirection: 'column' }}>
          <div className="d-none d-md-block">
            <Player
              currentTrack={currentTrack}
              playing={playing}
              handlePlay={handlePlay}
              handlePause={handlePause}
            />
          </div>
          <div style={{ flexGrow: 1, overflowY: 'auto' }}>
            <Novità /> 
            <Section title="Nuove uscite" className="text-white">
              <Row>
                {musicData.map((music) => (
                  <Col xs={12} sm={6} md={4} lg={3} key={music.id}>
                    <MusicCard
                      title={music.title}
                      artist={music.artist.name}
                      image={music.album.cover_medium}
                      track={music}
                      setCurrentTrack={setCurrentTrack}
                      handlePlay={handlePlay}
                    />
                  </Col>
                ))}
                </Row>
              </Section>
            </div>
            <div className="d-block d-md-none">
              <Player currentTrack={currentTrack} playing={playing} handlePlay={handlePlay} handlePause={handlePause} />
            </div>
            <audio ref={audioRef} />
          </Col>
        </Row>
      </Container>
      <Footer />
    </div>
  );
};

export default App;