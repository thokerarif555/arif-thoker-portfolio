import { useMemo, useState } from 'react';
import { Code2, Database, Layout, Sparkles, Wrench } from 'lucide-react';
import { skillCategories, skillStages } from '../data/skills';
import { Reveal } from './Reveal';

const iconMap = {
  Layout,
  Database,
  Code2,
  Wrench,
  Sparkles,
};

const stageLabelMap = {
  current: 'Current',
  learning: 'Learning',
  future: 'Future',
};

export function Skills() {
  const [selectedStage, setSelectedStage] = useState('all');

  const stageCounts = useMemo(() => {
    const counts = { current: 0, learning: 0, future: 0 };
    skillCategories.forEach((cat) => {
      cat.items.forEach((item) => {
        if (counts[item.stage] !== undefined) {
          counts[item.stage] += 1;
        }
      });
    });
    return counts;
  }, []);

  const handleStageToggle = (stageId) => {
    setSelectedStage((prev) => (prev === stageId ? 'all' : stageId));
  };

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <Reveal>
          <header className="section-header">
            <p className="section-eyebrow">Technical Skills</p>
            <h2 id="skills-heading" className="section-title">
              Skills organized honestly by where I am today and where I am headed.
            </h2>
            <p className="section-description">
              No inflated percentages — just a clear view of the tools I currently build with,
              what I am actively learning, and the languages planned next. Click any stage below
              to highlight it across categories.
            </p>
          </header>
        </Reveal>

        <Reveal delay={60}>
          <div className="skills-legend" role="group" aria-label="Filter skills by learning stage">
            {skillStages.map((stage) => {
              const isActive = selectedStage === stage.id;
              return (
                <button
                  key={stage.id}
                  id={`skill-stage-${stage.id}`}
                  type="button"
                  className={`stage-filter-btn ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => handleStageToggle(stage.id)}
                >
                  <div className="stage-filter-btn__head">
                    <span className="stage-filter-btn__title">
                      <span
                        className={`stage-dot stage-dot--${stage.id}`}
                        aria-hidden="true"
                      />
                      {stage.label}
                    </span>
                    <span className="stage-filter-btn__count">{stageCounts[stage.id]}</span>
                  </div>
                  <p className="stage-filter-btn__desc">{stage.description}</p>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="skills-grid">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.icon] || Code2;
            return (
              <Reveal key={category.id} delay={idx * 50}>
                <article className="skill-card">
                  <div className="skill-card__header">
                    <div>
                      <h3 className="skill-card__title">{category.title}</h3>
                      <p className="skill-card__summary">{category.summary}</p>
                    </div>
                    <div className="skill-card__icon" aria-hidden="true">
                      <Icon size={18} />
                    </div>
                  </div>

                  <ul className="skill-list">
                    {category.items.map((item) => {
                      const dimmed = selectedStage !== 'all' && item.stage !== selectedStage;
                      return (
                        <li
                          key={`${category.id}-${item.name}`}
                          className={`skill-list__item ${dimmed ? 'is-dimmed' : ''}`}
                        >
                          <span>{item.name}</span>
                          <span className={`skill-stage-tag skill-stage-tag--${item.stage}`}>
                            {stageLabelMap[item.stage]}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
