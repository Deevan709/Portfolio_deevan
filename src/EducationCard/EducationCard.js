import React from "react";
import "./EducationCard.css";

function EducationCard({ degree, university, year, description, image, grade }) {
    const cardStyle = image
        ? { backgroundImage: `url(${image})` }
        : {};

    return (
        <div className="edu-card" style={cardStyle}>
            <div className="edu-card-overlay"></div>
            <div className="edu-card-content">
                <div className="edu-header">
                    <h3>{degree}</h3>
                    <span className="edu-year">{year}</span>
                </div>
                <div className="edu-info-row">
                    <h4 className="edu-university">{university}</h4>
                    {grade && <span className="edu-grade">{grade}</span>}
                </div>
                <p className="edu-description">{description}</p>
            </div>
        </div>
    );
}

export default EducationCard;