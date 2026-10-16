
import { useLenis } from "lenis/react";
import "./Sidebar.css";

const navItems = [
  { label: "ABOUT", id: "about" },
  { label: "EXPERIENCE", id: "experience" },
  { label: "PROJECTS", id: "projects" },
  { label: "SKILLS", id: "skills" },
  { label: "CONTACT", id: "contact" },
];

function Sidebar() {
  const lenis = useLenis();

  const scrollToSection = (event, id) => {
    event.preventDefault();

    if (lenis) {
      lenis.scrollTo(document.getElementById(id), {
        duration: 1.5,
        offset: -24,
      });
    } else {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <aside className="sidebar">
      <a
        href="#home"
        className="sidebar-logo"
        onClick={(event) => scrollToSection(event, "home")}
      >
        JA.
      </a>

      <nav className="sidebar-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="sidebar-footer">
        <a
          className="resume-link"
          href={`${import.meta.env.BASE_URL}Jithya_Atluri.pdf`}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Resume ↗
        </a>
      </div>
    </aside>
  );
}

export default Sidebar;
