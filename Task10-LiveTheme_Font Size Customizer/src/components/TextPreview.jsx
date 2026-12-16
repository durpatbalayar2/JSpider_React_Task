import React, { useState } from "react";

function TextPreview() {
  const [isDark, setIsDark] = useState(false);
  const [fontSize, setFontSize] = useState(16);

  return (
    <div className="container mt-3">
      <p
        style={{
          width: "300px",
          height: "300px",
          border: "1px solid black",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "16px",
          textAlign: "center",
          backgroundColor: isDark ? "black" : "white",
          color: isDark ? "white" : "black",
          fontSize: `${fontSize}px`,
        }}
      >
        Hello, I am a sample paragraph!
      </p>

      <div className="d-flex align-items-center gap-2 mt-3">
        <button
          className="btn btn-sm btn-secondary"
          onClick={() => setIsDark((prev) => !prev)}
        >
          {isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        </button>

        <button
          className="btn btn-sm btn-primary"
          onClick={() => setFontSize((prev) => prev + 2)}
        >
          Increase Font (+)
        </button>

        <button
          className="btn btn-sm btn-danger"
          onClick={() => setFontSize((prev) => (prev > 8 ? prev - 2 : prev))}
        >
          Decrease Font (-)
        </button>

        <span className="ms-2 fw-bold">Current Size: {fontSize}px</span>
      </div>
    </div>
  );
}

export default TextPreview;
