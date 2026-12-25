import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { WhyWorkWithMe } from './components/WhyWorkWithMe';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { NotFound } from './components/NotFound';

const sectionIds = ['home', 'about', 'skills', 'projects', 'services', 'why-me', 'contact'];

function isUnknownPath() {
  const path = window.location.pathname;
  return (
    path !== '/' &&
    path !== '/index.html' &&
    !path.endsWith('/') &&
    !path.endsWith('/index.html')
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showNotFound, setShowNotFound] = useState(isUnknownPath);

  useEffect(() => {
    const onPopState = () => setShowNotFound(isUnknownPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (showNotFound) return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id === 'why-me' ? 'services' : id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 40) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showNotFound]);

  const handleGoHome = () => {
    window.history.pushState({}, '', './');
    setShowNotFound(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (showNotFound) {
    return <NotFound onGoHome={handleGoHome} />;
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <WhyWorkWithMe />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
