import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import SocialLinks from "../SocialLinks/SocialLinks";
import "./Sidebar.css";

const navItems = [
  { label: "EXPERIENCE", id: "experience" },
  { label: "WORKS", id: "projects" },
  { label: "CONTACT", id: "contact" },
];

function Sidebar() {
  const lenis = useLenis();
  const [isHeroVisible, setIsHeroVisible] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsHeroVisible(entry.isIntersecting),
      { threshold: 0 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;

    if (lenis) {
      lenis.scrollTo(target, { duration: 1.5, offset: -24 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <nav className="corner-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(event) => scrollToSection(event, item.id)}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <SocialLinks className="corner-socials" />

      {!isHeroVisible && (
        <button
          className="back-to-top"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 19V5M6 11l6-6 6 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>BACK TO TOP</span>
        </button>
      )}
    </>
  );
}

export default Sidebar;
