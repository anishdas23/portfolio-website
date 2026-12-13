import demoImage from "../assets/demo_image1.avif";

export default function ProjectCard({ number, title, subtitle, description, tags, highlights, url }) {
  return (
    <article className="project-card">
      <div className="project-preview">
        <img src={demoImage} alt={`${title} project preview`} />
        <span className="project-number">{number}</span>
      </div>
      <div className="project-details">
        <p className="project-subtitle">{subtitle}</p>
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="project-highlights">
          {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
        <ul className="tags">
          {tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <a className="project-link" href={url} target="_blank" rel="noreferrer">View project <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  );
}