import { useEffect, useState } from 'react';
import { content } from './data/content.js';
import { Nav } from './components/Nav/Nav.jsx';
import { Hero } from './components/Hero/Hero.jsx';
import { About } from './components/About/About.jsx';
import { Experience } from './components/Experience/Experience.jsx';
import { Projects } from './components/Projects/Projects.jsx';
import { Skills } from './components/Skills/Skills.jsx';
import { Education } from './components/Education/Education.jsx';
import { Certifications } from './components/Certifications/Certifications.jsx';
import { Contact } from './components/Contact/Contact.jsx';
import styles from './App.module.css';

export default function App() {
  const [activeSection, setActiveSection] = useState(content.nav[0]?.id ?? '');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const ids = content.nav.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 16
        ) {
          setActiveSection(ids[ids.length - 1]);
          return;
        }

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    const handleScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0);

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 16
      ) {
        setActiveSection(ids[ids.length - 1]);
      } else if (window.scrollY < 100) {
        setActiveSection(ids[0]);
      }
    };

    elements.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className={styles.page}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Nav
        brand={content.meta.shortName}
        items={content.nav}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
      />

      <main id="main-content" className={styles.container}>
        <Hero data={content.hero} />

        <About
          data={content.about}
          sectionClassName={styles.section}
          railClassName={styles.rail}
          bodyClassName={styles.body}
        />

        <Experience
          data={content.experience}
          sectionClassName={styles.section}
          railClassName={styles.rail}
          bodyClassName={styles.body}
        />

        <Projects
          data={content.projects}
          sectionClassName={styles.section}
          railClassName={styles.rail}
          bodyClassName={styles.body}
        />

        <Skills
          data={content.skills}
          sectionClassName={styles.section}
          railClassName={styles.rail}
          bodyClassName={styles.body}
        />

        <Education
          data={content.education}
          sectionClassName={styles.section}
          railClassName={styles.rail}
          bodyClassName={styles.body}
        />

        <Certifications
          data={content.certifications}
          sectionClassName={styles.section}
          railClassName={styles.rail}
          bodyClassName={styles.body}
        />

        <Contact
          data={content.contact}
          sectionClassName={styles.section}
          railClassName={styles.rail}
          bodyClassName={styles.body}
        />
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>{content.footer.copyright}</span>
          <span>{content.footer.location}</span>
        </div>
      </footer>
    </div>
  );
}
