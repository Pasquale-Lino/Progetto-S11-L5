// Section.js

import React from 'react';

const Section = ({ title, children }) => {
  console.log('Section riceve figli:', children); // Verifica se il componente Section sta ricevendo i figli correttamente
  return (
    <div className="section text-white">
      <h2>{title}</h2>
      {children}
    </div>
  );
};

export default Section;