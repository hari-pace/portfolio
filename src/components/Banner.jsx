import { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { ArrowRightCircle, CodeSlash, GeoAlt } from "react-bootstrap-icons";

const ROLE = "Full-Stack Web Developer";

const Banner = () => {
  const [reducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [typed, setTyped] = useState(0);
  const isTyping = !reducedMotion && typed < ROLE.length;

  // Type the role once, then stop (under 5 seconds in total)
  useEffect(() => {
    if (!isTyping) return;
    const timeout = setTimeout(() => setTyped((n) => n + 1), 100);
    return () => clearTimeout(timeout);
  }, [isTyping, typed]);

  return (
    <section className="banner" id="home" aria-label="Introduction">
      <div className="banner-bg" aria-hidden="true" />
      <Container className="banner-content">
        <Row className="align-items-center gx-4 gy-5">
          <Col xs={12} md={6} xl={7}>
            <div className="banner-text-col">
              <h1 className="banner-name">
                Hi, I&rsquo;m{" "}
                <span className="accent">Hari</span>
              </h1>

              <p className="visually-hidden">{ROLE}</p>
              <p className="banner-role" aria-hidden="true">
                {isTyping ? ROLE.slice(0, typed) : ROLE}
                {isTyping && <span className="cursor" />}
              </p>

              <div className="banner-tags">
                <span className="banner-tag">
                  <CodeSlash aria-hidden="true" /> Full-Stack Web Developer
                </span>
                <span className="banner-tag">
                  <GeoAlt aria-hidden="true" /> Munich, DE
                </span>
              </div>

              <p className="banner-bio">
                Since leaving the UK for Munich in 2019, I completed a
                career change in order to professionally pursue a passion of
                mine &ndash; web development. If you want to know more, feel
                free to connect via LinkedIn.
              </p>

              <a
                href="https://linkedin.com/in/hari-pace"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Find me on LinkedIn{" "}
                <ArrowRightCircle size={18} aria-hidden="true" />
              </a>
            </div>
          </Col>

          <Col xs={12} md={6} xl={5} className="banner-img-col">
            <div className="banner-avatar">
              <img
                src="/img/hari3-720.jpg"
                srcSet="/img/hari3-480.jpg 480w, /img/hari3-720.jpg 720w"
                sizes="(max-width: 767.98px) 220px, 340px"
                width="720"
                height="706"
                // React 18.2 only passes the lowercase attribute through
                // eslint-disable-next-line react/no-unknown-property
                fetchpriority="high"
                alt="Portrait of Hari Pace"
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Banner;
