import styles from './Hero.module.css';

export function Hero({ data }) {
  const hasCv = data.links.cvHref && data.links.cvHref !== 'TODO';

  return (
    <section id="top" className={styles.hero} aria-label="Introduction">
      <div className={styles.content}>
        <p className={styles.eyebrow}>{data.eyebrow}</p>
        <h1 className={styles.name}>{data.name}</h1>
        <p className={styles.tagline}>{data.tagline}</p>

        <div className={styles.actions}>
          <a href={data.links.workHref} className={styles.primaryLink}>
            <span>{data.links.workLabel}</span>
            <span aria-hidden="true">→</span>
          </a>

          {hasCv ? (
            <a
              href={data.links.cvHref}
              className={styles.secondaryLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              {data.links.cvLabel}
            </a>
          ) : (
            <span
              className={styles.todoLink}
              title="TODO: Add your CV PDF to public/cv/ and update src/data/content.js"
            >
              {data.links.cvLabel} (TODO)
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
