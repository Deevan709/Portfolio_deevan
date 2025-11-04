import "./AboutMe.css";
import { useEffect } from "react";
import { FaReact, FaAngular, FaJs, FaHtml5, FaCss3Alt } from "react-icons/fa";

function AboutMe() {
  useEffect(() => {
    // Ensure the page scrolls to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <section className="projects-hero">
        <div className="projects-hero-inner">
          <h1 className="projects-title">About Me</h1>
          <p className="projects-subtitle">
            Get to know more about my background, interests, and what drives me
            as a developer.
          </p>
        </div>
      </section>
      <div className="about-me-container">
        <div className="about-me-content">
          <div className="about-me-main">
            <div className="about-me-text">
              <h2 className="about-me-heading">Who I Am</h2>
              <p className="about-me-description">
                I'm a passionate Front-End Developer with expertise in React.js
                and Angular, dedicated to creating engaging and responsive web
                experiences. I thrive on turning complex problems into simple,
                beautiful, and intuitive solutions.
              </p>
              <p className="about-me-description">
                With a strong foundation in computer science and hands-on
                experience in software development, I'm constantly learning and
                adapting to new technologies to stay at the forefront of web
                development.
              </p>
            </div>
          </div>

          <div className="about-me-tech-stack">
            <h3 className="about-me-tech-title">Tech Stack</h3>
            <div className="about-me-tech-logos">
              <div className="about-tech-logo" title="React">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.794 1.662-3.18 3.95-3.956 5.896-.766 1.936-1.22 3.63-1.22 4.886 0 .493.136.924.406 1.265.27.342.636.52 1.05.52.49 0 1.02-.127 1.567-.405a39.74 39.74 0 0 1 1.794-.978c.728-.45 1.515-.9 2.338-1.315.84-.42 1.707-.788 2.58-1.086.884-.297 1.75-.478 2.57-.478.49 0 .924.127 1.265.406.342.27.52.636.52 1.05 0 .493-.178 1.02-.493 1.567a39.74 39.74 0 0 1-1.02 1.794c-.45.728-.9 1.515-1.315 2.338-.42.84-.788 1.707-1.086 2.58-.297.884-.478 1.75-.478 2.57 0 .49.127.924.406 1.265.27.342.636.52 1.05.52.493 0 1.02-.178 1.567-.493a39.74 39.74 0 0 1 1.794-1.02c.728-.45 1.515-.9 2.338-1.315.84-.42 1.707-.788 2.58-1.086.884-.297 1.75-.478 2.57-.478.49 0 .924.127 1.265.406.342.27.52.636.52 1.05 0 .493-.178 1.02-.493 1.567a39.74 39.74 0 0 1-1.02 1.794c-.45.728-.9 1.515-1.315 2.338-.42.84-.788 1.707-1.086 2.58-.297.884-.478 1.75-.478 2.57 0 1.346.96 3.107 2.622 4.888 1.662 1.794 3.95 3.18 5.896 3.956 1.936.766 3.63 1.22 4.886 1.22.493 0 .924-.136 1.265-.406.342-.27.52-.636.52-1.05 0-.49-.127-1.02-.405-1.567a39.74 39.74 0 0 1-.978-1.794c-.45-.728-.9-1.515-1.315-2.338-.42-.84-.788-1.707-1.086-2.58-.297-.884-.478-1.75-.478-2.57 0-.49.127-.924.406-1.265.27-.342.636-.52 1.05-.52.493 0 1.02.178 1.567.493a39.74 39.74 0 0 1 1.794 1.02c.728.45 1.515.9 2.338 1.315.84.42 1.707.788 2.58 1.086.884.297 1.75.478 2.57.478.49 0 .924-.127 1.265-.406.342-.27.52-.636.52-1.05 0-.493-.178-1.02-.493-1.567a39.74 39.74 0 0 1-1.02-1.794c-.45-.728-.9-1.515-1.315-2.338-.42-.84-.788-1.707-1.086-2.58-.297-.884-.478-1.75-.478-2.57 0-1.346-.96-3.107-2.622-4.888-1.662-1.794-3.95-3.18-5.896-3.956-1.936-.766-3.63-1.22-4.886-1.22z" />
                </svg>
                <span>React</span>
              </div>
              <div className="about-tech-logo" title="Angular">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9.93 12.645h4.134L11.996 7.5zM11.996.5L1.5 4.5l1.896 14.625L11.996 23.5l8.6-4.375L22.5 4.5zm5.264 17.785h-2.029l-1.008-2.785H9.764l-.993 2.785H6.742L11.996 5.5zm-5.1-5.5l1.936-5.4 1.936 5.4z" />
                </svg>
                <span>Angular</span>
              </div>
              <div className="about-tech-logo" title="JavaScript">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,3H21V21H3V3M7.73,18.04C8.13,18.89 8.92,19.59 10.27,19.59C11.77,19.59 12.8,18.79 12.8,17.04V11.26H11.1V17C11.1,17.86 10.75,18.26 10.2,18.26C9.62,18.26 9.38,17.6 9.11,17.14L7.73,18.04M13.71,17.86C14.21,18.84 15.22,19.59 16.8,19.59C18.4,19.59 19.6,18.76 19.6,17.23C19.6,15.82 18.79,15.19 17.35,14.57L16.93,14.39C16.2,14.08 15.89,13.87 15.89,13.37C15.89,12.96 16.2,12.64 16.7,12.64C17.18,12.64 17.5,12.85 17.79,13.37L19.1,12.5C18.55,11.54 17.77,11.17 16.8,11.17C15.3,11.17 14.18,12.13 14.18,13.4C14.18,14.78 15.1,15.43 16.4,15.95L16.82,16.13C17.6,16.47 17.9,16.68 17.9,17.19C17.9,17.72 17.5,18.09 16.8,18.09C15.9,18.09 15.25,17.5 14.9,16.88L13.71,17.86Z" />
                </svg>
                <span>JavaScript</span>
              </div>
              <div className="about-tech-logo" title="HTML5">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 17.56l4.07-1.13.55-6.1H9.38l.24-2.66h7.08l.19-2.08H6.5l.66 7.4h7.84l-.24 2.66h-2.5l-.24-2.66H8.85l-.24-2.66h7.08l-.19 2.08H6.5l-.66 7.4h7.84l-.24 2.66h-2.5zM3.07 3.5h17.86l-1.65 18.5L11.93 23.5 4.72 22l-1.65-18.5z" />
                </svg>
                <span>HTML5</span>
              </div>
              <div className="about-tech-logo" title="CSS3">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M5.5 3l-.5 4.5h12l-.5 4.5h-12l-.5 4.5h12l-1 9-7 2.5-7-2.5 1-9h12l.5-4.5h-12z" />
                </svg>
                <span>CSS3</span>
              </div>
            </div>
          </div>
          <div className="about-me-sections">
            <div className="about-me-card">
              <div className="about-me-card-icon">💡</div>
              <h3 className="about-me-card-title">What I Do</h3>
              <p className="about-me-card-description">
                I specialize in building modern, responsive web applications
                using React.js and Angular. I focus on creating seamless user
                experiences with clean code and intuitive interfaces.
              </p>
            </div>

            <div className="about-me-card">
              <div className="about-me-card-icon">🎯</div>
              <h3 className="about-me-card-title">My Passion</h3>
              <p className="about-me-card-description">
                I'm passionate about web development, UI/UX design, and creating
                solutions that make a difference. I enjoy solving challenging
                problems and bringing creative ideas to life through code.
              </p>
            </div>

            <div className="about-me-card">
              <div className="about-me-card-icon">🚀</div>
              <h3 className="about-me-card-title">My Goals</h3>
              <p className="about-me-card-description">
                I'm always looking to expand my skill set and take on new
                challenges. My goal is to contribute to innovative projects and
                grow as a developer while making a positive impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AboutMe;