import React from "react";
import "./ExperienceCard.css";

function ExperienceCard({ position, company, year, description, location, type, logo, image }) {
    return (
        <div className="exp-card">
            <div className="exp-card-overlay"></div>
            <div className="exp-card-wrapper">
                {logo && (
                    <div className="exp-logo-container">
                        <img src={logo} alt={`${company} logo`} className="exp-logo" />
                    </div>
                )}
                <div className="exp-card-content">
                    <div className="exp-header">
                        <h3>{position}</h3>
                        <span className="exp-year">{year}</span>
                    </div>
                    <div className="exp-info-row">
                        <h4 className="exp-company">{company}</h4>
                        {type && <span className="exp-type">{type}</span>}
                    </div>
                    {location && (
                        <div className="exp-location">
                            <span className="exp-location-icon">📍</span>
                            <span>{location}</span>
                        </div>
                    )}
                    <p className="exp-description">{description}</p>
                </div>
            </div>
        </div>
    );
}

export default ExperienceCard;

