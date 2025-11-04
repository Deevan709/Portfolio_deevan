import './ProjectsSide.css';
import DynamicCard from '../DynamicCard';
import { useState } from 'react';
import kudzuMoney from "../Kudzu_Money.png";
import smiOne from "../smiOne.png";
import studentImage from "../SFCMS.png";
import resumeParser from "../Resume_Parser.png";
import figmaImage from "../Figma_project.png";

const filters = ["All", "Web Development", "Full Stack Development", "Figma"];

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

function ProjectSideBar() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = projects.filter((project) => {
    // Filter by category
    const matchesFilter = activeFilter === "All" || project.category === activeFilter;

    // Filter by search query (title, description, tags)
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch =
      searchQuery === "" ||
      project.title.toLowerCase().includes(searchLower) ||
      project.description.toLowerCase().includes(searchLower) ||
      project.tags.some(tag => tag.toLowerCase().includes(searchLower)) ||
      project.category.toLowerCase().includes(searchLower);

    return matchesFilter && matchesSearch;
  });

  return (
    <>
      <section className="projects-hero">
        <div className="projects-hero-inner">
          <h1 className="projects-title">Projects</h1>
          <p className="projects-subtitle">
            A showcase of my recent work and creative projects across web development and Full Stack.
          </p>
        </div>
      </section>
      <div className="projects-container">
        {/* Search Bar */}
        <div className="projects-search-container">
          <div className="projects-search-wrapper">
            <span className="projects-search-icon">🔍</span>
            <input
              type="text"
              className="projects-search-input"
              placeholder="Search projects by title, description, tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                className="projects-search-clear"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </div>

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
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <DynamicCard
                key={project.id}
                image={project.image}
                title={project.title}
                description={project.description}
                tags={project.tags}
              />
            ))
          ) : (
            <div className="projects-no-results">
              <p className="projects-no-results-text">
                No projects found matching your search criteria.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default ProjectSideBar;