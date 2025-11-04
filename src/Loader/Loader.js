import React from "react";
import "./Loader.css";

function Loader({ text = "Loading" }) {
  return (
    <div className="loader-overlay" role="status" aria-live="polite">
      {/* Animated background particles */}
      <div className="loader-particles">
        <span className="particle particle-1"></span>
        <span className="particle particle-2"></span>
        <span className="particle particle-3"></span>
        <span className="particle particle-4"></span>
        <span className="particle particle-5"></span>
        <span className="particle particle-6"></span>
      </div>

      {/* Main loader content */}
      <div className="loader-content">
        {/* Rotating ring spinner */}
        <div className="loader-ring-container">
          <div className="loader-ring ring-1"></div>
          <div className="loader-ring ring-2"></div>
          <div className="loader-ring ring-3"></div>
          <div className="loader-center-glow"></div>
        </div>

        {/* Bouncing dots */}
        <div className="loader-spinner">
          <span className="dot dot-1"></span>
          <span className="dot dot-2"></span>
          <span className="dot dot-3"></span>
        </div>

        {/* Animated text */}
        <div className="loader-text-wrapper">
          <span className="loader-text">{text}</span>
          <span className="loader-dots">
            <span className="loader-dot">.</span>
            <span className="loader-dot">.</span>
            <span className="loader-dot">.</span>
          </span>
        </div>

        {/* Progress bar */}
        <div className="loader-progress-container">
          <div className="loader-progress-bar"></div>
        </div>
      </div>
    </div>
  );
}

export default Loader;


