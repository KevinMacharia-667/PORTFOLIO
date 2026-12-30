import { useState } from 'react';
import styles from './Projects.module.css';

export function Projects({ data, sectionClassName, railClassName, bodyClassName }) {
  const [openId, setOpenId] = useState(null);

  const toggleRow = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="projects"
      className={sectionClassName}
      aria-labelledby="projects-heading"
    >
      <div className={railClassName}>
        <p className={styles.index}>{data.indexLabel}</p>
        <h2 id="projects-heading" className={styles.heading}>
          {data.heading}
        </h2>
      </div>

      <div className={bodyClassName}>
        <ul className={styles.list}>
          {data.items.map((project) => {
            const isOpen = openId === project.id;
            const panelId = `project-panel-${project.id}`;
            const hasRepo = project.repoUrl && project.repoUrl !== 'TODO';
            const hasLive = project.liveUrl && project.liveUrl !== 'TODO';

            return (
              <li
                key={project.id}
                className={styles.row}
                data-open={isOpen ? 'true' : 'false'}
              >
                <button
                  type="button"
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleRow(project.id)}
                >
                  <span className={styles.number}>{project.number}</span>
                  <span className={styles.title}>{project.title}</span>
                  <span className={styles.meta}>
                    <span>{project.category}</span>
                    <span className={styles.indicator} aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </span>
                </button>

                <div id={panelId} className={styles.detailsWrapper}>
                  <div className={styles.detailsInner}>
                    <div className={styles.details}>
                      <p className={styles.summary}>{project.summary}</p>

                      <div className={styles.footer}>
                        <ul className={styles.stack} aria-label="Technologies">
                          {project.stack.map((tech) => (
                            <li key={tech} className={styles.stackItem}>
                              {tech}
                            </li>
                          ))}
                        </ul>

                        {(hasLive || hasRepo) && (
                          <div className={styles.links}>
                            {hasLive && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.link}
                              >
                                Live
                              </a>
                            )}

                            {hasRepo && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.link}
                              >
                                Code
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
