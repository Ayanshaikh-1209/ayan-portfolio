import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Database,
  GraduationCap,
  Layout,
  MapPin,
  Sparkles,
  Terminal,
  BookOpen,
  Users,
} from "lucide-react";

import {
  PERSONAL,
  SOCIALS,
  SKILL_CATEGORIES,
  EDUCATION,
} from "./config";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Swarmline from "./components/Swarmline";
import "./App.css";

const CATEGORY_ICONS = {
  programming: Code2,
  ai_ml: BrainCircuit,
  genai_llm: Sparkles,
  backend: Database,
  frontend: Layout,
  tools: Terminal,
};

function App() {
  return (
    <div className="portfolio">
      <Swarmline />
      <Header />

      <main>
        <Hero />
        <About />

        {/* Technical Skills Section */}
        <section className="editorial-section skills-section" id="skills">
          <div className="section-container">
            <div className="editorial-section-header">
              <div className="section-tag-group">
                <span className="section-number">02</span>
                <span className="section-dash">/</span>
                <span className="section-label">SKILLS</span>
              </div>
              <span className="section-handwritten">Practical Competencies</span>
              <h2 className="section-title">
                TECHNICAL <span className="accent-text">CAPABILITIES</span> &amp; STACK.
              </h2>
            </div>

            <div className="skills-grid-editorial">
              {SKILL_CATEGORIES.map(({ id, title, skills }) => {
                const Icon = CATEGORY_ICONS[id] || Code2;
                return (
                  <article className="skill-card-editorial" key={id}>
                    <div className="skill-card-header">
                      <div className="skill-icon-badge">
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <h3 className="skill-card-title">{title}</h3>
                    </div>

                    <div className="skill-tags-editorial">
                      {skills.map((skill) => (
                        <span key={skill} className="skill-tag-pill">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Projects Showcase */}
        <Projects />

        {/* Education & Journey Section */}
        <section className="editorial-section education-section" id="education">
          <div className="section-container">
            <div className="editorial-section-header">
              <div className="section-tag-group">
                <span className="section-number">04</span>
                <span className="section-dash">/</span>
                <span className="section-label">EDUCATION</span>
              </div>
              <span className="section-handwritten">Engineering Foundations</span>
              <h2 className="section-title">
                ACADEMIC &amp; LEARNING <span className="accent-text">JOURNEY</span>.
              </h2>
            </div>

            <div className="education-editorial-grid">
              {/* Primary Degree Card */}
              <div className="education-primary-card">
                <div className="education-card-top">
                  <div className="education-icon-box">
                    <GraduationCap size={26} aria-hidden="true" />
                  </div>
                  <div className="education-meta">
                    <span className="education-status-pill">{EDUCATION.year}</span>
                    <h3 className="education-degree-title">{EDUCATION.degree}</h3>
                    <p className="education-institution-name">{EDUCATION.institution}</p>
                    <div className="education-location-row">
                      <MapPin size={14} aria-hidden="true" />
                      <span>{EDUCATION.location}</span>
                    </div>
                  </div>
                </div>

                <div className="education-highlights-block">
                  <h4 className="education-highlights-heading">
                    <BookOpen size={16} aria-hidden="true" />
                    Key Focus &amp; Curriculum Highlights
                  </h4>
                  <ul className="education-highlights-list">
                    {EDUCATION.highlights.map((highlight, idx) => (
                      <li key={idx} className="education-highlight-item">
                        <span className="highlight-bullet">&bull;</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Qualities & Collaborative Approach */}
              <div className="education-qualities-card">
                <div className="qualities-header">
                  <Users size={22} className="qualities-icon" aria-hidden="true" />
                  <h3 className="qualities-title">Work Ethic &amp; Qualities</h3>
                </div>
                <p className="qualities-intro">
                  Approaching engineering with discipline, active team participation, and a continuous drive to solve technical challenges.
                </p>

                <div className="qualities-list">
                  {PERSONAL.qualities.map((quality, idx) => (
                    <div key={idx} className="quality-pill-item">
                      <span className="quality-check-dot" />
                      <span>{quality}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="editorial-section contact-section" id="contact">
          <div className="section-container">
            <div className="contact-editorial-card">
              <div className="contact-badge-group">
                <span className="section-number">05</span>
                <span className="section-dash">/</span>
                <span className="section-label">CONTACT</span>
              </div>

              <h2 className="contact-headline">
                LET&apos;S BUILD SOMETHING <span className="accent-text">MEANINGFUL</span>.
              </h2>

              <p className="contact-description">
                I am actively seeking AI/ML and Generative AI internship opportunities, engineering collaborations, and impactful technical problems to solve.
              </p>

              <div className="contact-actions-row">
                <a
                  className="contact-primary-btn"
                  href={SOCIALS.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Connect with Ayan Shaikh on GitHub (opens in new tab)"
                >
                  <Code2 size={18} aria-hidden="true" />
                  <span>Connect on GitHub</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>

              <div className="contact-footer-meta">
                <div className="contact-meta-item">
                  <MapPin size={15} aria-hidden="true" />
                  <span>{PERSONAL.location}</span>
                </div>
                <span className="meta-separator">&bull;</span>
                <div className="contact-meta-item">
                  <span className="status-live-dot" aria-hidden="true" />
                  <span>{PERSONAL.availability}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Editorial Footer */}
      <footer className="editorial-footer">
        <div className="footer-container">
          <a href="#home" className="footer-brand" aria-label="Back to top">
            AS<span className="brand-dot">.</span>
          </a>

          <p className="footer-copy">
            Designed &amp; built by <strong>{PERSONAL.fullName}</strong> &bull; Solapur, India
          </p>

          <a
            href={SOCIALS.github}
            target="_blank"
            rel="noreferrer noopener"
            className="footer-github-link"
            aria-label="GitHub Profile"
          >
            <Code2 size={18} />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
