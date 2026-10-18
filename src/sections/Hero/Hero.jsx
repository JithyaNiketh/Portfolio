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
          {/* The light is concentrated on the upper-left side, facing the name. */}
          <radialGradient id="hero-sphere-fill" cx="22%" cy="18%" r="88%">
            <stop offset="0%" stopColor="#292332" />
            <stop offset="20%" stopColor="#1a1721" />
            <stop offset="43%" stopColor="#100f14" />
            <stop offset="68%" stopColor="#09090b" />
            <stop offset="88%" stopColor="#070708" />
            <stop offset="100%" stopColor="#060607" />
          </radialGradient>

          <linearGradient
            id="hero-sphere-rim"
            x1="177"
            y1="94"
            x2="354"
            y2="267"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#e8e0ff" stopOpacity="0.96" />
            <stop offset="16%" stopColor="#cbbcff" stopOpacity="0.78" />
            <stop offset="34%" stopColor="#b6a0ff" stopOpacity="0.4" />
            <stop offset="55%" stopColor="#b6a0ff" stopOpacity="0.13" />
            <stop offset="76%" stopColor="#b6a0ff" stopOpacity="0.025" />
            <stop offset="100%" stopColor="#b6a0ff" stopOpacity="0.005" />
          </linearGradient>

          {/* Orbit ends disappear into the background; the middle gains intensity. */}
          <linearGradient
            id="hero-orbit-gradient"
            x1="-40"
            y1="310"
            x2="560"
            y2="50"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#b6a0ff" stopOpacity="0" />
            <stop offset="10%" stopColor="#b6a0ff" stopOpacity="0.08" />
            <stop offset="23%" stopColor="#b6a0ff" stopOpacity="0.25" />
            <stop offset="35%" stopColor="#cbbcff" stopOpacity="0.72" />
            <stop offset="49%" stopColor="#e3dbff" stopOpacity="0.98" />
            <stop offset="62%" stopColor="#cbbcff" stopOpacity="0.72" />
            <stop offset="76%" stopColor="#b6a0ff" stopOpacity="0.28" />
            <stop offset="90%" stopColor="#b6a0ff" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#b6a0ff" stopOpacity="0" />
          </linearGradient>

          <filter
            id="hero-sphere-glow"
            x="-60%"
            y="-60%"
            width="220%"
            height="220%"
          >
            <feGaussianBlur stdDeviation="5" />
          </filter>

          <filter
            id="hero-orbit-glow"
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feGaussianBlur stdDeviation="1.7" />
          </filter>

          <clipPath id="hero-sphere-clip">
            <circle cx="260" cy="180" r="91" />
          </clipPath>
        </defs>

        {/* A soft rim glow, strongest on the side facing the name. */}
        <circle
          className="hero-sphere-halo"
          cx="260"
          cy="180"
          r="91"
          fill="none"
          stroke="url(#hero-sphere-rim)"
          strokeWidth="3"
          filter="url(#hero-sphere-glow)"
        />

        {/* The diffuse back layer of the orbit. */}
        <path
          d="M -40 310 L 560 50"
          fill="none"
          stroke="url(#hero-orbit-gradient)"
          strokeWidth="4"
          strokeOpacity="0.5"
          filter="url(#hero-orbit-glow)"
        />

        {/* The orbit's back segment sits behind the planet. */}
        <path
          d="M -40 310 L 560 50"
          fill="none"
          stroke="url(#hero-orbit-gradient)"
          strokeWidth="0.9"
        />

        <circle
          cx="260"
          cy="180"
          r="91"
          fill="url(#hero-sphere-fill)"
          stroke="url(#hero-sphere-rim)"
          strokeWidth="1.1"
        />

        {/* Subtle atmospheric haze on the illuminated hemisphere only. */}
        <g clipPath="url(#hero-sphere-clip)">
          <ellipse
            cx="223"
            cy="143"
            rx="64"
            ry="53"
            fill="#b6a0ff"
            opacity="0.045"
          />
          <ellipse
            cx="213"
            cy="135"
            rx="49"
            ry="41"
            fill="#ded5ff"
            opacity="0.018"
          />
          <path
            d="M 177 204 C 166 168, 188 120, 226 100 C 246 90, 267 90, 282 95"
            fill="none"
            stroke="#e8e1ff"
            strokeWidth="1"
            strokeOpacity="0.08"
          />
        </g>

        {/* The brighter front segment crosses the face of the planet. */}
        <path
          d="M -40 310 L 560 50"
          fill="none"
          stroke="url(#hero-orbit-gradient)"
          strokeWidth="0.95"
        />

        <circle className="hero-orbit-node hero-orbit-node--left" cx="177" cy="216" r="2.1" />
        <circle className="hero-orbit-node hero-orbit-node--right" cx="343" cy="144" r="2.1" />
        <circle className="hero-orbit-endpoint" cx="35" cy="275" r="1.35" />
        <circle className="hero-orbit-endpoint hero-orbit-endpoint--far" cx="480" cy="84" r="1.35" />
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
          <h3 className="hero-description-title">About me.</h3>

          <p>
            Web developer based in Hyderabad, India, focused on building
            intuitive web experiences. From branding to real-time
            applications.
          </p>

          <p>
            I keep things minimal and prioritize user experience over
            aesthetics.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
