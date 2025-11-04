import { useState } from "react";
import DynamicCard from "../DynamicCard";
import "./Projects.css";
import kudzuMoney from "../Kudzu_Money.png";
import smiOne from "../smiOne.png";
import studentImage from "../SFCMS.png";
import resumeParser from "../Resume_Parser.png";
import figmaImage from "../Figma_project.png";

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const projects = [
    {
      id: 1,
      image: kudzuMoney,
      title: "Kudzu Money",
      description: "A professional portfolio to represent my technical career and showcase projects. Built with a focus on a clean, responsive UI, and an engaging user experience.",
      tags: ["React", "Tailwind Css", "Figma", "Mobile Responsiveness"],
      category: "Web Development",
    },
    {
      id: 2,
      image: smiOne,
      title: "smiONE",
      description: "Various UI/UX designs including mobile interfaces for Apple devices, focusing on clean layouts.",
      tags: ["Angular", "UI/UX Design", "Responsive Design"],
      category: "Full Stack Development",
    },
    {
      id: 3,
      image: studentImage,
      title: "Student Friendly College Management Systems",
      description: "Various UI/UX designs including mobile interfaces for Apple devices, focusing on clean layouts.",
      tags: ["Html", "Css", "JavaScript"],
      category: "Web Development",
    },
    {
      id: 4,
      image: resumeParser,
      title: "Resume Parser Using NLP",
      description: "Various UI/UX designs including mobile interfaces for Apple devices, focusing on clean layouts.",
      tags: ["NLP", "Python", "Artificial Intelligence", "UI Design"],
      category: "Full Stack Development",
    },
    {
      id: 5,
      image: figmaImage,
      title: "UI/UX Designs (Figma)",
      description: "Various UI/UX designs including mobile interfaces for Apple device, focusing on clean layouts.",
      tags: ["Figma", "UI/UX Design", "Mobile Design"],
      category: "Figma",
    },
  ];

  const filters = ["All", "Web Development", "Full Stack Development", "Figma"];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <>
      <div className="projects-title-wrapper">
        <h1 className="projects-title">Projects</h1>
      </div>
      <div className="projects-container">
        {/* Filter Navigation */}
        <div className="projects-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={`filter-button ${activeFilter === filter ? "active" : ""}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-section">
          {filteredProjects.map((project) => (
            <DynamicCard
              key={project.id}
              image={project.image}
              title={project.title}
              description={project.description}
              tags={project.tags}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default Projects;
