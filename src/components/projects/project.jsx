import React from "react";
import "./styles/project.css";

const Project = ({ title, description, gradient, preview, tech, onClick }) => {
    return (
        <div className="project" onClick={onClick} role="button" tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && onClick()}>

            {/* Preview: screenshot if available, else gradient */}
            {preview ? (
                <div className="project-preview project-preview-screenshot">
                    <img src={preview} alt={`${title} preview`} className="project-screenshot" />
                    <div className="project-screenshot-overlay" />
                </div>
            ) : (
                <div className="project-preview" style={{ background: gradient || "linear-gradient(135deg, #111122, #1a1a3e)" }}>
                    <div className="project-preview-pattern" />
                </div>
            )}

            <div className="project-container">
                <div className="project-title">{title}</div>
                <div className="project-description">{description}</div>

                {tech && (
                    <div className="project-tech-row">
                        {tech.slice(0, 3).map((t) => (
                            <span key={t} className="project-tech-tag">{t}</span>
                        ))}
                        {tech.length > 3 && (
                            <span className="project-tech-more">+{tech.length - 3}</span>
                        )}
                    </div>
                )}

                <div className="project-cta">
                    Click to explore <span className="project-cta-arrow">↗</span>
                </div>
            </div>
        </div>
    );
};

export default Project;
