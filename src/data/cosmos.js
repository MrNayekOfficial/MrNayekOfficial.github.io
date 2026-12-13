// =============================================================
//  PORTFOLIO — SINGLE SOURCE OF TRUTH
//  Every section reads from this file. Keep every link real:
//  the CI link checker (npm run check:links) validates them.
// =============================================================

import { palette } from '../lib/palette.js'

export const profile = {
  name: 'Biswajit Nayek',
  handle: 'MrNayekOfficial',
  designation: 'Full-Stack Developer · CS Student',
  location: 'West Bengal, India',
  email: 'mrnayekofficial@gmail.com',
  github: 'https://github.com/MrNayekOfficial',
  linkedin: 'https://www.linkedin.com/in/mrnayekofficial',
  // File lives in public/ and is served from the site root.
  resume: 'resume.pdf',
  socials: [
    { name: 'github', label: 'GitHub', href: 'https://github.com/MrNayekOfficial' },
    { name: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/mrnayekofficial' },
    { name: 'x', label: 'X / Twitter', href: 'https://x.com/MrNayekOfficial' },
    { name: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@MrNayekOfficial' },
    { name: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/MrNayekOfficial' },
    { name: 'mail', label: 'Email', href: 'mailto:mrnayekofficial@gmail.com' },
  ],
  tagline: 'Ideas in, working software out.',
  summary:
    "I'm Biswajit, a Computer Science student and full-stack developer from West Bengal. I like the moment an idea stops being a sketch and becomes something you can click, break and improve. Most of my work is web engineering — static sites, React interfaces and the deployment plumbing around them — with C, Python and Linux in the mix. AI is part of the workshop, but taste, judgement and the final call stay human.",
  stats: [
    { label: 'Public Repositories', value: 16, suffix: '' },
    { label: 'Live Websites', value: 3, suffix: '' },
    { label: 'Selected Builds', value: 4, suffix: '' },
    { label: 'GitHub Accounts', value: 3, suffix: '' },
  ],
}

export const identities = [
  {
    id: 'core',
    codename: 'CORE // 01',
    role: 'Primary Identity',
    title: 'The Architect',
    username: 'MrNayekOfficial',
    url: 'https://github.com/MrNayekOfficial',
    avatar: 'avatars/mrnayekofficial.jpg',
    color: palette.cyan,
    bio: 'The main signal. A Computer Science student working in C, Python and Unix, and the account that publishes this portfolio. Foundations first: data structures, clean code and daily builds.',
    focus: ['C / Python', 'Unix & shell', 'Data structures', 'Web fundamentals'],
    repos: 2,
    accentLabel: 'VISION / CORE',
    highlights: ['MrNayekOfficial', 'MrNayekOfficial.github.io'],
  },
  {
    id: 'systems',
    codename: 'NODE // 02',
    role: 'Build Identity',
    title: 'The Builder',
    username: 'TheAdminOne',
    url: 'https://github.com/TheAdminOne',
    avatar: 'avatars/theadminone.jpg',
    color: palette.violet,
    bio: 'The engineering lane and the busiest orbit: real websites shipped for a school, a clay-jewellery shop and a restaurant, plus Termux/Linux tooling — all deployed free on GitHub Pages.',
    focus: ['Static site engineering', 'GitHub Pages & SEO', 'Vanilla JavaScript', 'Shell tooling'],
    repos: 12,
    accentLabel: 'SYSTEMS / BUILD',
    highlights: ['matir-sona', 'amarargarhhs.github.io', 'termux-proot-manager'],
  },
  {
    id: 'creative',
    codename: 'NODE // 03',
    role: 'Early Lab',
    title: 'The Explorer',
    username: 'TheFriendOfficial',
    url: 'https://github.com/TheFriendOfficial',
    avatar: 'avatars/thefriendofficial.png',
    color: palette.pink,
    bio: 'The oldest orbit: early C practice and a small file-copy utility from before the other accounts existed. Most of its work has since moved into the build lane, and the repositories stay public as a record.',
    focus: ['C language', 'Linux / CLI', 'File tooling', 'Early experiments'],
    repos: 2,
    accentLabel: 'ORIGIN / LAB',
    highlights: ['c-language', 'Copy'],
  },
]

// Curated, verified builds. `live` and `image` are optional.
export const projects = [
  {
    title: 'Matir Sona',
    owner: 'systems',
    account: 'TheAdminOne',
    category: 'Catalogue · Commerce',
    kind: 'site',
    description:
      'A shop front for handmade clay jewellery made for Durga Puja and Bengali festivals. Ten product pages, festival filters, WhatsApp ordering and full SEO metadata, shipped as a zero-build static site on GitHub Pages.',
    tech: ['HTML', 'CSS', 'Vanilla JS', 'GitHub Pages'],
    url: 'https://github.com/TheAdminOne/matir-sona',
    live: 'https://theadminone.github.io/matir-sona/',
    image: 'projects/matir-sona.jpg',
    featured: true,
  },
  {
    title: 'Amarargarh High School',
    owner: 'systems',
    account: 'TheAdminOne',
    category: 'Institution Website',
    kind: 'site',
    description:
      'A ten-page Bengali-medium school website covering academics, faculty, admissions, results, notices, gallery and vocational training. Navigation and footer are injected from one shared layout file, so a change lands on every page.',
    tech: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    url: 'https://github.com/TheAdminOne/amarargarhhs.github.io',
    live: 'https://theadminone.github.io/amarargarhhs.github.io/',
    image: 'projects/amarargarh.jpg',
    featured: true,
  },
  {
    title: "Nayek's Kitchen",
    owner: 'systems',
    account: 'TheAdminOne',
    category: 'Restaurant Website',
    kind: 'site',
    description:
      'A restaurant site with a filterable menu, gallery lightbox, testimonials and a booking form. No framework and no build step — plain HTML, CSS and JavaScript, deployed straight from the repository.',
    tech: ['HTML', 'CSS', 'Vanilla JS'],
    url: 'https://github.com/TheAdminOne/recipe-site',
    live: 'https://theadminone.github.io/recipe-site/',
    image: 'projects/nayeks-kitchen.jpg',
    featured: true,
  },
  {
    title: 'termux-proot-manager',
    owner: 'systems',
    account: 'TheAdminOne',
    category: 'Developer Tooling',
    kind: 'tool',
    description:
      'A shell toolkit that installs and repairs Termux proot Linux distributions — Debian, Kali, Ubuntu, Alpine, Arch and Fedora — with profile launchers and recovery scripts. Written because the setup steps were scattered across forums.',
    tech: ['Shell', 'Termux', 'Linux'],
    url: 'https://github.com/TheAdminOne/termux-proot-manager',
    live: '',
    image: 'projects/termux-proot-manager.jpg',
    featured: true,
  },
]

export const skills = [
  { name: 'JavaScript', level: 85, group: 'CORE', evidence: 'Portfolio UI, vanilla site interactions' },
  { name: 'React', level: 80, group: 'CORE', evidence: 'This portfolio, component architecture' },
  { name: 'HTML / CSS', level: 92, group: 'CORE', evidence: 'School, shop and restaurant sites' },
  { name: 'Three.js / WebGL', level: 65, group: 'CORE', evidence: 'Neural-core scene in this site' },
  { name: 'Python', level: 78, group: 'SYSTEMS', evidence: 'DSA practice and automation scripts' },
  { name: 'Node.js', level: 65, group: 'SYSTEMS', evidence: 'Build tooling and small APIs' },
  { name: 'Git & GitHub', level: 85, group: 'SYSTEMS', evidence: '16 public repos, Pages deploy workflows' },
  { name: 'Linux / Termux', level: 80, group: 'SYSTEMS', evidence: 'Termux proot manager, shell setup' },
  { name: 'C', level: 75, group: 'LAB', evidence: 'c-language practice repository' },
  { name: 'Linux Security', level: 42, group: 'LAB', evidence: 'Coursework and shell exercises' },
  { name: 'UI / Motion Design', level: 80, group: 'LAB', evidence: 'Design system and motion in this site' },
]

export const journey = [
  {
    year: 'EARLY',
    tag: 'FIRST SIGNAL',
    title: 'The lab goes live',
    text: 'TheFriendOfficial opens the oldest orbit: C practice files, a small copy utility and a curiosity for how machines really work.',
    node: 'creative',
  },
  {
    year: 'BUILD',
    tag: 'SYSTEMS ONLINE',
    title: 'Building for the real world',
    text: 'TheAdminOne becomes the build lane — a school website, a jewellery shop and a restaurant site that people actually use.',
    node: 'systems',
  },
  {
    year: 'CORE',
    tag: 'CORE ACTIVATED',
    title: 'One primary identity',
    text: 'MrNayekOfficial becomes the main signal: Computer Science fundamentals, C and Python practice, and this portfolio.',
    node: 'core',
  },
  {
    year: 'NOW',
    tag: 'THREE LANES',
    title: 'Three lanes, one developer',
    text: 'The accounts stay separate so the history stays honest: foundations, shipped builds and early experiments.',
    node: 'core',
  },
]

export const protocol = [
  {
    step: '01',
    code: 'OBSERVE',
    title: 'Find the real problem',
    text: 'Before touching a keyboard, I map the people, constraints and failure states. Most good interfaces come from asking better questions early.',
    detail: ['Context mapping', 'User intent', 'Edge cases'],
  },
  {
    step: '02',
    code: 'ARCHITECT',
    title: 'Shape the system',
    text: 'Then comes structure: information flow, visual language and the smallest set of parts that can carry the whole idea without collapsing later.',
    detail: ['Flow diagrams', 'Design tokens', 'Component logic'],
  },
  {
    step: '03',
    code: 'SHIP',
    title: 'Make it tangible',
    text: 'Finally, I build, test and put it in front of someone. Feedback is not the end of the process — it is the beginning of the next orbit.',
    detail: ['Prototype', 'Deploy', 'Iterate'],
  },
]

// Snapshot shown while the public GitHub API is unavailable or rate-limited.
// These are real repositories, not invented events.
export const signalFallback = [
  { account: 'TheAdminOne', repo: 'matir-sona', action: 'maintained the clay-jewellery storefront', type: 'Build', time: 'SNAPSHOT' },
  { account: 'TheAdminOne', repo: 'amarargarhhs.github.io', action: 'updated the school website', type: 'Build', time: 'SNAPSHOT' },
  { account: 'TheAdminOne', repo: 'recipe-site', action: 'shipped the restaurant site', type: 'Build', time: 'SNAPSHOT' },
  { account: 'TheAdminOne', repo: 'termux-proot-manager', action: 'maintained MIT-licensed Termux tooling', type: 'Repo', time: 'SNAPSHOT' },
  { account: 'MrNayekOfficial', repo: 'MrNayekOfficial', action: 'kept the profile README current', type: 'Repo', time: 'SNAPSHOT' },
  { account: 'TheFriendOfficial', repo: 'c-language', action: 'archived early C exercises', type: 'Repo', time: 'SNAPSHOT' },
]

export const navLinks = [
  { id: 'home', label: 'HOME', index: '01' },
  { id: 'identity', label: 'ACCOUNTS', index: '02' },
  { id: 'about', label: 'ABOUT', index: '03' },
  { id: 'skills', label: 'SKILLS', index: '04' },
  { id: 'protocol', label: 'PROCESS', index: '05' },
  { id: 'projects', label: 'PROJECTS', index: '06' },
  { id: 'signal', label: 'ACTIVITY', index: '07' },
  { id: 'journey', label: 'JOURNEY', index: '08' },
  { id: 'contact', label: 'CONTACT', index: '09' },
]
