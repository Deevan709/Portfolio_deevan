import React, { useState } from "react";
import "./SkillsSection.css";
import SkillsCard from "../SkillsCard/SkillsCard";

const SkillsSection = () => {
  const [expandedCardIndex, setExpandedCardIndex] = useState(null);

  const skillsData = [
    {
      image: "https://cdn-icons-png.flaticon.com/512/732/732212.png",
      title: "HTML",
      description: "Markup language for creating structured web pages.",
    },
    {
      image: "https://cdn-icons-png.flaticon.com/512/732/732190.png",
      title: "CSS",
      description: "Stylesheet language for designing beautiful web pages.",
    },
    {
      image: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png",
      title: "JavaScript",
      description: "Dynamic programming language for web interactivity.",
    },
    {
      image: "https://cdn-icons-png.flaticon.com/512/1126/1126012.png",
      title: "React",
      description: "JavaScript library for building dynamic user interfaces.",
    },
    {
      image: "https://cdn-icons-png.flaticon.com/512/919/919851.png",
      title: "Angular",
      description: "Frontend framework maintained by Google for scalable apps.",
    },
    {
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      title: "Tailwind CSS",
      description: "Utility-first CSS framework for fast UI development.",
    },
    {
      image: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png",
      title: "Figma",
      description: "Collaborative design tool for creating beautiful UI/UX mockups.",
    },
    {
      image: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      title: "Git",
      description: "Version control system for managing and collaborating on code.",
    },
  ];

  const handleCardClick = (index) => {
    setExpandedCardIndex(expandedCardIndex === index ? null : index);
  };

  return (
    <>
      <div className="skills-container">
        <h1 className="skills-title">My Skills</h1>
        <div className="skills-grid">
          {skillsData.map((skill, index) => (
            <SkillsCard
              key={index}
              image={skill.image}
              title={skill.title}
              description={skill.description}
              isExpanded={expandedCardIndex === index}
              onClick={() => handleCardClick(index)}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default SkillsSection;