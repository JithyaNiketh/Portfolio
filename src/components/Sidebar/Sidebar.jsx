
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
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
      ([entry]) => {
        setIsHeroVisible(entry.isIntersecting);
      },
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
      lenis.scrollTo(target, {
        duration: 1.5,
        offset: -24,
      });
    } else {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <nav className="corner-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(event) =>
              scrollToSection(event, item.id)
            }
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="corner-socials" aria-label="Social links">
        <a
          href="https://github.com/JithyaNiketh"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9
              c0-1.1.1-1.6-.5-2.2 3.3-.4 6.8-1.6
              6.8-7.4 0-1.6-.6-2.9-1.6-3.9
              .2-.4.7-1.9-.2-3.8 0 0-1.3-.4-4.1
              1.5a14 14 0 0 0-7.4 0C5.2.4 3.9.8
              3.9.8 3 2.7 3.5 4.2 3.7 4.6
              2.7 5.6 2.1 6.9 2.1 8.5
              c0 5.8 3.5 7 6.8 7.4-.5.5-.6 1.1-.6
              2.2V22"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>

        <a
          href="https://www.linkedin.com/in/jithyaatluri"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M5 9v10M5 5v.1M10 19v-6
              a3 3 0 0 1 6 0v6M10 9v10"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
        </a>

        <a
          href="mailto:jithyaniketh@gmail.com"
          aria-label="Email"
          title="Email"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect
              x="3"
              y="5"
              width="18"
              height="14"
              rx="1.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="m4 7 8 6 8-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>

        <a
          href={`${import.meta.env.BASE_URL}Jithya_Atluri.pdf`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View resume"
          title="Resume"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M6 3h8l4 4v14H6z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M14 3v5h5M9 13h6M9 17h6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </a>
      </div>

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
