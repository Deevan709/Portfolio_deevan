import { useEffect, useState } from "react";
import "./App.css";
import "aos/dist/aos.css";
import AOS from "aos";
import Header from "./Header/Header";
import HeroContent from "./HeroContent/HeroContent";
import RobotModel from "./RobotModel/RobotModel";
import Footer from "./Footer/Footer";
import Projects from "./Projects/Projects";
import SkillsSection from "./SkillsSection/SkillsSection";
import Carousels from "./Carousels/Carousels";
import Loader from "./Loader/Loader";

function App() {
  const [isCarouselOpen, setIsCarouselOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      mirror: false,
    });
    const minDelay = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(minDelay);
  }, []);

  const handleOpenCarousel = () => {
    setIsCarouselOpen(true);
  };

  const handleCloseCarousel = () => {
    setIsCarouselOpen(false);
  };

  return (
    <>
      {isLoading && <Loader text="Loading portfolio" />}
      <div className="container" id="home">
        <Header />
        <HeroContent />
        <RobotModel />
      </div>
      <div id="education">
        <SkillsSection />
      </div>
      <div className="project-content" id="projects">
        <Projects />
      </div>
      <div id="contact">
        <Footer onGetQuoteClick={handleOpenCarousel} />
      </div>
      <Carousels isOpen={isCarouselOpen} onClose={handleCloseCarousel} />
    </>
  );
}

export default App;
