
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./CustomCursor.css";

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;

    // Use the native cursor on touch devices.
    const mediaQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    if (!mediaQuery.matches) return;

    document.documentElement.classList.add(
      "custom-cursor-enabled"
    );

    const moveX = gsap.quickTo(cursor, "x", {
      duration: 0.35,
      ease: "power3.out",
    });

    const moveY = gsap.quickTo(cursor, "y", {
      duration: 0.35,
      ease: "power3.out",
    });

    const handleMouseMove = (event) => {
      moveX(event.clientX);
      moveY(event.clientY);
    };

    const handleMouseOver = (event) => {
      const target = event.target.closest(
        "a, button, [data-cursor='hover']"
      );

      dot.classList.toggle("is-hovering", !!target);
    };

    const handleMouseLeave = () => {
      dot.classList.remove("is-hovering");
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );

      document.documentElement.classList.remove(
        "custom-cursor-enabled"
      );
    };

    const loader = document.querySelector(".site-loader");

    if (loader) {
    const observer = new MutationObserver(() => {
        const isHidden =
        getComputedStyle(loader).opacity === "0" ||
        getComputedStyle(loader).visibility === "hidden" ||
        getComputedStyle(loader).display === "none";

        document.body.classList.toggle("intro-playing", !isHidden);
    });

    observer.observe(loader, {
        attributes: true,
        attributeFilter: ["style", "class"],
    });

    return () => {
        observer.disconnect();

        document.body.classList.remove("intro-playing");
    };
    }
  }, []);

  return (
    <div ref={cursorRef} className="custom-cursor">
      <span ref={dotRef} className="custom-cursor-dot" />
    </div>
  );
}
