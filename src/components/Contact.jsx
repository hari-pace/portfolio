import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Send } from "react-bootstrap-icons";

const INITIAL = {
  firstName: "",
  lastName:  "",
  email:     "",
  phone:     "",
  message:   "",
};

const Contact = () => {
  const [form, setForm]     = useState(INITIAL);
  const [status, setStatus] = useState(null); // null | "opened" | "error"
  const [errors, setErrors] = useState({});

  const update = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: false }));
    setStatus(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { firstName, lastName, email, phone, message } = form;
    const invalid = {
      firstName: !firstName.trim(),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
      message: !message.trim(),
    };
    setErrors(invalid);

    const firstInvalid = Object.keys(invalid).find((field) => invalid[field]);
    if (firstInvalid) {
      setStatus("error");
      e.currentTarget.elements[firstInvalid].focus();
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${firstName} ${lastName}`);
    const body = encodeURIComponent(
      `Name: ${firstName} ${lastName}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`
    );
    window.location.href = `mailto:haripacedev@gmail.com?subject=${subject}&body=${body}`;
    setStatus("opened");
  };

  return (
    <section className="contact-section" id="contact" aria-label="Contact">
      <Container>
        <Row className="align-items-center gx-4 gy-5">
          <Col md={5} className="d-none d-md-block">
            <div className="contact-img-wrap" data-reveal="left">
              <div className="contact-img-card" data-fx="tilt">
                <img
                  src="/img/hari3-720.jpg"
                  alt="Hari Pace"
                  width="720"
                  height="706"
                  loading="lazy"
                  className="contact-img"
                />
              </div>
            </div>
          </Col>

          <Col md={7}>
            <div>
              <h2 className="section-heading" data-reveal="heading">
                Get in Touch
              </h2>
              <p className="section-subtext" data-reveal="up">
                Have a project in mind or just want to say hello? Drop me a line.
              </p>

              <div data-reveal="up">
              <form
                className="contact-form"
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact form"
              >
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First name *</label>
                    <input
                      id="firstName"
                      aria-invalid={errors.firstName || undefined}
                      type="text"
                      value={form.firstName}
                      placeholder="Jane"
                      required
                      autoComplete="given-name"
                      onChange={(e) => update("firstName", e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">Last name</label>
                    <input
                      id="lastName"
                      type="text"
                      value={form.lastName}
                      placeholder="Doe"
                      autoComplete="family-name"
                      onChange={(e) => update("lastName", e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email address *</label>
                    <input
                      id="email"
                      aria-invalid={errors.email || undefined}
                      type="email"
                      value={form.email}
                      placeholder="jane@example.com"
                      required
                      autoComplete="email"
                      onChange={(e) => update("email", e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone (optional)</label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      placeholder="+49 123 456 789"
                      autoComplete="tel"
                      onChange={(e) => update("phone", e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                      aria-invalid={errors.message || undefined}
                    rows={5}
                    value={form.message}
                    placeholder="Your message..."
                    required
                    onChange={(e) => update("message", e.target.value)}
                  />
                </div>

                {status === "opened" && (
                  <p className="form-status success" role="status">
                    Your email app should open with the message ready. Press send
                    there, or write to haripacedev@gmail.com directly.
                  </p>
                )}
                {status === "error" && (
                  <p className="form-status error" role="alert">
                    Please add your first name, a valid email address and a message.
                  </p>
                )}

                <button type="submit" className="btn-primary btn-send" data-fx="magnet">
                  Send Message <Send size={16} aria-hidden="true" />
                </button>
              </form>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contact;
