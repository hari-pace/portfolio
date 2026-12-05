import { useState, useEffect, useRef } from "react";
import { Container } from "react-bootstrap";
import { Sun, Moon, Github, Linkedin } from "react-bootstrap-icons";
import { useTheme } from "../hooks/useTheme";
import Logo from "../assets/img/hari1.jpg";

const SECTIONS = ["home", "skills", "projects", "contact"];

const NavBar = () => {
  const [activeLink, setActiveLink] = useState("home");
  const [scrolled, setScrolled]     = useState(false);
  const [menuOpen, setMenuOpen]      = useState(false);
  const [theme, toggleTheme]         = useTheme();
  const toggleRef = useRef(null);
  const linksRef  = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    linksRef.current?.querySelector("a")?.focus();
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Close the menu once keyboard focus moves out of the navigation
  const handleBlur = (e) => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) {
      setMenuOpen(false);
    }
  };

  const handleNavClick = (section) => {
    setActiveLink(section);
    setMenuOpen(false);
  };

  return (
    <header>
      <nav
        className={`site-nav${scrolled ? " scrolled" : ""}${menuOpen ? " menu-open" : ""}`}
        aria-label="Main navigation"
        onBlur={handleBlur}
      >
        <Container className="nav-inner">
          {/* Logo */}
          <button
            className="btn-reset"
            aria-label="Scroll to top"
            onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); setActiveLink("home"); }}
          >
            <img src={Logo} alt="Hari Pace" className="nav-logo" />
          </button>

          {/* Desktop nav links */}
          <ul ref={linksRef} id="nav-links" className={`nav-links${menuOpen ? " open" : ""}`} role="list">
            {SECTIONS.map((s) => (
              <li key={s}>
                <a
                  href={`#${s}`}
                  className={`nav-link${activeLink === s ? " active" : ""}`}
                  aria-current={activeLink === s ? "location" : undefined}
                  onClick={() => handleNavClick(s)}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </a>
              </li>
            ))}
          </ul>

          {/* Social icons */}
          <div className="nav-actions">
            <a
              href="https://github.com/hari-pace"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label="Visit Hari's GitHub profile"
            >
              <Github size={18} aria-hidden="true" />
            </a>
            <a
              href="https://linkedin.com/in/hari-pace"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
              aria-label="Visit Hari's LinkedIn profile"
            >
              <Linkedin size={18} aria-hidden="true" />
            </a>

            {/* Theme toggle */}
            <button
              className="theme-toggle"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              onClick={toggleTheme}
            >
              {theme === "dark"
                ? <Sun size={17} aria-hidden="true" />
                : <Moon size={17} aria-hidden="true" />}
            </button>

          {/* Hamburger */}
            <button
              ref={toggleRef}
              className="nav-toggle"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="nav-links"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </Container>
      </nav>
    </header>
  );
};

export default NavBar;

