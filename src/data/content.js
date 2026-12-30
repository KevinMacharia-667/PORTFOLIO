/**
 * Single source of truth for all portfolio copy, links, and structured data.
 */
export const content = {
  meta: {
    name: 'Kevin Macharia Kikuvi',
    shortName: 'K. Macharia',
    location: 'Kenya',
  },

  nav: [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    eyebrow: 'Based in Kenya',
    name: 'Kevin Macharia Kikuvi',
    tagline:
      'Software Developer · Networking and Fiber Technician · AI Training',
    links: {
      workLabel: 'View projects',
      workHref: '#projects',
      resumeLabel: 'Download Resume',
      resumeHref: '/resume.pdf',
      resumeDownloadName: 'Kevin_Macharia_Kikuvi_Resume.pdf',
    },
  },

  about: {
    indexLabel: '01 / About',
    heading: 'About',
    summary:
      'IT specialist who builds and deploys web and Android apps, with hands-on fiber network experience. CCNA certified.',
  },

  experience: {
    indexLabel: '02 / Experience',
    heading: 'Experience',
    items: [
      {
        id: 'ai-training',
        organization: 'Outlier / Handshake / micro1',
        role: 'AI Training Contractor',
        period: 'Aug 2026 to present',
        location: 'Remote',
        points: [
          'Evaluate model responses',
          'Write and refine prompts',
          'Data annotation including Swahili',
        ],
      },
      {
        id: 'optigrid',
        organization: 'OptiGrid',
        role: 'Fiber Network Technician',
        period: 'Feb 2026 to Aug 2026',
        location: 'Kenya',
        points: [
          'Drop cable installation',
          'Fusion splicing',
          'Optical power and signal loss testing',
          'ONU setup',
          'Fiber access terminals',
        ],
      },
    ],
  },

  projects: {
    indexLabel: '03 / Projects',
    heading: 'Projects',
    items: [
      {
        id: 'dekut-event-management',
        number: '01',
        title: 'DeKUT Event Management System',
        category: 'Web / Full Stack',
        summary:
          'Tag-based event recommendations, role-based access control, event uploads, and email notifications. 45% increase in event attendance.',
        stack: ['Next.js', 'React', 'Neon', 'Render'],
        liveUrl: 'https://tukio-web.onrender.com/',
        repoUrl: 'https://github.com/KevinMacharia-667/DEKUT-DEEMS',
      },
      {
        id: 'personal-blog',
        number: '02',
        title: 'Personal Blog',
        category: 'Web / Front End',
        summary: 'Responsive front-end blog on Vercel.',
        stack: ['Vercel'],
        liveUrl: 'https://blog-page-pearl-psi.vercel.app/',
        repoUrl: 'https://github.com/KevinMacharia-667/BlogPage',
      },
      {
        id: 'word-of-the-day',
        number: '03',
        title: 'Word of the Day',
        category: 'Android',
        summary:
          'Android app in Kotlin and Jetpack Compose with a home-screen widget and daily notifications.',
        stack: ['Kotlin', 'Jetpack Compose'],
        liveUrl: '',
        repoUrl: '',
      },
      {
        id: 'personal-portfolio',
        number: '04',
        title: 'Personal Portfolio Website',
        category: 'Web / Front End',
        summary:
          'Single-page portfolio built with React, Vite, and CSS Modules. Live deployment link pending.',
        stack: ['React', 'Vite', 'CSS Modules'],
        liveUrl: '',
        repoUrl: 'https://github.com/KevinMacharia-667/PORTFOLIO',
      },
    ],
  },

  skills: {
    indexLabel: '04 / Skills',
    heading: 'Skills',
    groups: [
      {
        label: 'Languages & Web / Mobile',
        items: [
          'Python',
          'JavaScript',
          'Kotlin',
          'HTML',
          'CSS',
          'Next.js',
          'React',
          'Jetpack Compose',
        ],
      },
      {
        label: 'Data & Simulation',
        items: ['Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'SimPy'],
      },
      {
        label: 'Tools, Platforms & Networking',
        items: [
          'Git',
          'GitHub',
          'Render',
          'Vercel',
          'Neon',
          'Cisco Packet Tracer',
        ],
      },
      {
        label: 'Video Editing & 3D',
        items: [
          'Video editing',
          'Kdenlive (learning)',
          'Blender & 3D modelling (fundamentals)',
        ],
      },
      {
        label: 'Spoken Languages',
        items: ['English', 'Swahili', 'Kikuyu', 'Kamba'],
      },
    ],
  },

  education: {
    indexLabel: '05 / Education',
    heading: 'Education',
    items: [
      {
        id: 'dekut-bsc-it',
        degree: 'BSc Information Technology',
        institution: 'Dedan Kimathi University of Technology',
        period: 'Sep 2023 to present',
      },
    ],
  },

  certifications: {
    indexLabel: '06 / Certifications',
    heading: 'Certifications',
    items: [
      'CCNA',
      'IBM Introduction to Generative AI',
      'Kenya Film Commission Video Editing',
    ],
  },

  contact: {
    indexLabel: '07 / Contact',
    heading: 'Contact',
    note: 'Available for software development, networking, and AI training opportunities.',
    email: 'itskikuvi2003@gmail.com',
    phone: '+254112325672',
    whatsappUrl: 'https://wa.me/254112325672',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/KevinMacharia-667',
      },
      {
        label: 'LinkedIn',
        text: 'Kevin Macharia Kikuvi (URL available on request)',
        href: '',
      },
    ],
  },

  footer: {
    copyright: 'Kevin Macharia Kikuvi',
    location: 'Kenya',
  },
};
