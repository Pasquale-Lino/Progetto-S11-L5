// MenuItem.js
import React from 'react';

const MenuItem = ({ label, onClick }) => {
  return (
    <li>
      <a onClick={onClick}>{label}</a>
    </li>
  );
};

export default MenuItem;