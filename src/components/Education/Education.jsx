import styles from './Education.module.css';

export function Education({ data, sectionClassName, railClassName, bodyClassName }) {
  return (
    <section
      id="education"
      className={sectionClassName}
      aria-labelledby="education-heading"
    >
      <div className={railClassName}>
        <p className={styles.index}>{data.indexLabel}</p>
        <h2 id="education-heading" className={styles.heading}>
          {data.heading}
        </h2>
      </div>

      <div className={bodyClassName}>
        <ul className={styles.list}>
          {data.items.map((item) => (
            <li key={item.id} className={styles.item}>
              <div className={styles.header}>
                <div>
                  <h3 className={styles.degree}>{item.degree}</h3>
                  <p className={styles.institution}>{item.institution}</p>
                </div>
                <span className={styles.period}>{item.period}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
