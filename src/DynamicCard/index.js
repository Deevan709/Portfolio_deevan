import React from "react";
import "./DynamicCard.css";

const DynamicCard = ({
  image,
  title = "Card Title",
  description = "Card description text goes here",
  tags = [],
}) => {
  return (
    <div className="dynamic-card">
      {/* Image at top */}
      {image && (
        <div className="card-image-container">
          <img src={image} alt={title} className="card-image" />
        </div>
      )}

      {/* Content Section */}
      <div className="card-content">
        {/* Title - Centered */}
        <h2 className="card-title">{title}</h2>

        {/* Description - Left aligned */}
        <p className="card-description">{description}</p>

        {/* Tags - Bottom */}
        {tags && tags.length > 0 && (
          <div className="card-tags">
            {tags.map((tag, index) => (
              <span key={index} className="card-tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DynamicCard;