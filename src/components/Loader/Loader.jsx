
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import LogoAnimation from "./logoAnimation";
import "./Loader.css";

function Loader() {
  const loaderRef = useRef(null);

  useLayoutEffect(() => {
    const loader = loaderRef.current;
    if (!loader) return;

    document.body.classList.add("intro-playing");

    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;

    const trackPointer = (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
    };

    let handoffTicker = null;
    let moveDotX = null;
    let moveDotY = null;

    const updateDotPosition = () => {
      const svg = loader.querySelector(".loader-svg");
      const matrix = svg?.getScreenCTM();

      if (!matrix) return;

      const point = svg.createSVGPoint();
      point.x = pointerX;
      point.y = pointerY;

      const localPoint = point.matrixTransform(matrix.inverse());

      moveDotX(localPoint.x - 142);
      moveDotY(localPoint.y - 89);
    };

    window.addEventListener("pointermove", trackPointer);

    const ctx = gsap.context(() => {
      const paths = gsap.utils.toArray(".logo-strokes path");

      paths.forEach((path) => {
        const length = path.getTotalLength();

        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      gsap.set("#logo-dot", {
        scale: 0,
        transformOrigin: "center",
      });

      gsap.set(".loader-origin", {
        autoAlpha: 0,
        scale: 0,
      });

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.classList.remove("intro-playing");
        },
      });

      // Draw J and A together
      tl.to("#letter-j", {
        strokeDashoffset: 0,
        duration: 0.65,
        ease: "power2.inOut",
      }, 0);

      tl.to(
        ["#letter-a-left", "#letter-a-right"],
        {
          strokeDashoffset: 0,
          duration: 0.65,
          ease: "power2.inOut",
        },
        0
      );

      tl.to("#letter-a-crossbar", {
        strokeDashoffset: 0,
        duration: 0.35,
        ease: "power2.out",
      }, 0.3);

      // Show the full stop
      tl.to("#logo-dot", {
        scale: 1,
        duration: 0.2,
        ease: "back.out(2)",
      });

      
      
      // Hold the completed logo briefly
      tl.to({}, { duration: 0.45 });

      tl.addLabel("cursor-handoff");

      // Fade out JA
      tl.to(
        ".logo-strokes",
        {
          opacity: 0,
          duration: 0.65,
          ease: "power2.inOut",
        },
        "cursor-handoff"
      );

      // Start continuously tracking the mouse
      tl.call(() => {
        const dot = loader.querySelector("#logo-dot");

        moveDotX = gsap.quickTo(dot, "x", {
          duration: 0.5,
          ease: "power2.out",
        });

        moveDotY = gsap.quickTo(dot, "y", {
          duration: 0.5,
          ease: "power2.out",
        });

        handoffTicker = updateDotPosition;
        gsap.ticker.add(handoffTicker);
      }, null, "cursor-handoff");

      // Keep following the mouse during the handoff
      tl.to({}, {
        duration: 0.65,
        onComplete: () => {
          if (handoffTicker) {
            gsap.ticker.remove(handoffTicker);
            handoffTicker = null;
          }
        },
      }, "cursor-handoff");

      // Fade out the loader
      tl.to(loader, {
        autoAlpha: 0,
        duration: 0.35,
        ease: "power2.inOut",
      });
    });

    return () => {
      ctx.revert();

      if (handoffTicker) {
        gsap.ticker.remove(handoffTicker);
      }

      window.removeEventListener("pointermove", trackPointer);
      document.body.classList.remove("intro-playing");
    };
  }, []);

  return (
    <div className="site-loader" ref={loaderRef}>
      <span className="loader-origin" />
      <div className="loader-mark">
        <LogoAnimation />
      </div>
    </div>
  );
}

export default Loader;
