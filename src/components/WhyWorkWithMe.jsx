import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { whyWorkWithMe } from '../data/services';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function WhyWorkWithMe() {
  const { offer } = siteConfig;

  return (
    <section
      id="why-me"
      className="section section--alt"
      aria-labelledby="why-me-heading"
    >
      <div className="container">
        <Reveal>
          <header className="section-header">
            <p className="section-eyebrow">Why Work With Me</p>
            <h2 id="why-me-heading" className="section-title">
              Straightforward process, practical execution, and direct support.
            </h2>
          </header>
        </Reveal>

        <Reveal delay={60}>
          <div className="why-grid">
            {whyWorkWithMe.map((item) => (
              <div key={item.id} className="why-item">
                <CheckCircle2 size={18} className="why-item__icon" aria-hidden="true" />
                <h3 className="why-item__title">{item.title}</h3>
                <p className="why-item__desc">{item.description}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="offer-banner">
            <div>
              <p className="offer-banner__label">Included Service Offer</p>
              <h3 className="offer-banner__title">{offer.title}</h3>
              <p className="offer-banner__note">{offer.disclaimer}</p>
            </div>
            <a id="offer-cta-contact" href="#contact" className="btn btn-primary">
              <span>Start a Project</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
