// NavbarComponent.jsx
import React from 'react';
import { Navbar, Form, FormControl, Button } from 'react-bootstrap';
import { FaSearch, FaHome, FaBroadcastTower, FaBolt } from 'react-icons/fa';
import logo from '../assets/logos/music.svg';
import Ricerche from './Ricerche';

const NavbarComponent = ({ searchTerm, handleSearch }) => {
  return (
    <Navbar className="flex-column">
      <Navbar.Brand href="#home" className="mb-4">
        <img src={logo} alt="Logo" style={{ filter: "brightness(0) invert(1)", width: '100%', height: 'auto' }} />
      </Navbar.Brand>
      <Form className="d-flex mb-4" onSubmit={(e) => e.preventDefault()}>
        <FormControl
          type="search"
          placeholder="Cerca"
          className="me-2 border-0"
          style={{ backgroundColor: '#000', color: '#fff' }}
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
        />
        <Button variant="outline-light" className="border-0" onClick={() => handleSearch(searchTerm)}>
          <FaSearch />
        </Button>
      </Form>
      <ul className="list-unstyled fs-4 text-white">
        <li className="mb-2">
          <FaHome className="me-2" />
          <span>Home</span>
        </li>
        <li className="mb-2">
          <FaBolt className="me-2" />
          <span>Novità</span>
        </li>
        <li className="mb-2">
          <FaBroadcastTower className="me-2" />
          <span>Radio</span>
        </li>
      </ul>
          <Ricerche handleSearch={handleSearch} />
    </Navbar>
  );
};

export default NavbarComponent;