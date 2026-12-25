import { useEffect, useRef } from 'react';
import { Check, Download, ExternalLink, X } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasLinks = Boolean(project.liveUrl || project.githubUrl || project.apkUrl);

  return (
    <div
      id="project-modal-backdrop"
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeRef}
          id="project-modal-close"
          type="button"
          className="modal__close"
          aria-label="Close project details"
          onClick={onClose}
        >
          <X size={18} />
        </button>

        <div className="modal__image-wrap">
          <img src={project.image} alt={project.imageAlt} className="modal__image" />
        </div>

        <div className="modal__content">
          <div>
            <div className="project-card__meta" style={{ marginBottom: '12px' }}>
              <span className="project-card__category">
                {project.index} · {project.category}
              </span>
              <span
                className={`status-label status-label--${project.statusType}`}
              >
                {project.status}
              </span>
            </div>
            <h3 id="project-modal-title" className="modal__title">
              {project.name}
            </h3>
          </div>

          <p className="modal__description">{project.description}</p>

          {project.highlights && project.highlights.length > 0 && (
            <div>
              <p className="modal__section-label">
                {project.plannedTitle || 'Key Highlights'}
              </p>
              <ul className="modal__list">
                {project.highlights.map((item) => (
                  <li key={item}>
                    <Check size={15} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <p className="modal__section-label">Technology &amp; Focus Areas</p>
            <div className="tech-tags">
              {project.techStack.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {!hasLinks && (
            <div className="modal__notice">
              {project.statusType === 'concept'
                ? 'This project is currently a concept / in development. Live demo and repository links will be published here once a working release is ready.'
                : 'Public live demo, source repository, or APK download links have not been attached yet and can be enabled directly from src/data/projects.js.'}
            </div>
          )}

          <div className="modal__actions">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <span>Live Demo</span>
                <ExternalLink size={14} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <GithubIcon size={14} />
                <span>GitHub</span>
              </a>
            )}
            {project.apkUrl && (
              <a
                href={project.apkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <Download size={14} />
                <span>Download APK{project.version ? ` v${project.version}` : ''}</span>
              </a>
            )}
            <a
              href="#contact"
              className="btn btn-secondary btn-sm"
              onClick={onClose}
            >
              Discuss a similar project
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
