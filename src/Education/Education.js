import './Education.css'
import EducationCard from '../EducationCard/EducationCard';
import SriSivani from '../sri_sivani.png';
import SriChaitanya from '../sri_chaitanya.png';
import RavindraBharathi from '../ravindra_bharathi.png';
import { useEffect } from 'react';

function Education() {
    useEffect(() => {
        // Ensure the page scrolls to top when component mounts
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <section className="projects-hero">
                <div className="projects-hero-inner">
                    <h1 className="projects-title">Education</h1>
                    <p className="projects-subtitle">
                        My educational journey and academic achievements in computer science and technology.
                    </p>
                </div>
            </section>
            <div className="education-container">
                <div className="education-grid">
                    <EducationCard
                        degree="Bachelor of Technology in CSE"
                        university="Jawharlal Nehru Technological University"
                        year="2020 - 2024"
                        description="I completed my B.Tech in Computer Science and Engineering from Sri Sivani College, with a focus on Web Development."
                        // image={SriSivani}
                        grade="7.2"
                    />
                    <EducationCard
                        degree="Intermediate"
                        university="Sri Chaitanya Junior College"
                        year="2018 - 2020"
                        description="I completed my Higher Secondary Certificate in the Sri Chaitanya Junior College. I studied Mathematics, Physics, and Chemistry."
                        //image={SriChaitanya}
                        grade="8.3"
                    />
                    <EducationCard
                        degree="SSC"
                        university="Ravindra Bharathi School"
                        year="2017 - 2018"
                        description="I completed my schooling in the Ravindra Bharathi School with a focus on Science and Mathematics."
                        //image={RavindraBharathi}
                        grade="9.5"
                    />
                </div>
            </div>
        </>
    )
}

export default Education;