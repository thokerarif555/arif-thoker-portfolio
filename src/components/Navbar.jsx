import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`navbar ${scrolled || menuOpen ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a
            id="nav-brand-logo"
            href="#home"
            className="navbar__brand"
            aria-label={`${siteConfig.brandName} — Home`}
            onClick={handleNavClick}
          >
            <span className="navbar__mark" aria-hidden="true">
              AT
            </span>
            <span>{siteConfig.brandName}</span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="navbar__links">
              {siteConfig.navLinks.map((link) => {
                const sectionId = link.href.slice(1);
                const isActive = activeSection === sectionId;
                return (
                  <li key={link.href}>
                    <a
                      id={`nav-link-${sectionId}`}
                      href={link.href}
                      className={`navbar__link ${isActive ? 'is-active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            id="mobile-menu-toggle"
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <div
        id="mobile-nav-drawer"
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul className="mobile-menu__list">
          {siteConfig.navLinks.map((link) => {
            const sectionId = link.href.slice(1);
            const isActive = activeSection === sectionId;
            return (
              <li key={link.href}>
                <a
                  id={`mobile-nav-${sectionId}`}
                  href={link.href}
                  className={`mobile-menu__link ${isActive ? 'is-active' : ''}`}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={handleNavClick}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={18} />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mobile-menu__footer">
          <p className="mobile-menu__meta">{siteConfig.philosophy}</p>
          <a
            href="#contact"
            className="btn btn-primary btn-full"
            tabIndex={menuOpen ? 0 : -1}
            onClick={handleNavClick}
          >
            Let&apos;s Work Together
          </a>
        </div>
      </div>
    </>
  );
}
