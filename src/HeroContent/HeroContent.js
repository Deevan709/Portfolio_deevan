import "./HeroContent.css";
import TagBox from "../TagBox/TagBox";
import ActionButtons from "../ActionButtons/ActionButtons";

function HeroContent() {
  return (
    <main>
      <div className="content">
        <TagBox />
        <h1
          data-aos="fade-zoom-in"
          data-aos-easing="ease-in-back"
          data-aos-delay="300"
          data-aos-offset="0"
        >
          FRONTEND
          <br />
          DEVELOPER
        </h1>
        <p
          data-aos="fade-zoom-in"
          data-aos-easing="ease-in-back"
          data-aos-delay="300"
          data-aos-offset="0"
          className="description"
        >
          Hi, I'm Deevan Garugu — a Front-End Developer skilled in React.js and
          Angular, passionate about building responsive web applications.
        </p>
        <ActionButtons />
      </div>
    </main>
  );
}

export default HeroContent;
