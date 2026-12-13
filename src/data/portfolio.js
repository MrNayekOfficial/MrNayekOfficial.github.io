// =============================================================
//  SINGLE SOURCE OF TRUTH — edit your details here
// =============================================================

export const profile = {
  name: 'Biswajit Nayek',
  tagline: 'CS Student · Developer · Problem Solver',
  roles: ['CS Student', 'Web Developer', 'Problem Solver', 'Tech Enthusiast'],
  location: 'West Bengal, India',
  email: 'mrnayekofficial@gmail.com',
  phone: '+91 9679870987',
  github: 'MrNayekOfficial',
  githubUrl: 'https://github.com/MrNayekOfficial',
  linkedinUrl: 'https://www.linkedin.com/in/MrNayekOfficial',
  twitterUrl: 'https://twitter.com/',
  resumeUrl: '#contact',
  summary:
    "Hi! I'm Biswajit, a passionate Computer Science student who loves turning ideas into real, working software. I enjoy building clean, modern web applications and digging into how things work under the hood. Right now I'm focused on sharpening my skills in full-stack development and sharing what I build.",
  // Stats counters shown in the About section
  stats: [
    { label: 'Projects Built', value: 12 },
    { label: 'Tech Skills', value: 15 },
    { label: 'Certifications', value: 8 },
    { label: 'Hours of Code', value: 500 },
  ],
}

export const socials = [
  { name: 'GitHub', url: 'https://github.com/MrNayekOfficial', icon: 'github' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/MrNayekOfficial', icon: 'linkedin' },
  { name: 'Twitter', url: 'https://twitter.com/', icon: 'twitter' },
  { name: 'Email', url: 'mailto:mrnayekofficial@gmail.com', icon: 'mail' },
]

export const skills = [
  { name: 'JavaScript', level: 90 },
  { name: 'React', level: 85 },
  { name: 'Python', level: 80 },
  { name: 'HTML & CSS', level: 95 },
  { name: 'Tailwind CSS', level: 88 },
  { name: 'Node.js', level: 75 },
  { name: 'Git & GitHub', level: 85 },
  { name: 'C / C++', level: 70 },
]

// Tech marquee shown in the hero
export const techStack = [
  'JavaScript', 'React', 'Python', 'Node.js', 'Tailwind CSS',
  'Git', 'GitHub', 'Vite', 'HTML5', 'CSS3', 'MongoDB', 'Express',
]

export const projects = [
  {
    title: 'School Management Portal',
    category: 'Web App',
    description:
      'A full-stack portal for managing students, attendance and results — built for a real school in my district. Includes role-based access for admins and teachers.',
    tech: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/MrNayekOfficial',
    live: '',
    featured: true,
  },
  {
    title: 'Portfolio Website',
    category: 'Frontend',
    description:
      'This very site! A modern, animated single-page portfolio built with React, Tailwind CSS and Vite. Dark mode, smooth scroll reveals and a typewriter hero.',
    tech: ['React', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/MrNayekOfficial',
    live: '',
    featured: true,
  },
  {
    title: 'Weather Dashboard',
    category: 'API Project',
    description:
      'A real-time weather app that fetches live data from a public API. Includes search by city, 5-day forecast and a clean responsive UI.',
    tech: ['JavaScript', 'REST API', 'CSS'],
    github: 'https://github.com/MrNayekOfficial',
    live: '',
    featured: false,
  },
  {
    title: 'Task Manager CLI',
    category: 'Python',
    description:
      'A terminal-based task manager written in Python. Supports adding, completing, filtering and exporting tasks to CSV with a neat CLI menu.',
    tech: ['Python'],
    github: 'https://github.com/MrNayekOfficial',
    live: '',
    featured: false,
  },
  {
    title: 'Quiz App',
    category: 'Web App',
    description:
      'An interactive multiple-choice quiz app with a timer, score tracking, and progress bar. Built to practice React state and hooks.',
    tech: ['React', 'CSS'],
    github: 'https://github.com/MrNayekOfficial',
    live: '',
    featured: false,
  },
  {
    title: 'Notes API',
    category: 'Backend',
    description:
      'A lightweight REST API for personal notes with CRUD operations and token-based authentication. Documented with a Postman collection.',
    tech: ['Node.js', 'Express', 'JWT'],
    github: 'https://github.com/MrNayekOfficial',
    live: '',
    featured: false,
  },
]

export const experience = [
  {
    role: 'Freelance Web Developer',
    company: 'Independent',
    period: '2025 — Present',
    points: [
      'Building websites for local schools and small businesses',
      'Delivering responsive, SEO-friendly sites on a budget',
    ],
  },
  {
    role: 'Open Source Contributor',
    company: 'GitHub Community',
    period: '2024 — Present',
    points: [
      'Contributing documentation and bug fixes to open projects',
      'Learning best practices from maintainers and code reviews',
    ],
  },
  {
    role: 'Hackathon Participant',
    company: 'College Tech Fest',
    period: '2024',
    points: [
      'Built a prototype web app in under 24 hours with a team',
      'Practiced rapid prototyping, teamwork and time management',
    ],
  },
]

export const education = [
  {
    degree: 'B.Sc. Computer Science',
    school: 'University / College Name',
    period: '2023 — Present',
    details: [
      'Focusing on programming, data structures and web development',
      'Active member of the college coding club',
    ],
  },
  {
    degree: 'Higher Secondary (Class 12)',
    school: 'Amarargarh High School',
    period: '2020 — 2022',
    details: ['Science stream', 'First division in board examination'],
  },
  {
    degree: 'Secondary (Class 10)',
    school: 'Amarargarh High School',
    period: '2020',
    details: ['Completed with distinction', 'Foundation in mathematics and science'],
  },
]

export const certifications = [
  { title: 'Frontend Development', issuer: 'freeCodeCamp', year: '2025' },
  { title: 'JavaScript Algorithms & Data Structures', issuer: 'freeCodeCamp', year: '2025' },
  { title: 'Python for Everybody', issuer: 'Coursera', year: '2024' },
  { title: 'Git & GitHub Basics', issuer: 'GitHub', year: '2024' },
  { title: 'Responsive Web Design', issuer: 'freeCodeCamp', year: '2024' },
  { title: 'Introduction to Databases', issuer: 'Coursera', year: '2023' },
]
