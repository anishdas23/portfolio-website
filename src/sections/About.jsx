import Section from "../components/Section.jsx";
import { profile, skillGroups, experience, education, achievements } from "../data/portfolio.js";

export default function About() {
  return (
    <>
      <Section id="about" eyebrow="Profile" title="Code, curiosity and continuous growth.">
        <div className="about-grid">
          <div className="about-copy">
            <p className="lead">{profile.about}</p>
            <p>I enjoy work that sits at the intersection of reliable software and human needs. From REST APIs and database design to responsive React interfaces, I focus on building features that are useful, maintainable and clear.</p>
          </div>
          <div className="skill-grid">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.label}>
                <h3>{group.label}</h3>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="experience" eyebrow="Journey" title="Experience & education.">
        <div className="timeline-layout">
          <div className="timeline-column">
            <p className="timeline-label">Experience</p>
            {experience.map((item) => (
              <article className="timeline-item" key={item.role}>
                <div className="timeline-marker" />
                <p className="timeline-date">{item.date}</p>
                <h3>{item.role}</h3>
                <p className="timeline-company">{item.company} · {item.detail}</p>
                <p className="timeline-location">{item.location}</p>
                <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </article>
            ))}
          </div>
          <div className="education-column">
            <p className="timeline-label">Education</p>
            {education.map((item) => (
              <article className="education-item" key={item.degree}>
                <p className="timeline-date">{item.date}</p>
                <h3>{item.degree}</h3>
                <p>{item.institute}</p>
                <strong>{item.score}</strong>
              </article>
            ))}
            <div className="achievement-list">
              <p className="timeline-label">Achievements</p>
              {achievements.map((item) => (
                <article key={item.label}><span>✦</span><div><strong>{item.label}</strong><p>{item.detail}</p></div></article>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}