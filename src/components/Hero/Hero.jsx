import styles from './Hero.module.css';

export function Hero({ data }) {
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

          {data.links.resumeHref && (
            <a
              href={data.links.resumeHref}
              download={data.links.resumeDownloadName}
              className={styles.resumeButton}
            >
              {data.links.resumeLabel}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
