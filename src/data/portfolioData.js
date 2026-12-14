/**
 * Centralized Portfolio Data
 * Edit this file to update your personal information, links, skills, projects,
 * education, achievements, and contact details.
 *
 * Leave URLs as empty string "" if not ready yet — the UI will automatically
 * display a clean "Coming Soon" / placeholder state instead of a broken link.
 */

export const PERSONAL_INFO = {
  logoText: 'BA.',
  name: 'Baqa Abbas',
  brand: 'Baqa Abbas | Developer Portfolio',
  profession: 'B.Tech Computer Science Engineering Student',
  educationShort: 'B.Tech CSE, AKTU',
  status: 'Aspiring Software Developer',
  location: 'Kanpur, Uttar Pradesh, India',
  tagline: 'Building Digital Experiences, One Line of Code at a Time.',
  heroIntro:
    "I'm a Computer Science Engineering student passionate about software development, problem-solving, and building meaningful digital solutions. I enjoy exploring new technologies and transforming ideas into practical applications.",
  profileImage: '/profile.jpg',
  resumeUrl: '/Baqa_Abbas_Resume.docx',
};

export const SOCIAL_LINKS = {
  email: 'baqaabbas84@gmail.com',
  phone: '6387787467',
  linkedin: 'https://www.linkedin.com/in/baqa-abbas-77a8ba385/',
  github: 'https://github.com/baqaabbas84-creator',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_INFO = {
  heading: 'A Little About Me',
  paragraphs: [
    "I'm Baqa Abbas, a B.Tech Computer Science Engineering student with a strong interest in software development and emerging technologies. I enjoy learning new skills, solving programming challenges, and working on projects that solve real-world problems.",
    'My goal is to continuously improve my technical abilities, gain practical experience, and grow as a software developer.',
  ],
  highlights: [
    {
      title: 'Problem Solver',
      description:
        'Approaching complex algorithmic and real-world engineering challenges with structured, analytical thinking.',
      iconName: 'Lightbulb',
      accent: 'from-blue-500/20 to-cyan-500/20 border-blue-500/30 text-blue-400',
    },
    {
      title: 'Continuous Learner',
      description:
        'Actively exploring modern frameworks, backend architectures, and core computer science fundamentals.',
      iconName: 'BookOpen',
      accent: 'from-violet-500/20 to-purple-500/20 border-violet-500/30 text-violet-400',
    },
    {
      title: 'Aspiring Software Engineer',
      description:
        'Focused on writing clean, maintainable code and building practical, user-centered applications.',
      iconName: 'Code2',
      accent: 'from-cyan-500/20 to-teal-500/20 border-cyan-500/30 text-cyan-400',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    category: 'Programming',
    iconName: 'Terminal',
    color: 'text-blue-400',
    bgGlow: 'group-hover:border-blue-500/40',
    skills: [
      { name: 'Java' },
      { name: 'JavaScript' },
      { name: 'Python' },
    ],
  },
  {
    category: 'Frontend',
    iconName: 'Layout',
    color: 'text-cyan-400',
    bgGlow: 'group-hover:border-cyan-500/40',
    skills: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'React.js' },
    ],
  },
  {
    category: 'Backend',
    iconName: 'Server',
    color: 'text-violet-400',
    bgGlow: 'group-hover:border-violet-500/40',
    skills: [
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'Spring Boot', badge: 'Learning' },
    ],
  },
  {
    category: 'Database',
    iconName: 'Database',
    color: 'text-emerald-400',
    bgGlow: 'group-hover:border-emerald-500/40',
    skills: [
      { name: 'MySQL' },
      { name: 'MongoDB' },
    ],
  },
  {
    category: 'Tools',
    iconName: 'Wrench',
    color: 'text-amber-400',
    bgGlow: 'group-hover:border-amber-500/40',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'VS Code' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'resumeiq',
    title: 'ResumeIQ',
    description:
      'An AI-powered resume analysis and interview preparation platform designed to help candidates evaluate their resumes, identify skill gaps, and prepare for interviews.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'AI / NLP'],
    githubUrl: 'https://github.com/baqaabbas84-creator/RESUMEIQ',
    liveUrl: 'https://resumeiq-platform.netlify.app/',
    accentGradient: 'from-blue-500/20 via-indigo-500/10 to-transparent',
  },
  {
    id: 'kalasetu',
    title: 'Kalasetu',
    description:
      'A digital platform concept connecting artisans and customers through product discovery and QR-based heritage information.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'React.js', 'QR Integration'],
    githubUrl: 'https://github.com/baqaabbas84-creator/kalasetu',
    liveUrl: '',
    accentGradient: 'from-violet-500/20 via-purple-500/10 to-transparent',
  },
  {
    id: 'portfolio',
    title: 'Developer Portfolio',
    description:
      'A modern, responsive personal developer portfolio featuring Dark & Light mode, smooth Framer Motion animations, and an interactive contact workflow.',
    techStack: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/baqaabbas84-creator/Portfolio',
    liveUrl: '',
    accentGradient: 'from-cyan-500/20 via-teal-500/10 to-transparent',
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science and Engineering',
    institution: 'Pranveer Singh Institute of Technology, Kanpur (AKTU)',
    period: '2024 – 2028 • Currently in 3rd Year',
    location: 'Kanpur, Uttar Pradesh, India',
    highlights: [
      'Pursuing core coursework in Data Structures, Algorithms, Operating Systems, DBMS, and Software Engineering.',
      'Building full-stack and problem-solving projects alongside academic studies.',
    ],
  },
];

export const ACHIEVEMENTS_CATEGORIES = [
  {
    title: 'Internships',
    iconName: 'Briefcase',
    status: 'Seeking Opportunities',
    description:
      'Open to software development and engineering internships to apply full-stack and problem-solving skills.',
  },
  {
    title: 'Certifications',
    iconName: 'Award',
    description:
      'Continuously earning verified certifications in Java, Web Development, and Data Structures & Algorithms.',
  },
  {
    title: 'Hackathons',
    iconName: 'Trophy',
    description:
      'Building rapid prototypes and collaborating in team-based problem-solving events.',
  },
  {
    title: 'Technical Achievements',
    iconName: 'Sparkles',
    description:
      'Built full-stack platforms including ResumeIQ and Kalasetu with modern web technologies.',
  },
  {
    title: 'Coding Profiles',
    iconName: 'Code',
    status: 'Active',
    description:
      'Practicing Data Structures, Algorithms, and problem-solving across competitive coding platforms.',
    links: [
      { label: 'LeetCode', url: 'https://leetcode.com/u/baqaabbas/' },
      { label: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org/profile/2k24cs1g3xxp' },
      { label: 'HackerRank', url: 'https://www.hackerrank.com/profile/2k24_cs1g_241421' },
    ],
  },
];

export const CONTACT_INFO = {
  heading: "Let's Build Something Together",
  description:
    "I'm always interested in connecting with fellow developers, learning new technologies, and exploring exciting opportunities.",
  // Set formspreeEndpoint (e.g., 'https://formspree.io/f/your-id') to enable live form submissions.
  // When empty, the form clearly operates in Demo Mode.
  formspreeEndpoint: '',
};
