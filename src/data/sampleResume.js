import { DEFAULT_SECTION_VISIBILITY, DEFAULT_SETTINGS } from './defaultResume.js';

/**
 * Pre-populated sample resume for instant demos and testing.
 */
export const SAMPLE_RESUME = {
  personal: {
    name: 'Aarav Mehta',
    title: 'Frontend Software Engineer',
    email: 'aarav.mehta@example.com',
    phone: '+1 (415) 890-3412',
    city: 'San Francisco, CA',
    linkedin: 'https://linkedin.com/in/aaravmehta',
    github: 'https://github.com/aaravmehta',
  },
  summary:
    'Product-focused Frontend Engineer with 3+ years of experience building accessible, high-throughput React and TypeScript web applications. Reduced core bundle sizes by 38% and led design-system adoption across 4 product squads.',
  experience: [
    {
      id: 'exp-sample-1',
      role: 'Frontend Software Engineer',
      company: 'NovaCloud Systems',
      location: 'San Francisco, CA',
      employmentType: 'Full-time',
      startDate: '2023-06',
      endDate: '',
      current: true,
      bullets: [
        'Architected a virtualized analytics table in React 18 capable of rendering 50,000+ rows at 60 FPS.',
        'Reduced initial JavaScript payload by 38% via route-level code splitting and tree-shaking audits.',
        'Partnered with 3 designers to ship 24 WCAG 2.1 AA compliant UI primitives adopted across 4 teams.',
      ],
    },
    {
      id: 'exp-sample-2',
      role: 'Software Engineering Intern',
      company: 'FinPulse Labs',
      location: 'Austin, TX',
      employmentType: 'Internship',
      startDate: '2022-05',
      endDate: '2022-08',
      current: false,
      bullets: [
        'Built real-time invoice reconciliation workflows in React and Vite, cutting manual QA time by 45%.',
        'Implemented automated unit and integration tests using Vitest, raising module coverage from 52% to 89%.',
      ],
    },
  ],
  projects: [
    {
      id: 'proj-sample-1',
      name: 'PulseBoard — Real-Time Incident Dashboard',
      tech: 'React, TypeScript, WebSockets, CSS Grid',
      link: 'https://github.com/aaravmehta/pulseboard',
      bullets: [
        'Designed a keyboard-first incident triage board handling 200+ live telemetry events per second.',
        'Added offline state persistence and custom alert filters, cutting triage time by 30% in user trials.',
      ],
    },
    {
      id: 'proj-sample-2',
      name: 'MarkFlow — Browser Markdown & PDF Studio',
      tech: 'JavaScript, Vite, IndexedDB',
      link: 'https://markflow-demo.example.com',
      bullets: [
        'Created a zero-backend document editor with live split preview and print-ready A4 stylesheets.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-sample-1',
      institution: 'University of California, Davis',
      degree: 'B.S.',
      field: 'Computer Science',
      location: 'Davis, CA',
      startDate: '2019-09',
      endDate: '2023-05',
      gpa: '3.84 / 4.0',
    },
  ],
  skills: [
    'JavaScript (ES6+)',
    'TypeScript',
    'React 18',
    'Vite',
    'HTML5 & CSS3',
    'Accessibility (WCAG)',
    'REST & GraphQL',
    'Git & CI/CD',
    'Vitest',
  ],
  certifications: [
    {
      id: 'cert-sample-1',
      title: 'Meta Front-End Developer Professional Certificate',
      issuer: 'Coursera / Meta',
      date: '2023-02',
      link: '',
    },
    {
      id: 'cert-sample-2',
      title: '1st Place — HackDavis Developer Productivity Track',
      issuer: 'UC Davis',
      date: '2022-04',
      link: '',
    },
  ],
  sectionVisibility: { ...DEFAULT_SECTION_VISIBILITY },
  settings: { ...DEFAULT_SETTINGS },
};
