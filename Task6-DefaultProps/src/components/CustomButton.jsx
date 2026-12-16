import React from 'react';

function CustomButton({ label = "Click Here", bgColor = "#2563eb", type = "button" }) {
  return (
    <button 
      type={type} 
      style={{ 
        backgroundColor: bgColor, 
        color: "white", 
        padding: "8px 16px", 
        border: "none", 
        borderRadius: "4px",
        margin: "4px"
      }}
    >
      {label}
    </button>
  );
}

export default CustomButton;
