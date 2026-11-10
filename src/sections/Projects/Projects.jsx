
import { useCallback, useState } from "react";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import ProjectCard from "../../components/ProjectCard/ProjectCard";
import ProjectModal from "../../components/ProjectModal/ProjectModal";
import "./Projects.css";

const projects = [
  {
    title: "IRA Consultancy",
    category: "Freelance Project",
    description:
      "Designed and developed a website for a real estate and insurance firm. Developed with React JS and Tailwind CSS.",
    details:
      "A consultancy website for a firm offering real estate and insurance services. The project focuses on presenting the business and its services through a consistent, accessible web interface.",
    highlights:
      "Website development, interface styling, and visual design using React and Tailwind CSS.",
    tech: ["React JS", "Tailwind CSS", "JavaScript", "Lovable AI", "Figma"],
    features: [
      "Business and service presentation",
      "Responsive website layout",
      "Consistent visual branding",
    ],
    liveUrl: "https://iraconsultancy.lovable.app/",
  },
  {
    title: "TaskFlow",
    category: "Personal Project",
    description:
      "A basic Kanban-style task management application. A fancier to-do list app, one might say.",
    details:
      "A responsive project management application designed to organize tasks, track progress, and manage projects through a Kanban-style interface.",
    highlights:
      "Building a task-focused interface and organizing project workflows with React and JavaScript.",
    tech: ["React JS", "CSS", "JavaScript"],
    features: [
      "Kanban-style task organization",
      "Task creation and management",
      "Task tracking across workflow stages",
    ],
    liveUrl: "https://jithyaniketh.github.io/TaskFlow/",
  },
  {
    title: "Web Automation Agent",
    category: "Personal Project",
    description:
      "A multi-user tool that turns natural language instructions into browser actions. Uses Playwright for browser automation and LLMs for understanding instructions. Stores usernames and passwords securely in a local JSON file for future automation tasks.",
    details:
      "A browser automation tool that interprets natural-language instructions and translates them into browser actions using Playwright and large language models.",
    highlights:
      "Combining browser automation with LLM-based instruction interpretation and local credential storage.",
    tech: ["Python", "Playwright", "LLMs"],
    features: [
      "Natural-language automation instructions",
      "Browser actions powered by Playwright",
      "Local storage for future automation tasks",
    ],
  },
];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const closeModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <section id="projects" className="page-section">
      <SectionTitle
        number="03 / PROJECTS"
        title="Things I've built."
        description="A selection of projects I've worked on."
      />

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            {...project}
            onClick={() => setSelectedProject(project)}
          />
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={closeModal}
      />
    </section>
  );
}

export default Projects;
