import React, { useState } from "react";
import Project from "./project";
import ProjectModal from "./ProjectModal";
import INFO from "../../data/user";
import "./styles/allProjects.css";

const AllProjects = () => {
    const [activeProject, setActiveProject] = useState(null);

    return (
        <>
            <div className="all-projects-container">
                {INFO.projects.map((project, index) => (
                    <div className="all-projects-project" key={index}>
                        <Project
                            title={project.title}
                            description={project.description}
                            gradient={project.gradient}
                            preview={project.preview}
                            tech={project.tech}
                            onClick={() => setActiveProject(project)}
                        />
                    </div>
                ))}
            </div>

            {activeProject && (
                <ProjectModal
                    project={activeProject}
                    onClose={() => setActiveProject(null)}
                />
            )}
        </>
    );
};

export default AllProjects;
