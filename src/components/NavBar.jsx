import { useState, useEffect, useLayoutEffect, useRef } from "react";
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
  const progressRef = useRef(null);
  const [hovered, setHovered] = useState(null);
  const [pill, setPill]       = useState(null);

  // Slide the highlight pill to the hovered link, or back to the active one
  useLayoutEffect(() => {
    const measure = () => {
      const link = linksRef.current?.querySelector(`a[href="#${hovered ?? activeLink}"]`);
      if (link) setPill({ x: link.parentElement.offsetLeft, w: link.offsetWidth });
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [hovered, activeLink]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    onScroll();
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
          <ul ref={linksRef} id="nav-links" className={`nav-links${menuOpen ? " open" : ""}`} role="list" onPointerLeave={() => setHovered(null)}>
            {pill && (
              <li
                className="nav-pill"
                aria-hidden="true"
                style={{ width: pill.w, transform: `translateX(${pill.x}px)` }}
              />
            )}
            {SECTIONS.map((s) => (
              <li key={s} onPointerEnter={() => setHovered(s)}>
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
            data-fx="magnet"
              aria-label="Visit Hari's GitHub profile"
            >
              <Github size={18} aria-hidden="true" />
            </a>
            <a
              href="https://linkedin.com/in/hari-pace"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            data-fx="magnet"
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
              <span key={theme} className="theme-icon">
                {theme === "dark"
                  ? <Sun size={17} aria-hidden="true" />
                  : <Moon size={17} aria-hidden="true" />}
              </span>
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
        <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      </nav>
    </header>
  );
};

export default NavBar;

