
import "./ProjectCard.css";

function ProjectCard({ title, category, description, tech, onClick }) {
  return (
    <article
      className="project-card"
      data-cursor="hover"
      role="button"
      tabIndex={0}
      aria-label={`View details for ${title}`}
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick();
        }
      }}
    >
      <div className="project-card-top">
        <span className="project-card-label">PROJECT</span>
        <span className="project-card-arrow" aria-hidden="true">
          ↗
        </span>
      </div>

      <h3>{title}</h3>
      <p className="project-category">{category}</p>
      <p>{description}</p>

      <div className="project-tech">
        {tech.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </article>
  );
}

export default ProjectCard;
