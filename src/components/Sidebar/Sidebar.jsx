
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
          data-magnetic
        >
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <path
              d="M24 2.5a21.5 21.5 0 0 0-6.8 41.9c1.08.2 1.47-.46 1.47-1s0-1.86 0-3.65c-6 1.3-7.24-2.88-7.24-2.88A5.7 5.7 0 0 0 9 33.68c-1.95-1.33.15-1.31.15-1.31a4.52 4.52 0 0 1 3.29 2.22c1.92 3.29 5 2.34 6.26 1.79a4.61 4.61 0 0 1 1.37-2.88c-4.78-.54-9.8-2.38-9.8-10.62a8.29 8.29 0 0 1 2.22-5.77 7.68 7.68 0 0 1 .21-5.69s1.8-.58 5.91 2.2a20.46 20.46 0 0 1 10.76 0c4.11-2.78 5.91-2.2 5.91-2.2a7.74 7.74 0 0 1 .21 5.69 8.28 8.28 0 0 1 2.21 5.77c0 8.26-5 10.07-9.81 10.61a5.12 5.12 0 0 1 1.46 4c0 2.87 0 5.19 0 5.9s.39 1.24 1.48 1A21.5 21.5 0 0 0 24 2.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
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
          data-magnetic
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect
              x="3"
              y="3"
              width="18"
              height="18"
              rx="2"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="7.5" cy="8" r="0.9" fill="currentColor" />
            <path
              d="M7.5 11v6M11.5 17v-6M11.5 13.5C11.5 12 12.6 11 14.2 11C15.8 11 16.5 12 16.5 13.5V17"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>

        <a
          href="mailto:jithyaniketh@gmail.com"
          aria-label="Email"
          title="Email"
          data-magnetic
        >
          <svg viewBox="0 0 64 64" aria-hidden="true">
            <rect
              x="8"
              y="12"
              width="48"
              height="40"
              rx="1"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <polyline
              points="8 20 32 36 56 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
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
          data-magnetic
        >
          <svg viewBox="0 0 64 64" aria-hidden="true">
            <path
              d="M8 4h34l14 14v42H8z M42 4v14h14 M18 30h28 M18 40h28 M18 50h18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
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
