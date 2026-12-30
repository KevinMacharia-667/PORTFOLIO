import styles from './About.module.css';

export function About({ data, sectionClassName, railClassName, bodyClassName }) {
  return (
    <section
      id="about"
      className={sectionClassName}
      aria-labelledby="about-heading"
    >
      <div className={railClassName}>
        <p className={styles.index}>{data.indexLabel}</p>
        <h2 id="about-heading" className={styles.heading}>
          {data.heading}
        </h2>
      </div>

      <div className={bodyClassName}>
        <div className={styles.content}>
          <p className={styles.summary}>{data.summary}</p>
        </div>
      </div>
    </section>
  );
}
