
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

      // Fade out JA while the dot moves to the pointer
      tl.addLabel("cursor-handoff");

      tl.to(
        ".logo-strokes",
        {
          opacity: 0,
          duration: 0.65,
          ease: "power2.inOut",
        },
        "cursor-handoff"
      );

      
      tl.to(
        "#logo-dot",
        {
          x: () => {
            const svg = loader.querySelector(".loader-svg");
            const point = svg.createSVGPoint();

            point.x = pointerX;
            point.y = pointerY;

            const localPoint = point.matrixTransform(
              svg.getScreenCTM().inverse()
            );

            // The dot's original SVG coordinates
            return localPoint.x - 142;
          },

          y: () => {
            const svg = loader.querySelector(".loader-svg");
            const point = svg.createSVGPoint();

            point.x = pointerX;
            point.y = pointerY;

            const localPoint = point.matrixTransform(
              svg.getScreenCTM().inverse()
            );

            // The dot's original SVG coordinates
            return localPoint.y - 89;
          },

          duration: 0.65,
          ease: "power2.inOut",
        },
        "cursor-handoff"
      );


      // The dot stays at the pointer while the overlay fades.
      // The custom cursor appears when this tween completes.
      tl.to(loader, {
        autoAlpha: 0,
        duration: 0.35,
        ease: "power2.inOut",
      });

    });

    return () => {
      ctx.revert();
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
