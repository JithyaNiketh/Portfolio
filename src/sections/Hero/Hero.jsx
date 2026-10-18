import "./Hero.css";

function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <svg
        className="hero-orbit-art"
        viewBox="0 0 520 360"
        role="presentation"
        focusable="false"
      >
        <defs>
          {/* Subtle illumination from the upper-left */}
          <radialGradient
            id="hero-sphere-fill"
            cx="28%"
            cy="22%"
            r="100%"
          >
            <stop offset="0%" stopColor="#161616" />
            <stop offset="45%" stopColor="#131313" />
            <stop offset="80%" stopColor="#111111" />
            <stop offset="100%" stopColor="#0f0f0f" />
          </radialGradient>

          {/* Soft, restrained rim lighting */}
          <linearGradient
            id="hero-sphere-rim"
            x1="177"
            y1="94"
            x2="354"
            y2="267"
            gradientUnits="userSpaceOnUse"
          >
            <stop
              offset="0%"
              stopColor="#d8ccff"
              stopOpacity="0.55"
            />
            <stop
              offset="18%"
              stopColor="#b6a0ff"
              stopOpacity="0.34"
            />
            <stop
              offset="38%"
              stopColor="#b6a0ff"
              stopOpacity="0.15"
            />
            <stop
              offset="60%"
              stopColor="#b6a0ff"
              stopOpacity="0.045"
            />
            <stop
              offset="82%"
              stopColor="#b6a0ff"
              stopOpacity="0.01"
            />
            <stop
              offset="100%"
              stopColor="#b6a0ff"
              stopOpacity="0"
            />
          </linearGradient>

          {/* Orbit fades at both ends and brightens near the planet */}
          <linearGradient
            id="hero-orbit-gradient"
            x1="-40"
            y1="310"
            x2="560"
            y2="50"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#b6a0ff" stopOpacity="0" />
            <stop offset="10%" stopColor="#b6a0ff" stopOpacity="0.05" />
            <stop offset="23%" stopColor="#b6a0ff" stopOpacity="0.18" />
            <stop offset="35%" stopColor="#b6a0ff" stopOpacity="0.48" />
            <stop offset="49%" stopColor="#d8ccff" stopOpacity="0.78" />
            <stop offset="62%" stopColor="#b6a0ff" stopOpacity="0.48" />
            <stop offset="76%" stopColor="#b6a0ff" stopOpacity="0.18" />
            <stop offset="90%" stopColor="#b6a0ff" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#b6a0ff" stopOpacity="0" />
          </linearGradient>

          {/* Minimal glow to avoid a strong halo */}
          <filter
            id="hero-sphere-glow"
            x="-60%"
            y="-60%"
            width="220%"
            height="220%"
          >
            <feGaussianBlur stdDeviation="2.5" />
          </filter>

          <filter
            id="hero-orbit-glow"
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feGaussianBlur stdDeviation="1.2" />
          </filter>

          <clipPath id="hero-sphere-clip">
            <circle cx="260" cy="180" r="91" />
          </clipPath>
        </defs>

        {/* Very subtle atmospheric rim */}
        <circle
          className="hero-sphere-halo"
          cx="260"
          cy="180"
          r="91"
          fill="none"
          stroke="url(#hero-sphere-rim)"
          strokeWidth="2"
          filter="url(#hero-sphere-glow)"
          opacity="0.55"
        />

        {/* Soft orbit glow */}
        <path
          d="M -40 310 L 560 50"
          fill="none"
          stroke="url(#hero-orbit-gradient)"
          strokeWidth="3"
          filter="url(#hero-orbit-glow)"
          opacity="0.35"
        />

        {/* Orbit behind the planet */}
        <path
          d="M -40 310 L 560 50"
          fill="none"
          stroke="url(#hero-orbit-gradient)"
          strokeWidth="0.9"
        />

        {/* Planet with a dark shadow hemisphere */}
        <circle
          cx="260"
          cy="180"
          r="100"
          fill="url(#hero-sphere-fill)"
          stroke="url(#hero-sphere-rim)"
          strokeWidth="0.85"
        />

        {/* Restrained highlights on the upper-left surface */}
        <g clipPath="url(#hero-sphere-clip)">
          <ellipse
            cx="223"
            cy="143"
            rx="64"
            ry="53"
            fill="#b6a0ff"
            opacity="0.022"
          />

          <ellipse
            cx="213"
            cy="135"
            rx="49"
            ry="41"
            fill="#ded5ff"
            opacity="0.009"
          />

          <path
            d="M 177 204 C 166 168, 188 120, 226 100 C 246 90, 267 90, 282 95"
            fill="none"
            stroke="#d8ccff"
            strokeWidth="0.8"
            strokeOpacity="0.035"
          />
        </g>

        {/* Orbit crossing the front of the planet */}
        <path
          d="M -40 310 L 560 50"
          fill="none"
          stroke="url(#hero-orbit-gradient)"
          strokeWidth="0.95"
        />

        {/* Orbital points */}
        <circle
          className="hero-orbit-node hero-orbit-node--left"
          cx="177"
          cy="216"
          r="2.1"
        />

        <circle
          className="hero-orbit-node hero-orbit-node--right"
          cx="343"
          cy="144"
          r="2.1"
        />

        <circle
          className="hero-orbit-endpoint"
          cx="35"
          cy="275"
          r="1.35"
        />

        <circle
          className="hero-orbit-endpoint hero-orbit-endpoint--far"
          cx="480"
          cy="84"
          r="1.35"
        />
      </svg>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="page-section hero-section">
      <HeroVisual />

      <div className="hero-title">
        <h1>
          JITHYA
          <br />
          ATLURI<span className="hero-accent">.</span>
        </h1>
      </div>

      <div className="hero-secondary">
        <div className="hero-description">
          <h3 className="hero-description-title">
            About me.
          </h3>

          <p>
            Web developer based in Hyderabad, India, focused on
            building intuitive web experiences. From branding to
            real-time applications.
          </p>

          <p>
            I keep things minimal and prioritize user experience
            over aesthetics.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;