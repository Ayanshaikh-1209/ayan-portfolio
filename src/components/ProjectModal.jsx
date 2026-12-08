import { useEffect, useRef } from "react";
import {
  X,
  Code2,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Layers,
  AlertCircle,
  Lightbulb,
} from "lucide-react";
import { useMotion } from "../context/MotionContext";

export const ProjectModal = ({ project, projectIndex, onClose }) => {
  const { enabled: motionEnabled } = useMotion();
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);

  // Close on Escape key press
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  // Lock body scroll and set focus
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
      setTimeout(() => closeBtnRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  if (!project) return null;

  const formattedIndex = projectIndex < 9 ? `0${projectIndex + 1}` : `${projectIndex + 1}`;

  return (
    <div
      className="project-modal-backdrop"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="project-modal-dialog"
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="modal-header">
          <div className="modal-tag-group">
            <span className="modal-index">{formattedIndex}</span>
            <span className="modal-category-pill">{project.category}</span>
          </div>

          <button
            type="button"
            ref={closeBtnRef}
            onClick={onClose}
            className="modal-close-btn"
            aria-label="Close project details dialog"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="modal-body">
          <h2 id="modal-project-title" className="modal-title">
            {project.title}
          </h2>

          <p className="modal-description">{project.description}</p>

          {/* Problem & Solution Case Study Grid */}
          {(project.problem || project.solution) && (
            <div className="modal-case-study-grid">
              {project.problem && (
                <div className="case-study-card problem-card">
                  <div className="case-study-header">
                    <AlertCircle size={15} className="case-icon-alert" aria-hidden="true" />
                    <h4>Problem Statement</h4>
                  </div>
                  <p>{project.problem}</p>
                </div>
              )}

              {project.solution && (
                <div className="case-study-card solution-card">
                  <div className="case-study-header">
                    <Lightbulb size={15} className="case-icon-sol" aria-hidden="true" />
                    <h4>Solution &amp; Approach</h4>
                  </div>
                  <p>{project.solution}</p>
                </div>
              )}
            </div>
          )}

          {/* Technology Stack */}
          {project.techStack && project.techStack.length > 0 && (
            <div className="modal-tech-section">
              <h3 className="modal-section-heading">
                <Layers size={16} className="modal-section-icon" aria-hidden="true" />
                Technology Stack
              </h3>
              <div className="modal-tech-tags">
                {project.techStack.map((tech) => (
                  <span key={tech} className="modal-tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Verified Features */}
          {project.features && project.features.length > 0 && (
            <div className="modal-features-section">
              <h3 className="modal-section-heading">
                <Sparkles size={16} className="modal-section-icon" aria-hidden="true" />
                Verified Features &amp; Capabilities
              </h3>

              <ul className="modal-features-list">
                {project.features.map((feature) => (
                  <li key={feature} className="modal-feature-item">
                    <CheckCircle2 size={15} className="feature-check-icon" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Verification Notice */}
          <div className="modal-integrity-notice">
            <ShieldCheck size={16} className="notice-icon" aria-hidden="true" />
            <span>
              Real academic and personal development work. No synthetic metrics or fabricated results.
            </span>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="modal-footer">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
              className="modal-github-btn"
              aria-label={`View ${project.title} source code on GitHub (opens in new tab)`}
            >
              <Code2 size={17} />
              <span>Inspect Source Code on GitHub</span>
              <ArrowUpRight size={16} />
            </a>
          ) : (
            <div className="modal-private-note">
              <span>Project architecture and demonstration available upon verified request.</span>
            </div>
          )}

          <button type="button" onClick={onClose} className="modal-dismiss-btn">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
