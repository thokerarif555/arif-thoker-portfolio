import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { GithubIcon, InstagramIcon } from './SocialIcons';
import { siteConfig } from '../data/siteConfig';

export function Hero() {
  const { hero, availability, social, profileImage, profileImageAlt } = siteConfig;

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero__ambient" aria-hidden="true" />

      <div className="container">
        <div className="hero__grid">
          <div className="hero__content">
            <p className="hero__brand">{siteConfig.brandName}</p>

            <h1 className="hero__title">
              <span>{hero.headlineLine1}</span>
              <span className="hero__title-muted">{hero.headlineLine2}</span>
            </h1>

            <p className="hero__support">{hero.supportingText}</p>

            <div className="hero__actions">
              <a
                id="hero-cta-explore"
                href={hero.primaryCta.href}
                className="btn btn-primary"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight size={16} />
              </a>
              <a
                id="hero-cta-contact"
                href={hero.secondaryCta.href}
                className="btn btn-secondary"
              >
                {hero.secondaryCta.label}
              </a>
            </div>

            <div className="hero__meta-bar">
              <div className="hero__socials" aria-label="Social links">
                <a
                  id="hero-social-github"
                  href={social.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-link"
                  aria-label="GitHub profile"
                  title="GitHub"
                >
                  <GithubIcon size={17} />
                </a>
                <a
                  id="hero-social-instagram"
                  href={social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-link"
                  aria-label="Instagram profile"
                  title="Instagram"
                >
                  <InstagramIcon size={17} />
                </a>
                <a
                  id="hero-social-email"
                  href={`mailto:${social.email}`}
                  className="icon-link"
                  aria-label="Send email to Arif Thoker"
                  title={social.email}
                >
                  <Mail size={17} />
                </a>
              </div>

              {availability.enabled && (
                <div className="availability" role="status" aria-live="polite">
                  <span
                    className={`availability__dot availability__dot--${availability.status}`}
                    aria-hidden="true"
                  />
                  <span>{availability.label}</span>
                </div>
              )}

              <div className="hero__location">
                <MapPin size={14} aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </div>
            </div>
          </div>

          <aside className="hero-visual" aria-label="Developer profile card">
            <div className="hero-visual__header">
              <div className="hero-visual__dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="hero-visual__filename">
                {profileImage ? 'profile.jpg' : 'developer.config.js'}
              </span>
            </div>

            {profileImage ? (
              <img
                src={profileImage}
                alt={profileImageAlt}
                className="hero-visual__profile"
                loading="eager"
              />
            ) : (
              <div className="hero-visual__body" aria-hidden="true">
                <span className="code-line">
                  <span className="code-muted">const</span>{' '}
                  <span className="code-key">developer</span>{' '}
                  <span className="code-muted">=</span> {'{'}
                </span>
                <span className="code-line">
                  {'  '}
                  <span className="code-key">name</span>:{' '}
                  <span className="code-str">&apos;{siteConfig.fullName}&apos;</span>,
                </span>
                <span className="code-line">
                  {'  '}
                  <span className="code-key">role</span>:{' '}
                  <span className="code-str">&apos;Web &amp; App Developer&apos;</span>,
                </span>
                <span className="code-line">
                  {'  '}
                  <span className="code-key">base</span>:{' '}
                  <span className="code-str">&apos;Jammu &amp; Kashmir, IN&apos;</span>,
                </span>
                <span className="code-line">
                  {'  '}
                  <span className="code-key">stack</span>: [
                  <span className="code-str">&apos;React&apos;</span>,{' '}
                  <span className="code-str">&apos;JS&apos;</span>,{' '}
                  <span className="code-str">&apos;Firebase&apos;</span>],
                </span>
                <span className="code-line">
                  {'  '}
                  <span className="code-key">focus</span>:{' '}
                  <span className="code-str">&apos;Practical Products&apos;</span>,
                </span>
                <span className="code-line">
                  {'  '}
                  <span className="code-key">philosophy</span>:{' '}
                  <span className="code-str">&apos;Focus. Discipline. Execution.&apos;</span>,
                </span>
                <span className="code-line">{'}'};</span>
              </div>
            )}

            <div className="hero-visual__footer">
              <span>{siteConfig.philosophy}</span>
              <span>J&amp;K · IN</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
