import React, { useState, useRef } from "react";
import projects from "../../assets/projects.json";
import Section from "../Section";

const Projects = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 4;
  const [isExpanded, setIsExpanded] = useState({});
  const projectsRef = useRef(null);

  // Calculate total pages
  const totalPages = Math.ceil(projects.length / projectsPerPage);

  // Slice the projects array based on current page
  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = projects.slice(
    indexOfFirstProject,
    indexOfLastProject,
  );

  const paragrapStyle = {
    WebkitLineClamp: 3,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    display: "-webkit-box",
  };

  // Toggle expanded state
  const toggleExpanded = (projectId) => {
    setIsExpanded((prevStates) => ({
      ...prevStates,
      [projectId]: !prevStates[projectId],
    }));
  };

  // helper for pagination + scroll
  const goToPage = (page) => {
    setCurrentPage(page);
    projectsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const linkCls =
    "text-sm text-ink underline underline-offset-4 decoration-line hover:decoration-accent hover:text-accent transition-colors";

  return (
    <Section id="projects" number="05" title="Projects">
      <div ref={projectsRef} className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
        {currentProjects.map((project) => (
          <article key={project.id} className="flex flex-col group">
            <div className="h-52 overflow-hidden rounded-xl border border-line bg-card">
              <img
                src={project.src}
                alt={project.name}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <h3 className="font-display text-xl mt-5 leading-snug">
              {project.name}
            </h3>
            <div className="flex gap-4 mt-2">
              {project.live && (
                <a
                  href={project.live}
                  className={linkCls}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live site ↗
                </a>
              )}
              <a
                href={project.repo}
                className={linkCls}
                target="_blank"
                rel="noopener noreferrer"
              >
                Source ↗
              </a>
            </div>
            <p
              style={isExpanded[project.id] ? null : paragrapStyle}
              className="text-sm text-muted leading-relaxed mt-3"
            >
              {project.description}
            </p>
            <button
              onClick={() => toggleExpanded(project.id)}
              className="cursor-pointer text-left text-xs text-accent hover:underline w-fit mt-1"
            >
              {isExpanded[project.id] ? "Show less" : "Read more"}
            </button>
            <div className="flex gap-1.5 flex-wrap mt-4">
              {project.tech.map((t, i) => (
                <span className="tag" key={t + i}>
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="flex items-center gap-2 mt-14 text-sm">
        <button
          onClick={() => goToPage(Math.max(currentPage - 1, 1))}
          disabled={currentPage === 1}
          className="px-3 py-1.5 text-muted hover:text-ink disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
        >
          ← Prev
        </button>
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            onClick={() => goToPage(index + 1)}
            className={`w-8 h-8 rounded-full cursor-pointer transition-colors ${
              currentPage === index + 1
                ? "bg-ink text-paper"
                : "text-muted hover:bg-tag"
            }`}
          >
            {index + 1}
          </button>
        ))}
        <button
          onClick={() => goToPage(Math.min(currentPage + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="px-3 py-1.5 text-muted hover:text-ink disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
        >
          Next →
        </button>
      </div>
    </Section>
  );
};

export default Projects;
