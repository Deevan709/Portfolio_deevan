import React from "react";
import "./SideBar.css";
import { FaTimes, FaLinkedin, FaInstagram, FaEnvelope } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const SideBar = ({ isOpen, onClose }) => {
  const navigate = useNavigate(false);
  const handleHomeClick = () => {
    navigate("/home");
  };

  const handleProjectsClick = () => {
    navigate("/projects-sidebar");
    if (onClose) onClose();
  };

  const handleAboutMeClick = () => {
    navigate("/about");
  };

  const handleEducationClick = () => {
    navigate("/education");
  };

  const handleExperienceClick = () => {
    navigate("/experience");
  };

  const handleContactMeClick = () => {
    navigate("/contact");
    if (onClose) onClose();
  };

  return (
    <div className={`right-sidebar ${isOpen ? "open" : ""}`}>
      <div className="sidebar-header">
        <h2 className="brand">Deevan</h2>
      </div>
      {/* Close Icon */}
      <button className="close-btn" onClick={onClose}>
        <FaTimes />
      </button>

      <nav className="sidebar-menu">
        <ul>
          <li className="menu-item" onClick={handleHomeClick}>
            <span>Home</span>
          </li>
          <div className="border-bottom"></div>
          <li className="menu-item" onClick={handleProjectsClick}>
            <span>Projects</span>
          </li>
          <div className="border-bottom"></div>
          <li className="menu-item" onClick={handleEducationClick}>
            <span>Education</span>
          </li>
          <div className="border-bottom"></div>
          <li className="menu-item" onClick={handleExperienceClick}>
            <span className="experience-text">Experience</span>
          </li>
          <div className="border-bottom"></div>
          <li className="menu-item" onClick={handleAboutMeClick}>
            <span>About Me</span>
          </li>
          <div className="border-bottom"></div>
        </ul>
      </nav>
      <div className="sidebar-footer">
        <button className="contact-button" onClick={handleContactMeClick}>Contact Me</button>
        <div className="social-row">
          <a
            className="social"
            href="http://linkedin.com/in/garugu-deevan-kumar-507a56338"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a
            className="social"
            href="https://www.instagram.com/_d_e_e_v_a_n_63_?igsh=MTlpeGRkeDV6cW9kOA=="
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
          <a
            className="social"
            href="mailto:deevangarugu6@gmail.com"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
