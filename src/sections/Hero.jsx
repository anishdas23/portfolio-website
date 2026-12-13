import { profile } from "../data/portfolio.js";
import profileImage from "../assets/profile_image.jpeg";

export default function Hero() {
  return (
    <header id="top" className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><span /> Available for opportunities</p>
        <h1>Building solutions.<br /><em>Shipping ideas.</em></h1>
        <p className="hero-intro">{profile.intro}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
          <a className="button button-secondary" href={`mailto:${profile.email}`}>Let&apos;s talk</a>
        </div>
        <dl className="hero-stats" aria-label="Professional highlights">
          <div><dt>2</dt><dd>Full-stack projects</dd></div>
          <div><dt>85%</dt><dd>ML model accuracy</dd></div>
          <div><dt>8.44</dt><dd>MCA CGPA</dd></div>
        </dl>
      </div>

      <div className="hero-visual" aria-label={`Portrait of ${profile.name}`}>
        <div className="portrait-frame">
          <img src={profileImage} alt={profile.name} />
          <div className="portrait-status">
            <span className="status-dot" />
            <div><small>Based in</small><strong>Bengaluru, India</strong></div>
          </div>
        </div>
        <div className="role-chip"><span>01</span>{profile.shortRole}</div>
      </div>
    </header>
  );
}