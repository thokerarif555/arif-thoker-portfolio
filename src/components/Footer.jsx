import { Mail } from 'lucide-react';
import { GithubIcon, InstagramIcon } from './SocialIcons';
import { siteConfig } from '../data/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();
  const { social, navLinks, footer } = siteConfig;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <p className="footer__brand">{siteConfig.brandName}</p>
            <p className="footer__tagline">{footer.tagline}</p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="footer__nav">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {siteConfig.fullName}. All rights reserved.
          </p>

          <div className="footer__socials" aria-label="Footer social links">
            <a
              href={social.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-link"
              aria-label="GitHub"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href={social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-link"
              aria-label="Instagram"
            >
              <InstagramIcon size={16} />
            </a>
            <a
              href={`mailto:${social.email}`}
              className="icon-link"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
