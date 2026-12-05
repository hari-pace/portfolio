import { Container } from "react-bootstrap";
import { FRONTEND, BACKEND, DATABASES, brandVars } from "../data/skills";

const SkillGroup = ({ label, skills }) => (
  <div className="skills-category">
    <h3 className="skills-category-label" data-reveal="line">{label}</h3>
    <div className="skills-grid">
      {skills.map((skill, i) => (
        <div
          key={skill.name}
          className="skill-slot"
          data-reveal="pop"
          style={{ ...brandVars(skill), "--d": `${i * 55}ms` }}
        >
          <div className="skill-chip" data-fx="spot">
            <span className="brand-icon" aria-hidden="true" />
            <span>{skill.name}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Skills = () => {
  return (
    <section className="skills-section" id="skills" aria-label="Skills">
      <Container>
        <div>
          <h2 className="section-heading" data-reveal="heading">Skills</h2>
          <p className="section-subtext" data-reveal="up">
            Through a mix of school-based learning during my 17-week course at
            WBS Coding School, along with lots of self-learning, I have built
            the following technical skill set.
          </p>
        </div>

        <div>
          <SkillGroup label="Frontend"  skills={FRONTEND}  />
          <SkillGroup label="Backend"   skills={BACKEND}   />
          <SkillGroup label="Databases" skills={DATABASES} />
        </div>
      </Container>
    </section>
  );
};

export default Skills;
