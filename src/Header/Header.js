import "./Header.css";
import personaelImage from "../MyImage.jpg";
import { useState } from "react";
import SideBar from "../SideBar/SideBar";
import { useNavigate } from "react-router-dom";

function Header() {
  const [isSideBarOpen, setIsSideBarOpen] = useState(false);
  const navigate = useNavigate(false)
  const handleSideBarOpen = () => {
    setIsSideBarOpen((prev) => !prev);
  };

  const handleSidebarClose = () => {
    setIsSideBarOpen(false);
  };

  const handleHomeClick = () => {
    navigate('/home')
  }

  return (
    <header>
      <h1  className="logo" onClick={handleHomeClick}>
        Deevan
      </h1>
      <button className="introducing-button" onClick={handleSideBarOpen}>
        <img
          src={personaelImage}
          alt="Profile"
        />
      </button>
      <SideBar isOpen={isSideBarOpen} onClose={handleSidebarClose} />
    </header>
  );
}

export default Header;
