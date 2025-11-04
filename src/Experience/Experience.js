import './Experience.css';
import ExperienceCard from '../ExperienceCard/ExperienceCard';
import { useEffect } from 'react';
import CoPrime from '../sri_sivani.png';

function Experience() {
    useEffect(() => {
        // Ensure the page scrolls to top when component mounts
        window.scrollTo(0, 0);
    }, []);

    const experienceData = [
        {
            position: "Software Engineer",
            company: "RMSI",
            year: "Sep 2024 - Feb 2025",
            description: "Working as a Software Engineer at RMSI, contributing to software development projects and delivering high-quality solutions.",
            location: "Hyderabad",
            type: "Full-time"
        },
        {
            position: "Front End Developer",
            company: "CoPrime analytics pvt., Ltd",
            year: "Mar 2025 - Present",
            description: "Working as a Front End Developer at CoPrime analytics pvt., Ltd, contributing to software development projects and delivering high-quality solutions.",
            location: "Hyderabad",
            type: "Full-time",
            image: CoPrime
        }
    ];

    return (
        <>
            <section className="projects-hero">
                <div className="projects-hero-inner">
                    <h1 className="projects-title">Experience</h1>
                    <p className="projects-subtitle">
                        My professional journey and work experience in software development and technology.
                    </p>
                </div>
            </section>
            <div className="experience-container">
                <div className="experience-grid">
                    {experienceData.length > 0 ? (
                        experienceData.map((exp, index) => (
                            <ExperienceCard
                                key={index}
                                position={exp.position}
                                company={exp.company}
                                year={exp.year}
                                description={exp.description}
                                image={exp.image}
                                location={exp.location}
                                type={exp.type}
                            />
                        ))
                    ) : (
                        <div className="experience-empty">
                            <p className="experience-empty-text">Experience data will be displayed here</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

export default Experience;
