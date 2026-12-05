import { Container } from "react-bootstrap";
import { Github, Linkedin } from "react-bootstrap-icons";
import Logo from "../assets/img/hari1.jpg";

const Footer = () => (
  <footer className="site-footer">
    <Container>
      <div className="footer-inner">
        <button
          className="btn-reset"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <img src={Logo} alt="Hari Pace" className="footer-logo" />
        </button>

        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Hari Pace. All rights reserved.
        </p>

        <div className="footer-social">
          <a
            href="https://github.com/hari-pace"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn"
            data-fx="magnet"
            aria-label="GitHub profile"
          >
            <Github size={18} aria-hidden="true" />
          </a>
          <a
            href="https://linkedin.com/in/hari-pace"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn"
            data-fx="magnet"
            aria-label="LinkedIn profile"
          >
            <Linkedin size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </Container>
  </footer>
);

export default Footer;
