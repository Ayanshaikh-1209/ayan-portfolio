import { useState, useMemo } from "react";
import {
  Search,
  X,
  Code2,
  ArrowUpRight,
  ExternalLink,
  ChevronDown,
  Inbox,
  Sparkles,
} from "lucide-react";
import { PROJECTS, PROJECT_CATEGORIES } from "../config";
import { useMotion } from "../context/MotionContext";
import ProjectModal from "./ProjectModal";

const INITIAL_PROJECT_COUNT = 6;

export const Projects = () => {
  const { enabled: motionEnabled } = useMotion();

  // Search & Filter State
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_PROJECT_COUNT);

  // Modal State
  const [activeProject, setActiveProject] = useState(null);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  // Filtered Projects computation
  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return PROJECTS.filter((project) => {
      // 1. Category Match
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;

      if (!matchesCategory) return false;

      // 2. Search Query Match
      if (!q) return true;

      const titleMatch = project.title.toLowerCase().includes(q);
      const descMatch = project.description.toLowerCase().includes(q);
      const catMatch = project.category.toLowerCase().includes(q);
      const techMatch = project.techStack?.some((t) => t.toLowerCase().includes(q)) ?? false;
      const featureMatch = project.features?.some((f) => f.toLowerCase().includes(q)) ?? false;

      return titleMatch || descMatch || catMatch || techMatch || featureMatch;
    });
  }, [selectedCategory, searchQuery]);

  // Handle Category Change (resets visible count)
  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setVisibleCount(INITIAL_PROJECT_COUNT);
  };

  // Handle Search Input Change (resets visible count)
  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setVisibleCount(INITIAL_PROJECT_COUNT);
  };

  // Clear Search
  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setVisibleCount(INITIAL_PROJECT_COUNT);
  };

  // Projects currently visible according to pagination
  const displayedProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;

  const handleLoadMore = () => {
    setVisibleCount(filteredProjects.length);
  };

  const handleOpenModal = (project, index) => {
    setActiveProject(project);
    setActiveProjectIndex(index);
  };

  const handleCloseModal = () => {
    setActiveProject(null);
  };

  return (
    <section className="editorial-section projects-section" id="projects">
      <div className="section-container">
        {/* Section Header */}
        <div className="editorial-section-header">
          <div className="section-tag-group">
            <span className="section-number">03</span>
            <span className="section-dash">/</span>
            <span className="section-label">PROJECTS</span>
          </div>
          <span className="section-handwritten">Verified Development Work</span>
          <h2 className="section-title">
            SELECTED WORK &amp; <span className="accent-text">INTELLIGENT SYSTEMS</span>.
          </h2>
        </div>

        {/* Controls Bar: Category Filters & Live Search */}
        <div className="projects-controls-bar">
          {/* Category Tabs */}
          <div className="category-filter-pills" role="tablist" aria-label="Project categories">
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => handleCategorySelect(category)}
                className={`category-pill ${selectedCategory === category ? "active" : ""}`}
              >
                <span>{category}</span>
                {category === "All" && (
                  <span className="category-count">{PROJECTS.length}</span>
                )}
                {category !== "All" && (
                  <span className="category-count">
                    {PROJECTS.filter((p) => p.category === category).length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="projects-search-wrapper">
            <Search size={16} className="search-icon" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search by title, technology, or feature..."
              className="search-input"
              aria-label="Search projects"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange("")}
                className="search-clear-btn"
                aria-label="Clear search input"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        {/* Results Counter / Meta */}
        <div className="projects-meta-row">
          <span className="results-count-text">
            Showing <strong>{displayedProjects.length}</strong> of <strong>{filteredProjects.length}</strong>{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
            {selectedCategory !== "All" && ` in ${selectedCategory}`}
            {searchQuery && ` matching "${searchQuery}"`}
          </span>

          {(selectedCategory !== "All" || searchQuery) && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="reset-filters-link"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="projects-empty-state">
            <Inbox size={42} className="empty-icon" aria-hidden="true" />
            <h3 className="empty-title">No projects found</h3>
            <p className="empty-description">
              No verified projects match your search for &ldquo;{searchQuery}&rdquo;{" "}
              {selectedCategory !== "All" && `in category ${selectedCategory}`}.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="empty-reset-btn"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          /* Projects Grid */
          <div className="projects-editorial-grid">
            {displayedProjects.map((project, index) => {
              const formattedIndex = index < 9 ? `0${index + 1}` : `${index + 1}`;

              return (
                <article
                  key={project.id}
                  className="editorial-project-card"
                  onClick={() => handleOpenModal(project, index)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleOpenModal(project, index);
                    }
                  }}
                  aria-label={`View details for ${project.title}`}
                >
                  <div className="project-card-inner">
                    {/* Top Row: Index, Category, Expand Icon */}
                    <div className="card-top-row">
                      <div className="card-tag-wrapper">
                        <span className="card-index">{formattedIndex}</span>
                        <span className="card-category-badge">{project.category}</span>
                      </div>
                      <span className="card-expand-hint" title="Open project details dialog">
                        <ExternalLink size={15} />
                      </span>
                    </div>

                    {/* Project Title & Description */}
                    <div className="card-content-block">
                      <h3 className="card-title">{project.title}</h3>
                      <p className="card-description">{project.description}</p>
                    </div>

                    {/* Tech Stack Chips */}
                    {project.techStack && (
                      <div className="card-tech-chips">
                        {project.techStack.map((tech) => (
                          <span key={tech} className="card-tech-chip">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Card Footer: GitHub Link or Private Request */}
                    <div
                      className="card-footer-row"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="card-github-link"
                          aria-label={`View ${project.title} on GitHub (opens in new tab)`}
                        >
                          <Code2 size={15} />
                          <span>View on GitHub</span>
                          <ArrowUpRight size={14} />
                        </a>
                      ) : (
                        <span className="card-private-badge">
                          Academic Architecture
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenModal(project, index);
                        }}
                        className="card-details-trigger"
                      >
                        Case Details &rarr;
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Load More Pagination Button */}
        {hasMore && (
          <div className="projects-pagination-wrapper">
            <button
              type="button"
              onClick={handleLoadMore}
              className="load-more-btn"
            >
              <span>View All Projects ({filteredProjects.length})</span>
              <ChevronDown size={17} />
            </button>
          </div>
        )}
      </div>

      {/* Detail Dialog Modal */}
      {activeProject && (
        <ProjectModal
          project={activeProject}
          projectIndex={activeProjectIndex}
          onClose={handleCloseModal}
        />
      )}
    </section>
  );
};

export default Projects;
