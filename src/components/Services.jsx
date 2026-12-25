import {
  AppWindow,
  Globe,
  PanelTop,
  RefreshCw,
  Smartphone,
  UserSquare2,
  Workflow,
} from 'lucide-react';
import { services } from '../data/services';
import { Reveal } from './Reveal';

const serviceIconMap = {
  Globe,
  UserSquare2,
  PanelTop,
  Smartphone,
  AppWindow,
  RefreshCw,
  Workflow,
};

export function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-heading">
      <div className="container">
        <Reveal>
          <header className="section-header">
            <p className="section-eyebrow">Services</p>
            <h2 id="services-heading" className="section-title">
              Practical development services for individuals and businesses.
            </h2>
            <p className="section-description">
              Clear, achievable solutions aligned with my current web and application development
              capabilities — focused on performance, usability, and clean presentation.
            </p>
          </header>
        </Reveal>

        <div className="services-grid">
          {services.map((service, idx) => {
            const Icon = serviceIconMap[service.icon] || Globe;
            return (
              <Reveal key={service.id} delay={idx * 45}>
                <article className="service-card">
                  <div className="service-card__top">
                    <div className="service-card__icon" aria-hidden="true">
                      <Icon size={18} />
                    </div>
                    <span className="service-card__index">{service.index}</span>
                  </div>
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__desc">{service.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
