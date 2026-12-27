/**
 * Single source of truth for all portfolio copy, links, and structured data.
 * Search for "TODO" to fill in any missing links, dates, or descriptions.
 */
export const content = {
  meta: {
    name: 'Kevin Macharia Kikuvi',
    shortName: 'K. Macharia',
    location: 'Nairobi, Kenya',
  },

  nav: [
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    eyebrow: 'Nairobi, Kenya',
    name: 'Kevin Macharia Kikuvi',
    tagline:
      'IT professional working across networking, IT backend support, and software development.',
    links: {
      workLabel: 'View work',
      workHref: '#projects',
      cvLabel: 'CV',
      // TODO: Place your CV PDF in public/cv/ and set cvHref to '/cv/your-cv.pdf'
      cvHref: 'TODO',
    },
  },

  projects: {
    indexLabel: '01 / Projects',
    heading: 'Selected work',
    items: [
      {
        id: 'campus-event-management',
        number: '01',
        title: 'Tukio — Campus Event Management System with ML recommendations',
        year: '2026',
        category: 'Software & ML',
        summary:
          'Mobile-first campus event recommendation app for DeKUT pairing a swipeable event feed with TF-IDF content filtering, TruncatedSVD collaborative filtering, and contextual urgency.',
        stack: ['Python', 'FastAPI', 'React', 'Vite', 'Scikit-learn'],
        repoUrl: 'https://github.com/KevinMacharia-667/DEKUT-DEEMS',
        liveUrl: 'https://tukio-web.onrender.com',
      },
      {
        id: 'dekut-deems',
        number: '02',
        title: 'DEKUT-DEEMS',
        year: '2026',
        category: 'Software / Systems',
        summary:
          'TODO: Add a brief, factual description of DEKUT-DEEMS and your contribution.',
        stack: ['Python', 'FastAPI', 'React'],
        repoUrl: 'https://github.com/KevinMacharia-667/DEKUT-DEEMS',
        liveUrl: '',
      },
      {
        id: 'word-of-the-day',
        number: '03',
        title: 'Word of the Day Android app',
        year: 'TODO',
        category: 'Mobile (Android)',
        summary:
          'TODO: Add a brief, factual description of the Android app and its core features.',
        stack: ['Android', 'TODO: Add language/tools'],
        repoUrl: 'TODO',
        liveUrl: '',
      },
      {
        id: 'personal-portfolio',
        number: '04',
        title: 'Personal Portfolio Website',
        year: '2026',
        category: 'Web',
        summary:
          'Single-page portfolio built with React, Vite, and CSS Modules, using a single local content file for easy updates and deployed on Vercel.',
        stack: ['React', 'Vite', 'CSS Modules', 'Vercel'],
        repoUrl: 'https://github.com/KevinMacharia-667/PORTFOLIO',
        liveUrl: '',
      },
    ],
  },

  experience: {
    indexLabel: '02 / Experience',
    heading: 'Experience',
    items: [
      {
        id: 'optigrid',
        organization: 'OptiGrid',
        role: 'Fiber Network Work', // TODO: Replace with your exact job title if desired
        period: 'TODO: Dates',
        location: 'Kenya', // TODO: Confirm city/location if needed
        points: [
          'Terminal setup',
          'Routing',
          'Cabling',
          'Fusion splicing',
          'Optical power testing',
        ],
      },
      {
        id: 'ai-annotation',
        organization: 'Outlier, Handshake & micro1',
        role: 'AI Annotation', // TODO: Replace with your exact role title if desired
        period: 'TODO: Dates',
        location: 'Remote',
        points: [
          'AI annotation work across Outlier, Handshake, and micro1.',
          // TODO: Add specific annotation tasks or domains if you want to highlight them
        ],
      },
    ],
  },

  skills: {
    indexLabel: '03 / Skills',
    heading: 'Skills',
    groups: [
      {
        label: 'Networking & Infrastructure',
        items: [
          'Terminal setup',
          'Routing',
          'Cabling',
          'Fusion splicing',
          'Optical power testing',
        ],
      },
      {
        label: 'Software & IT Support',
        items: [
          'IT backend support',
          'Software development',
          'Android development',
          // TODO: Add specific languages, frameworks, or databases (e.g., Python, Kotlin, SQL)
        ],
      },
      {
        label: 'AI & Data',
        items: ['AI annotation'],
      },
    ],
  },

  contact: {
    indexLabel: '04 / Contact',
    heading: 'Get in touch',
    note: 'Open to networking, IT backend support, and software development roles.',
    email: 'itskikuvi2003@gmail.com',
    whatsapp: '+254112325672',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/KevinMacharia-667',
      },
      {
        label: 'LinkedIn',
        // TODO: Paste your LinkedIn profile URL
        href: 'TODO',
      },
    ],
  },

  footer: {
    copyright: 'Kevin Macharia Kikuvi',
    location: 'Nairobi, Kenya',
  },
};
