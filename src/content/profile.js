/**
 * Person, links, education and experience. Single source for the site and the resume.
 * Plain data only: no React, no DOM.
 *
 * @typedef {Object} Profile
 * @property {string} name
 * @property {string} role
 * @property {string} location
 * @property {string} timezone
 * @property {string} pitch
 * @property {string} summary
 * @property {string} availability
 * @property {string} email
 * @property {{ src: string, srcSet: string, alt: string }} photo
 * @property {string} resumeTitle
 * @property {{ github: string, linkedin: string, leetcode: string, resume: string }} links
 * @property {{ degree: string, institution: string, location: string, year: string }} education
 * @property {{ role: string, org: string, duration: string, summary: string, bullets: string[] }[]} experience
 */

/** @type {Profile} */
export const profile = {
  name: 'Devesh Shukla',
  role: 'Software & AI/ML developer',
  location: 'Mumbai, India',
  timezone: 'UTC+5:30',
  pitch: 'I build backend systems, computer-vision pipelines, and the firmware that turns them into action.',
  summary:
    'IT undergraduate at K. J. Somaiya Institute of Technology, Mumbai (graduating 2028). Seven projects across Django, PyTorch, Docker, Flutter and ESP32, each with a case study showing what I built and why.',
  availability: 'Open to SWE roles & ML/systems internships',
  email: 'deveshshukla152005@gmail.com',
  photo: {
    src: '/photo/devesh-960.webp',
    srcSet: '/photo/devesh-480.webp 480w, /photo/devesh-960.webp 960w',
    alt: 'Devesh Shukla',
  },
  resumeTitle: 'Software & AI/ML Developer',
  links: {
    github: 'https://github.com/deveshshuklaaa',
    linkedin: 'https://www.linkedin.com/in/devesh-shukla-152864380/',
    leetcode: 'https://leetcode.com/u/deveshshuklaaa/',
    resume: '/devesh-shukla-resume.pdf',
  },
  education: {
    degree: 'BTech, Information Technology',
    institution: 'K. J. Somaiya Institute of Technology',
    location: 'Mumbai',
    year: '2028',
  },
  experience: [
    {
      role: 'Research & Development Intern',
      org: 'R&D Cell, K. J. Somaiya Institute of Technology',
      duration: 'Dec 2025 – Jan 2026',
      summary:
        'Developed a predictive indoor air-quality management system (PURA AIR), from problem definition through feasibility analysis. Co-inventor on Indian Patent Application No. 202621141761.',
      bullets: [
        'Developed a predictive indoor air-quality system with real-time sensing, health-context modelling and adaptive actuator control.',
        'Co-inventor on Indian Patent Application No. 202621141761; did problem identification, solution design and feasibility analysis.',
      ],
    },
  ],
}
