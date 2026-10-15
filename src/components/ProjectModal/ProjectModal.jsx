
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import "./ProjectModal.css";

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    // Save the page's current scroll position and styles.
    const scrollY = window.scrollY;

    const previousBodyStyles = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
      overflow: document.body.style.overflow,
    };

    const previousHtmlOverflow =
      document.documentElement.style.overflow;

    // Freeze the background page.
    document.documentElement.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";

    // Close the modal with Escape.
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    // Animate the modal entrance.
    const context = gsap.context(() => {
      gsap.fromTo(
        ".project-modal-backdrop",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.25,
          ease: "power2.out",
        }
      );

      gsap.fromTo(
        ".project-modal-panel",
        { opacity: 0, y: 18, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.35,
          ease: "power3.out",
        }
      );
    });

    // Restore everything when the modal closes.
    return () => {
      context.revert();

      window.removeEventListener("keydown", handleKeyDown);

      document.documentElement.style.overflow =
        previousHtmlOverflow;

      Object.assign(document.body.style, previousBodyStyles);

      window.scrollTo(0, scrollY);
    };
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div
      className="project-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className="project-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <header className="project-modal-header">
          <span className="project-modal-label">
            PROJECT DETAILS
          </span>

          <button
            type="button"
            className="project-modal-close"
            onClick={onClose}
            aria-label="Close project details"
            autoFocus
          >
            ×
          </button>
        </header>

        <div className="project-modal-content">
          <p className="project-modal-category">
            {project.category}
          </p>

          <h2 id="project-modal-title">
            {project.title}
          </h2>

          <div className="project-modal-tech">
            {project.tech?.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <div className="project-modal-section">
            <h3>Overview</h3>
            <p>
              {project.details || project.description}
            </p>
          </div>

          {project.features?.length > 0 && (
            <div className="project-modal-section">
              <h3>Key features</h3>

              <ul>
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          {project.highlights && (
            <div className="project-modal-section">
              <h3>What I worked on</h3>
              <p>{project.highlights}</p>
            </div>
          )}

          {(project.liveUrl || project.githubUrl) && (
            <div className="project-modal-actions">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live <span>↗</span>
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-modal-secondary"
                >
                  Github Repo <span>↗</span>
                </a>
              )}
            </div>
          )}
        </div>
      </section>
    </div>,
    document.body
  );
}

export default ProjectModal;
