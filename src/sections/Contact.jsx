import Section from "../components/Section.jsx";
import { profile } from "../data/portfolio.js";

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Start a conversation" title="Have an opportunity in mind?">
      <div className="contact-panel">
        <div>
          <p>I&apos;m open to entry-level software development roles and meaningful collaborations. Let&apos;s build something useful.</p>
          <a className="contact-email" href={`mailto:${profile.email}`}><span>Mail me</span>{profile.email}<b aria-hidden="true">↗</b></a>
        </div>
        <div className="contact-links">
          {profile.links.map((link) => (
            <a key={link.label} href={link.url} target="_blank" rel="noreferrer">
              {link.label}<span aria-hidden="true">↗</span>
            </a>
          ))}
          <a href={`tel:${profile.phone.replaceAll(" ", "")}`}>Phone<span>{profile.phone}</span></a>
        </div>
      </div>
    </Section>
  );
}