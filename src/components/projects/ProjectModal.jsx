import React, { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import "./styles/projectModal.css";

const ProjectModal = ({ project, onClose }) => {
    const [closing, setClosing] = useState(false);
    const backdropRef = useRef(null);

    // Close on Escape key
    useEffect(() => {
        const handleKey = (e) => { if (e.key === "Escape") triggerClose(); };
        window.addEventListener("keydown", handleKey);
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", handleKey);
            document.body.style.overflow = "";
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const triggerClose = () => {
        setClosing(true);
        setTimeout(onClose, 320);
    };

    const handleBackdropClick = (e) => {
        if (e.target === backdropRef.current) triggerClose();
    };

    return (
        <div
            ref={backdropRef}
            className={`modal-backdrop ${closing ? "modal-closing" : ""}`}
            onClick={handleBackdropClick}
        >
            <div className={`modal-panel ${closing ? "modal-panel-closing" : ""}`}>
                {/* Preview banner — screenshot if available, else gradient */}
                {project.preview ? (
                    <div className="modal-preview modal-preview-screenshot">
                        <img
                            src={project.preview}
                            alt={`${project.title} preview`}
                            className="modal-screenshot"
                        />
                        <div className="modal-screenshot-overlay" />
                    </div>
                ) : (
                    <div
                        className="modal-preview"
                        style={{ background: project.gradient }}
                    >
                        <div className="modal-preview-pattern" />
                    </div>
                )}

                {/* Close button */}
                <button className="modal-close" onClick={triggerClose}>
                    <FontAwesomeIcon icon={faXmark} />
                </button>

                {/* Content */}
                <div className="modal-content">
                    <h2 className="modal-title">{project.title}</h2>
                    <p className="modal-description">{project.description}</p>

                    {/* Tech tags */}
                    {project.tech && (
                        <div className="modal-tags">
                            {project.tech.map((tag) => (
                                <span key={tag} className="modal-tag">{tag}</span>
                            ))}
                        </div>
                    )}

                    {/* Links */}
                    <div className="modal-links">
                        {project.link && (
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="modal-link modal-link-primary"
                            >
                                <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                                {project.linkText || "Live Demo"}
                            </a>
                        )}
                        {project.sourceCode && (
                            <a
                                href={project.sourceCode}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="modal-link modal-link-secondary"
                            >
                                <FontAwesomeIcon icon={faGithub} />
                                Source Code
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectModal;
