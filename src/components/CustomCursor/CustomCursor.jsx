import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./CustomCursor.css";

const DOT_SIZE = 10; // resting dot size (px) – matches the CSS
const HOVER_SCALE = 1.8; // generic hover on links/buttons (unchanged behaviour)
const WRAP_PADDING = 12; // space between the icon and the edge of the circle (px)
const PULL = 0.25; // magnetic pull: 0 = none, 1 = cursor sticks to the mouse
const EXPAND_DURATION = 0.9; // seconds for the dot to grow into the circle
const SHRINK_DURATION = 0.7; // seconds for the circle to shrink back to the dot

// When true, the cursor animations become instant for visitors whose OS has
// "reduce motion" enabled. Left false so the expand/shrink always animate.
const RESPECT_REDUCED_MOTION = false;

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const iconRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    const icon = iconRef.current;

    // Use the native cursor on touch devices.
    const mediaQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    if (!mediaQuery.matches) return;

    const reduceMotion =
      RESPECT_REDUCED_MOTION &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = (seconds) => (reduceMotion ? 0 : seconds);

    document.documentElement.classList.add("custom-cursor-enabled");

    // Center the dot and the cloned icon on the cursor point.
    gsap.set([dot, icon], { xPercent: -50, yPercent: -50 });

    // quickTo must never get a 0 duration (it stops following the mouse),
    // so reduced motion just makes the follow tighter instead of instant.
    const followDuration = reduceMotion ? 0.1 : 0.35;

    const moveX = gsap.quickTo(cursor, "x", {
      duration: followDuration,
      ease: "power3.out",
    });

    const moveY = gsap.quickTo(cursor, "y", {
      duration: followDuration,
      ease: "power3.out",
    });

    // Place the cursor under the mouse on the first move so it doesn't
    // fly in from the top-left corner.
    let hasMoved = false;

    let magnet = null; // the [data-magnetic] element currently wrapped
    let center = { x: 0, y: 0 }; // its center in viewport coordinates
    let pull = PULL;
    let isHover = false; // generic link/button hover state

    const measure = () => {
      if (!magnet) return null;
      const rect = magnet.getBoundingClientRect();
      center = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
      return rect;
    };

    const enterMagnet = (el) => {
      magnet = el;
      isHover = false;
      pull = parseFloat(el.dataset.pull) || PULL;

      const rect = measure();
      const size = Math.max(rect.width, rect.height) + WRAP_PADDING * 2;

      // Put a copy of the icon inside the cursor so it can be recolored
      // (black on the lilac circle) without any z-index tricks.
      icon.replaceChildren();
      const svg = el.querySelector("svg");
      if (svg) {
        const svgRect = svg.getBoundingClientRect();
        const clone = svg.cloneNode(true);
        clone.setAttribute("width", svgRect.width || 16);
        clone.setAttribute("height", svgRect.height || 16);
        clone.style.width = `${svgRect.width || 16}px`;
        clone.style.height = `${svgRect.height || 16}px`;
        clone.style.display = "block";
        icon.appendChild(clone);
      }

      gsap.to(dot, {
        width: size,
        height: size,
        scale: 1,
        duration: dur(EXPAND_DURATION),
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(icon, {
        opacity: 1,
        duration: dur(0.5),
        delay: dur(0.1),
        ease: "power1.out",
        overwrite: "auto",
      });

      // Snap the circle onto the icon.
      moveX(center.x);
      moveY(center.y);
    };

    const leaveMagnet = () => {
      magnet = null;

      gsap.to(dot, {
        width: DOT_SIZE,
        height: DOT_SIZE,
        scale: 1,
        duration: dur(SHRINK_DURATION),
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(icon, {
        opacity: 0,
        duration: dur(0.2),
        overwrite: "auto",
        onComplete: () => {
          // Remove the cloned icon after the fade-out. If another magnetic
          // target is entered before this finishes, keep its newly cloned SVG.
          if (!magnet) icon.replaceChildren();
        },
      });
    };

    const updateTarget = (el) => {
      const nextMagnet = el.closest("[data-magnetic]");

      if (nextMagnet !== magnet) {
        if (magnet) leaveMagnet();
        if (nextMagnet) enterMagnet(nextMagnet);
      }

      // Existing behaviour: grow the dot over links/buttons.
      if (!nextMagnet) {
        const hovering = !!el.closest("a, button, [data-cursor='hover']");

        if (hovering !== isHover) {
          isHover = hovering;
          gsap.to(dot, {
            scale: hovering ? HOVER_SCALE : 1,
            duration: dur(hovering ? 0.3 : 1),
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      }
    };

    const handleMouseMove = (event) => {
      if (!hasMoved) {
        hasMoved = true;
        gsap.set(cursor, { x: event.clientX, y: event.clientY });
      }

      updateTarget(event.target);

      if (magnet) {
        // Pull the circle from the icon's center toward the mouse.
        moveX(center.x + (event.clientX - center.x) * pull);
        moveY(center.y + (event.clientY - center.y) * pull);
      } else {
        moveX(event.clientX);
        moveY(event.clientY);
      }
    };

    const handleMouseLeave = () => {
      if (magnet) leaveMagnet();

      if (isHover) {
        isHover = false;
        gsap.to(dot, {
          scale: 1,
          duration: dur(0.3),
          overwrite: "auto",
        });
      }
    };

    // Keep the measured center correct if the layout changes mid-hover.
    const handleLayoutChange = () => measure();

    window.addEventListener("mousemove", handleMouseMove);
    document.documentElement.addEventListener(
      "mouseleave",
      handleMouseLeave
    );
    window.addEventListener("scroll", handleLayoutChange, {
      passive: true,
    });
    window.addEventListener("resize", handleLayoutChange);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );
      window.removeEventListener("scroll", handleLayoutChange);
      window.removeEventListener("resize", handleLayoutChange);

      gsap.killTweensOf([cursor, dot, icon]);

      document.documentElement.classList.remove(
        "custom-cursor-enabled"
      );
    };
  }, []);

  return (
    <div ref={cursorRef} className="custom-cursor">
      <span ref={dotRef} className="custom-cursor-dot" />
      <span ref={iconRef} className="custom-cursor-icon" />
    </div>
  );
}