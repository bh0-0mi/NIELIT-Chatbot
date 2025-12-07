import React from 'react';

const NielitLogo = ({ width = "40", height = "40", className }) => {
  return (
    <img 
      // Accessing file directly from the public folder
      src="/logo.jpg" 
      alt="NIELIT Logo" 
      width={width} 
      height={height}
      className={className} 
    />
  );
};

export default NielitLogo;