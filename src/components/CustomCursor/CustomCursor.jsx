
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./CustomCursor.css";

const DOT_SIZE = 10;
const HOVER_SCALE = 1.8;
const WRAP_PADDING = 12;
const PULL = 0.25;
const EXPAND_DURATION = 0.9;
const SHRINK_DURATION = 0.7;

const RESPECT_REDUCED_MOTION = false;

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const iconRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    const icon = iconRef.current;

    const mediaQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    if (!mediaQuery.matches) return;

    const reduceMotion =
      RESPECT_REDUCED_MOTION &&
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

    const dur = (seconds) => (reduceMotion ? 0 : seconds);

    document.documentElement.classList.add(
      "custom-cursor-enabled"
    );

    gsap.set([dot, icon], {
      xPercent: -50,
      yPercent: -50,
    });

    gsap.set(icon, {
      opacity: 0,
    });

    const followDuration = reduceMotion ? 0.1 : 0.35;

    const moveX = gsap.quickTo(cursor, "x", {
      duration: followDuration,
      ease: "power3.out",
    });

    const moveY = gsap.quickTo(cursor, "y", {
      duration: followDuration,
      ease: "power3.out",
    });

    let hasMoved = false;
    let magnet = null;
    let center = { x: 0, y: 0 };
    let pull = PULL;
    let isHover = false;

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

      if (!rect) return;

      const size =
        Math.max(rect.width, rect.height) +
        WRAP_PADDING * 2;

      gsap.killTweensOf(icon);
      icon.replaceChildren();

      const svg = el.querySelector("svg");

      if (svg) {
        const svgRect = svg.getBoundingClientRect();
        const clone = svg.cloneNode(true);

        clone.setAttribute("width", svgRect.width);
        clone.setAttribute("height", svgRect.height);
        clone.setAttribute("aria-hidden", "true");

        icon.appendChild(clone);
      }

      gsap.set(icon, { opacity: 0 });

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
        duration: dur(0.3),
        delay: dur(0.05),
        ease: "power1.out",
        overwrite: "auto",
      });

      moveX(center.x);
      moveY(center.y);
    };

    const leaveMagnet = () => {
      magnet = null;

      gsap.killTweensOf(icon);
      gsap.set(icon, { opacity: 0 });
      icon.replaceChildren();
      gsap.to(dot, {
        width: DOT_SIZE,
        height: DOT_SIZE,
        scale: 1,
        duration: dur(SHRINK_DURATION),
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const updateTarget = (target) => {
      const el =
        target instanceof Element
          ? target
          : target?.parentElement;

      if (!el) return;

      const nextMagnet = el.closest("[data-magnetic]");

      if (nextMagnet !== magnet) {
        if (magnet) leaveMagnet();

        if (nextMagnet) {
          enterMagnet(nextMagnet);
        }
      }

      if (!nextMagnet) {
        const hovering = Boolean(
          el.closest("a, button, [data-cursor='hover']")
        );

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

        gsap.set(cursor, {
          x: event.clientX,
          y: event.clientY,
        });
      }

      updateTarget(event.target);

      if (magnet) {
        moveX(
          center.x +
            (event.clientX - center.x) * pull
        );

        moveY(
          center.y +
            (event.clientY - center.y) * pull
        );
      } else {
        moveX(event.clientX);
        moveY(event.clientY);
      }
    };

    const handleMouseLeave = () => {
      if (magnet) {
        leaveMagnet();
      } else {
        gsap.killTweensOf(icon);
        gsap.set(icon, { opacity: 0 });
        icon.replaceChildren();

        gsap.to(dot, {
          width: DOT_SIZE,
          height: DOT_SIZE,
          scale: 1,
          duration: dur(0.25),
          overwrite: "auto",
        });
      }

      if (isHover) {
        isHover = false;

        gsap.to(dot, {
          scale: 1,
          duration: dur(0.3),
          overwrite: "auto",
        });
      }
    };

    const handleLayoutChange = () => {
      measure();
    };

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
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );

      document.documentElement.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );

      window.removeEventListener(
        "scroll",
        handleLayoutChange
      );

      window.removeEventListener(
        "resize",
        handleLayoutChange
      );

      gsap.killTweensOf([cursor, dot, icon]);

      icon.replaceChildren();

      document.documentElement.classList.remove(
        "custom-cursor-enabled"
      );
    };
  }, []);

  return (
    <div ref={cursorRef} className="custom-cursor">
      <span
        ref={dotRef}
        className="custom-cursor-dot"
      />

      <span
        ref={iconRef}
        className="custom-cursor-icon"
      />
    </div>
  );
}