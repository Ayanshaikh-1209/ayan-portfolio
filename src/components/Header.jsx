import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X, Activity } from "lucide-react";
import { SOCIALS } from "../config";
import { useMotion } from "../context/MotionContext";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { enabled, toggle } = useMotion();

  // Handle scroll state for navbar border/elevation
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  // Lock body scroll when mobile menu is active
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className={`editorial-header ${scrolled ? "scrolled" : ""}`}>
      <div className="header-container">
        {/* Brand Mark with Anton typography */}
        <a href="#home" className="brand-mark" aria-label="Ayan Shaikh Home">
          <span className="brand-letters">AS</span>
          <span className="brand-dot">.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        {/* Header Right Actions */}
        <div className="header-actions">
          {/* Unified Swarm Motion Toggle */}
          <button
            type="button"
            onClick={toggle}
            className={`motion-toggle-btn ${enabled ? "active" : "disabled"}`}
            aria-pressed={enabled}
            title={enabled ? "Turn Swarmline OFF" : "Turn Swarmline ON"}
            aria-label={enabled ? "Turn Swarmline OFF" : "Turn Swarmline ON"}
          >
            <span className="motion-indicator" aria-hidden="true" />
            <Activity size={14} className="motion-icon" aria-hidden="true" />
            <span className="motion-text">
              SWARM <strong>{enabled ? "ON" : "OFF"}</strong>
            </span>
          </button>

          {/* Verified GitHub Link */}
          <a
            href={SOCIALS.github}
            target="_blank"
            rel="noreferrer noopener"
            className="github-nav-btn"
            aria-label="Ayan Shaikh GitHub Profile (opens in new tab)"
          >
            <span>GitHub</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="mobile-menu-btn"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer & Backdrop */}
      {mobileOpen && (
        <div
          className="mobile-backdrop"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      <aside
        className={`mobile-drawer ${mobileOpen ? "open" : ""}`}
        aria-hidden={!mobileOpen}
        aria-label="Mobile Navigation"
      >
        <div className="drawer-header">
          <span className="drawer-title">MENU</span>
          <button
            type="button"
            onClick={closeMenu}
            className="drawer-close-btn"
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="mobile-nav-links">
          {navItems.map((item, idx) => (
            <a
              key={item.label}
              href={item.href}
              onClick={closeMenu}
              className="mobile-nav-link"
            >
              <span className="nav-index">0{idx + 1}</span>
              <span className="nav-text">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="drawer-footer">
          <button
            type="button"
            onClick={toggle}
            className={`drawer-motion-btn ${enabled ? "active" : "disabled"}`}
            aria-pressed={enabled}
          >
            <span className="motion-indicator" aria-hidden="true" />
            <span>Swarm Effect: {enabled ? "ON" : "OFF"}</span>
          </button>

          <a
            href={SOCIALS.github}
            target="_blank"
            rel="noreferrer noopener"
            onClick={closeMenu}
            className="drawer-github-btn"
          >
            <span>GitHub Profile</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </aside>
    </header>
  );
};

export default Header;
