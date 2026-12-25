import { siteConfig } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function About() {
  const { about, mainTagline, secondaryTagline, philosophy } = siteConfig;

  return (
    <section id="about" className="section section--alt" aria-labelledby="about-heading">
      <div className="container">
        <Reveal>
          <header className="section-header">
            <p className="section-eyebrow">About</p>
            <h2 id="about-heading" className="section-title">
              Focused on learning, discipline, and building practical products.
            </h2>
          </header>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-story" delay={60}>
            <p className="about-story__lead">{about.intro}</p>

            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <blockquote className="about-tagline">
              <strong>{mainTagline}</strong>
              <span>{secondaryTagline}</span>
            </blockquote>
          </Reveal>

          <Reveal className="about-sidebar" delay={140}>
            <div className="meta-table" aria-label="Developer overview">
              {about.highlights.map((item) => (
                <div key={item.label} className="meta-table__row">
                  <span className="meta-table__label">{item.label}</span>
                  <span className="meta-table__value">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="philosophy-card">
              <p className="philosophy-card__eyebrow">Professional Philosophy</p>
              <h3 className="philosophy-card__heading">{philosophy}</h3>
              <ul className="philosophy-list">
                {about.pillars.map((pillar) => (
                  <li key={pillar.label}>
                    <strong>{pillar.label}:</strong> {pillar.description}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
