import { useEffect } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import "./ProjectModal.css";

function getProjectVisual(project) {
  const text = `${project?.title || ""} ${project?.category || ""}`.toLowerCase();

  if (text.includes("task") || text.includes("kanban")) return "taskflow";
  if (text.includes("automation") || text.includes("agent")) return "automation";
  if (text.includes("consult") || text.includes("ira") || text.includes("real estate")) return "consultancy";
  if (text.includes("game") || text.includes("arcade")) return "game";
  return "default";
}

function ProjectIllustration({ project }) {
  const visual = project.visual || getProjectVisual(project);
  const technologies = project.tech?.slice(0, 3) || [];

  return (
    <aside
      className={`project-modal-visual project-modal-visual--${visual}`}
      aria-label={`Decorative illustration for ${project.title}`}
    >
      <div className="project-visual-topline">
        <span className="project-visual-mark" />
        <span>{project.category || "SELECTED PROJECT"}</span>
        <span className="project-visual-index">01 / 01</span>
      </div>

      {visual === "taskflow" ? (
        <div className="visual-task-board" aria-hidden="true">
          <div className="visual-window-bar"><i /><i /><i /></div>
          <div className="visual-board-heading">TASKFLOW <span>+</span></div>
          <div className="visual-board-columns">
            <div className="visual-board-column">
              <b>TO DO</b><span /><span /><span />
            </div>
            <div className="visual-board-column visual-board-column--active">
              <b>IN PROGRESS</b><span /><span />
            </div>
            <div className="visual-board-column">
              <b>DONE</b><span /><span />
            </div>
          </div>
          <div className="visual-orbit visual-orbit--one" />
          <div className="visual-orbit visual-orbit--two" />
        </div>
      ) : visual === "automation" ? (
        <div className="visual-automation" aria-hidden="true">
          <div className="visual-node visual-node--top">INPUT</div>
          <div className="visual-connector visual-connector--vertical" />
          <div className="visual-node visual-node--main"><span>✳</span> AGENT</div>
          <div className="visual-connector visual-connector--branch" />
          <div className="visual-automation-outputs">
            <div className="visual-node">PROCESS</div>
            <div className="visual-node">OUTPUT</div>
          </div>
          <div className="visual-automation-glow" />
        </div>
      ) : visual === "consultancy" ? (
        <div className="visual-building" aria-hidden="true">
          <div className="visual-building-sun" />
          <div className="visual-building-shape visual-building-shape--back" />
          <div className="visual-building-shape visual-building-shape--front">
            <div className="visual-building-windows"><i /><i /><i /><i /><i /><i /></div>
          </div>
          <div className="visual-building-ground" />
          <span className="visual-building-caption">FORM / FUNCTION</span>
        </div>
      ) : visual === "game" ? (
        <div className="visual-game" aria-hidden="true">
          <div className="visual-game-frame">
            <span className="visual-game-pixel visual-game-pixel--one" />
            <span className="visual-game-pixel visual-game-pixel--two" />
            <span className="visual-game-pixel visual-game-pixel--three" />
            <span className="visual-game-pixel visual-game-pixel--four" />
            <div className="visual-game-crosshair">+</div>
          </div>
          <span className="visual-game-label">PLAY / BUILD / REPEAT</span>
        </div>
      ) : (
        <div className="visual-default" aria-hidden="true">
          <div className="visual-default-ring visual-default-ring--outer" />
          <div className="visual-default-ring visual-default-ring--inner" />
          <div className="visual-default-core"><span>{(project.title || "P").trim().charAt(0).toUpperCase()}</span></div>
          <div className="visual-default-axis visual-default-axis--horizontal" />
          <div className="visual-default-axis visual-default-axis--vertical" />
          <span className="visual-default-caption">DESIGNED TO WORK</span>
        </div>
      )}

      <div className="project-visual-footer">
        <span>BUILT WITH</span>
        <div className="project-visual-tech">
          {technologies.length ? technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          )) : <span>WEB TECHNOLOGY</span>}
        </div>
      </div>
    </aside>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const scrollY = window.scrollY;
    const previousBodyStyles = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
      overflow: document.body.style.overflow,
    };
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.documentElement.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    const modalRoot = document.querySelector(".project-modal-backdrop");
    const context = gsap.context(() => {
      gsap.fromTo(
        ".project-modal-backdrop",
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: "power2.out" }
      );
      gsap.fromTo(
        ".project-modal-panel",
        { opacity: 0, y: 18, scale: 0.985 },
        { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out" }
      );
      gsap.fromTo(
        ".project-modal-visual > *",
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.045, delay: 0.08, ease: "power2.out" }
      );
    }, modalRoot || undefined);

    return () => {
      context.revert();
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = previousHtmlOverflow;
      Object.assign(document.body.style, previousBodyStyles);
      window.scrollTo(0, scrollY);
    };
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div
      className="project-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="project-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <header className="project-modal-header">
          <span className="project-modal-label"><span /> PROJECT / OVERVIEW</span>
          <button
            type="button"
            className="project-modal-close"
            onClick={onClose}
            aria-label="Close project details"
            autoFocus
          >
            <span>
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M5 5L19 19M19 5L5 19"
                  stroke="#b6a0ff"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </header>

        <div className="project-modal-layout">
          <div className="project-modal-content">
            <p className="project-modal-eyebrow">
              <span>SELECTED WORK</span>
              <span className="project-modal-category">{project.category || "PROJECT"}</span>
            </p>

            <h2 id="project-modal-title">{project.title}</h2>

            <div className="project-modal-title-rule" />

            <div className="project-modal-tech" aria-label="Technologies used">
              {project.tech?.map((item) => <span key={item}>{item}</span>)}
            </div>

            <div className="project-modal-section">
              <h3><span>01</span> Overview</h3>
              <p>{project.details || project.description}</p>
            </div>

            {project.features?.length > 0 && (
              <div className="project-modal-section">
                <h3><span>02</span> Key features</h3>
                <ul>
                  {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </div>
            )}

            {project.highlights && (
              <div className="project-modal-section">
                <h3><span>{project.features?.length > 0 ? "03" : "02"}</span> What I worked on</h3>
                <p>{project.highlights}</p>
              </div>
            )}

            {(project.liveUrl || project.githubUrl) && (
              <div className="project-modal-actions">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <span>Live demo</span><span className="project-modal-action-arrow">↗</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-modal-secondary"
                  >
                    <span>GitHub repo</span><span className="project-modal-action-arrow">↗</span>
                  </a>
                )}
              </div>
            )}
          </div>

          <ProjectIllustration project={project} />
        </div>

        <footer className="project-modal-footer">
          <span>PORTFOLIO / SELECTED WORK</span>
          <span>© {new Date().getFullYear()}</span>
        </footer>
      </section>
    </div>,
    document.body
  );
}

export default ProjectModal;
