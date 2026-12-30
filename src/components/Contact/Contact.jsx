import styles from './Contact.module.css';

export function Contact({ data, sectionClassName, railClassName, bodyClassName }) {
  return (
    <section
      id="contact"
      className={sectionClassName}
      aria-labelledby="contact-heading"
    >
      <div className={railClassName}>
        <p className={styles.index}>{data.indexLabel}</p>
        <h2 id="contact-heading" className={styles.heading}>
          {data.heading}
        </h2>
      </div>

      <div className={bodyClassName}>
        <div className={styles.card}>
          <p className={styles.note}>{data.note}</p>

          <div className={styles.row}>
            <span className={styles.label}>Email</span>
            <a href={`mailto:${data.email}`} className={styles.emailLink}>
              {data.email}
            </a>
          </div>

          {data.phone && (
            <div className={styles.row}>
              <span className={styles.label}>Phone</span>
              <a href={`tel:${data.phone}`} className={styles.socialLink}>
                {data.phone}
              </a>
            </div>
          )}

          <div className={styles.row}>
            <span className={styles.label}>Links</span>
            <ul className={styles.links}>
              {data.links.map((link) => (
                <li key={link.label}>
                  {link.href ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialLink}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <span className={styles.todo}>
                      {link.label}: {link.text}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {data.whatsappUrl && (
            <div className={styles.actions}>
              <a
                href={data.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappButton}
              >
                <span>Message on WhatsApp</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
