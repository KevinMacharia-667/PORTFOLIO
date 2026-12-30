import styles from './Certifications.module.css';

export function Certifications({
  data,
  sectionClassName,
  railClassName,
  bodyClassName,
}) {
  return (
    <section
      id="certifications"
      className={sectionClassName}
      aria-labelledby="certifications-heading"
    >
      <div className={railClassName}>
        <p className={styles.index}>{data.indexLabel}</p>
        <h2 id="certifications-heading" className={styles.heading}>
          {data.heading}
        </h2>
      </div>

      <div className={bodyClassName}>
        <ul className={styles.list}>
          {data.items.map((item) => (
            <li key={item} className={styles.item}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
