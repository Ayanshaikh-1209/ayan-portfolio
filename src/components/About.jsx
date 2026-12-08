import {
  BrainCircuit,
  Cpu,
  Layers,
  GraduationCap,
  Target,
  Sparkles,
  Compass,
} from "lucide-react";
import { PERSONAL, EDUCATION } from "../config";

const FOCUS_AREAS = [
  {
    icon: BrainCircuit,
    title: "Generative AI & LLM Systems",
    desc: "Architecting multi-agent assistant workflows, contextual prompt engineering, and LLM-driven task execution to build practical, real-world AI applications.",
  },
  {
    icon: Cpu,
    title: "Applied Machine Learning",
    desc: "Applying machine learning principles toward automated threat detection, system telemetry analysis, and intelligent monitoring dashboards.",
  },
  {
    icon: Layers,
    title: "Software & Backend Systems",
    desc: "Developing reliable backend services with Python, FastAPI, and Flask, paired with modern responsive interfaces and local networking utilities.",
  },
];

export const About = () => {
  return (
    <section className="editorial-section about-section" id="about">
      <div className="section-container">
        {/* Section Header */}
        <div className="editorial-section-header">
          <div className="section-tag-group">
            <span className="section-number">01</span>
            <span className="section-dash">/</span>
            <span className="section-label">ABOUT</span>
          </div>
          <span className="section-handwritten">The builder&apos;s perspective</span>
          <h2 className="section-title">
            ENGINEERING WITH PURPOSE. DRIVEN BY <span className="accent-text">CURIOSITY</span>.
          </h2>
        </div>

        {/* Narrative Grid */}
        <div className="about-editorial-grid">
          {/* Main Story Column */}
          <div className="about-narrative-card">
            <div className="narrative-bio-stack">
              {PERSONAL.introParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? "narrative-lead" : "narrative-body"}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Career Goals & Approach */}
            <div className="about-goals-grid">
              <div className="about-goal-item">
                <div className="goal-header">
                  <Target size={16} className="goal-icon" aria-hidden="true" />
                  <h4>Short-Term Goal</h4>
                </div>
                <p>{PERSONAL.careerGoals.shortTerm}</p>
              </div>

              <div className="about-goal-item">
                <div className="goal-header">
                  <Compass size={16} className="goal-icon" aria-hidden="true" />
                  <h4>Long-Term Vision</h4>
                </div>
                <p>{PERSONAL.careerGoals.longTerm}</p>
              </div>
            </div>

            {/* Academic Badge */}
            <div className="about-academic-badge">
              <GraduationCap size={20} className="badge-icon" aria-hidden="true" />
              <div>
                <strong>{EDUCATION.degree}</strong>
                <span>{EDUCATION.institution} ({EDUCATION.year})</span>
              </div>
            </div>
          </div>

          {/* Pillars Column */}
          <div className="about-pillars-stack">
            {FOCUS_AREAS.map(({ icon: Icon, title, desc }) => (
              <div className="about-pillar-card" key={title}>
                <div className="pillar-header">
                  <div className="pillar-icon-box">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="pillar-title">{title}</h3>
                </div>
                <p className="pillar-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
