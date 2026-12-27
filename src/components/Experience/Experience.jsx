import styles from './Experience.module.css';

export function Experience({ data, sectionClassName, railClassName, bodyClassName }) {
  return (
    <section
      id="experience"
      className={sectionClassName}
      aria-labelledby="experience-heading"
    >
      <div className={railClassName}>
        <p className={styles.index}>{data.indexLabel}</p>
        <h2 id="experience-heading" className={styles.heading}>
          {data.heading}
        </h2>
      </div>

      <div className={bodyClassName}>
        <ul className={styles.list}>
          {data.items.map((item) => (
            <li key={item.id} className={styles.item}>
              <div className={styles.header}>
                <div>
                  <h3 className={styles.org}>{item.organization}</h3>
                  <p className={styles.role}>{item.role}</p>
                </div>
                <div className={styles.meta}>
                  <span>{item.period}</span>
                  <span>{item.location}</span>
                </div>
              </div>

              <ul className={styles.points}>
                {item.points.map((point) => (
                  <li key={point} className={styles.point}>
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
