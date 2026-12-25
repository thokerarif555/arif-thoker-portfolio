import { useMemo, useState } from 'react';
import { ArrowUpRight, Download, ExternalLink } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { projectFilters, projects } from '../data/projects';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((project) => project.filterCategories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section id="projects" className="section section--alt" aria-labelledby="projects-heading">
      <div className="container">
        <Reveal>
          <header className="section-header">
            <p className="section-eyebrow">Selected Work</p>
            <h2 id="projects-heading" className="section-title">
              Projects and concepts built with practical intent.
            </h2>
            <p className="section-description">
              A transparent showcase of active projects and in-development concepts. External links
              and download buttons are shown only when verified URLs are configured.
            </p>
          </header>
        </Reveal>

        <Reveal delay={60}>
          <div className="projects-toolbar">
            <div className="filter-group" role="tablist" aria-label="Filter projects by category">
              {projectFilters.map((filter) => {
                const isActive = activeFilter === filter;
                const filterId = filter.toLowerCase().replace(/\s+/g, '-');
                return (
                  <button
                    key={filter}
                    id={`project-filter-${filterId}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`filter-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveFilter(filter)}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
            <p className="projects-count" aria-live="polite">
              Showing {filteredProjects.length} of {projects.length}
            </p>
          </div>
        </Reveal>

        <div className="projects-grid">
          {filteredProjects.length === 0 ? (
            <div className="project-empty">No projects found in this category yet.</div>
          ) : (
            filteredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 50}>
                <article className="project-card" id={`project-card-${project.id}`}>
                  <div
                    className="project-card__media"
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    aria-label={`View details for ${project.name}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="project-card__image"
                      loading="lazy"
                    />
                  </div>

                  <div className="project-card__body">
                    <div className="project-card__meta">
                      <span className="project-card__category">
                        {project.index} · {project.category}
                      </span>
                      <span className={`status-label status-label--${project.statusType}`}>
                        {project.status}
                      </span>
                    </div>

                    <h3 className="project-card__title">{project.name}</h3>
                    <p className="project-card__summary">{project.summary}</p>

                    <div className="tech-tags" aria-label="Technologies">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-card__footer">
                      <button
                        id={`project-details-${project.id}`}
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => setSelectedProject(project)}
                      >
                        <span>View Details</span>
                        <ArrowUpRight size={14} />
                      </button>

                      <div className="project-card__links">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary btn-sm"
                          >
                            <span>Live Demo</span>
                            <ExternalLink size={13} />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary btn-sm"
                          >
                            <GithubIcon size={13} />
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
                            <Download size={13} />
                            <span>APK</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))
          )}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
