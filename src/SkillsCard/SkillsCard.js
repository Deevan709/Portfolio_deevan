import React from "react";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";
import "./SkillsCard.css";

const SkillsCard = ({ image, title, description, isExpanded, onClick }) => {
    // Convert single image to react-image-gallery format
    const galleryImages = [
        {
            original: image,
            thumbnail: image,
        },
    ];

    return (
        <div className={`skills-card ${isExpanded ? "expanded" : ""}`} onClick={onClick}>
            <div className="skills-image-container">
                <ImageGallery
                    items={galleryImages}
                    showBullets={false}
                    showFullscreenButton={false}
                    showPlayButton={false}
                    showThumbnails={false}
                    showNav={false}
                    autoPlay={false}
                    slideInterval={0}
                    useBrowserFullscreen={false}
                />
            </div>
            <h3 className="skills-title">{title}</h3>

            {isExpanded && (
                <p className="skills-description">{description}</p>
            )}
        </div>
    );
};

export default SkillsCard;
