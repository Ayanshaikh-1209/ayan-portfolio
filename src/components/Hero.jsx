import { ArrowUpRight, Code2, MapPin } from "lucide-react";
import { PERSONAL, SOCIALS } from "../config";
import { useMotion } from "../context/MotionContext";

export const Hero = () => {
  const { enabled: motionEnabled } = useMotion();

  return (
    <section className="editorial-hero" id="home">
      <div className="hero-container">
        <div className="hero-grid">
          {/* Left Column: Editorial Information */}
          <div className="hero-content">
            {/* Availability Badge */}
            <div className="hero-meta-bar">
              <div className="availability-pill">
                <span className="live-indicator-dot" aria-hidden="true" />
                <span className="availability-text">{PERSONAL.availability}</span>
              </div>
            </div>

            {/* Handwritten Caveat Accent Note */}
            <div className="hero-eyebrow-wrapper">
              <span className="hero-handwritten">
                Crafting practical AI systems &amp; LLM workflows
              </span>
            </div>

            {/* Hero Title (Anton) */}
            <h1 className="hero-headline">
              {PERSONAL.displayName}
              <span className="hero-period">.</span>
            </h1>

            {/* Profession & Subheading */}
            <div className="hero-role-block">
              <p className="hero-profession">{PERSONAL.profession}</p>
              <p className="hero-mission-statement">
                &ldquo;{PERSONAL.headline}&rdquo;
              </p>
            </div>

            {/* Real Introduction */}
            <p className="hero-biography">
              {PERSONAL.intro}
            </p>

            {/* Call to Actions & Verified Links */}
            <div className="hero-actions-group">
              <a href="#projects" className="hero-btn-primary">
                <span>Explore My Work</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>

              <a
                href={SOCIALS.github}
                target="_blank"
                rel="noreferrer noopener"
                className="hero-btn-secondary"
                aria-label="Verified GitHub Profile (opens in new tab)"
              >
                <Code2 size={17} aria-hidden="true" />
                <span>Verified GitHub</span>
              </a>
            </div>

            {/* Real Location Pin */}
            <div className="hero-location-bar">
              <MapPin size={15} className="location-icon" aria-hidden="true" />
              <span>{PERSONAL.location}</span>
              <span className="location-separator">&bull;</span>
              <span>Computer Science &amp; Engineering</span>
            </div>
          </div>

          {/* Right Column: Professional Portrait */}
          <div className="hero-portrait-column">
            <div
              className={`hero-portrait-wrapper ${motionEnabled ? "motion-ready" : "motion-reduced"}`}
            >
              <div className="hero-portrait-frame">
                <img
                  src="/images/ayan-profile.png"
                  alt={`${PERSONAL.name} - ${PERSONAL.profession}`}
                  className="hero-portrait-img"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
