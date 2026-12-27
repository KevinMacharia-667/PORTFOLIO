import styles from './Contact.module.css';

export function Contact({ data, sectionClassName, railClassName, bodyClassName }) {
  const whatsappDigits = data.whatsapp ? data.whatsapp.replace(/\D/g, '') : '';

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

          {data.whatsapp && (
            <div className={styles.row}>
              <span className={styles.label}>WhatsApp</span>
              <a
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                {data.whatsapp}
              </a>
            </div>
          )}

          <div className={styles.row}>
            <span className={styles.label}>Links</span>
            <ul className={styles.links}>
              {data.links.map((link) => {
                const isTodo = !link.href || link.href === 'TODO';
                return (
                  <li key={link.label}>
                    {isTodo ? (
                      <span
                        className={styles.todo}
                        title={`TODO: Add your ${link.label} URL in src/data/content.js`}
                      >
                        {link.label} (TODO)
                      </span>
                    ) : (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.socialLink}
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
