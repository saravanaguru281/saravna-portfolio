/**
 * Central portfolio data — generated from Sushmita's resume (Sushmita_dasari.pdf).
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing here should be added unless it appears on the resume.
 */

export type Palette = { from: string; via: string; to: string; accent: string };


export const profile = {
  fullName: 'Saravana Guru V',
  displayName: 'Saravana Guru V',
  firstName: 'SARAVANA',

  seriesTag: 'THE SERIES',
  originalLabel: 'A SARAVANA GURU ORIGINAL',

  role: 'Java Developer',

  tagline: [
    'Java Developer',
    'Full-Stack Web Developer',
  ],

  intro:
    'Final-year B.E. Computer and Communication Engineering student at Rajalakshmi Institute of Technology (CGPA 8.00), skilled in Java, SQL, HTML, CSS, JavaScript, React.js and Spring Boot. Passionate about software development, building practical web applications and improving problem-solving skills.',

  location: 'Chennai, Tamil Nadu, India',

  email: 'saravanaguru0707@gmail.com',

  links: {
    linkedin: 'https://www.linkedin.com/in/saravana-guru-361772319/',
    github: 'https://github.com/saravanaguru281',
  },

  resumePdf: '/assets/Saravana_Guru_Resume.pdf',

  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet:
      '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Saravana Guru V',
  },

  skills: [
    'Java',
    'SQL',
    'HTML5',
    'CSS3',
    'JavaScript',
    'React.js',
    'Spring Boot',
  ],

  currentlyLearning: [
    'Data Structures and Algorithms (DSA)',
    'Problem Solving',
  ],

  interests: [
    'Java Development',
    'Full-Stack Development',
    'Problem Solving',
    'Web Development',
  ],
};



export const education = [
  {
    school: 'Rajalakshmi Institute of Technology',
    place: 'Chennai, Tamil Nadu',
    degree: 'Bachelor of Engineering — Computer and Communication Engineering',
    period: '2023 – 2027',
    score: 'CGPA 8.00',
  },
  {
    school: 'Kaligi Ranganathan Montford Higher Secondary School',
    place: 'Chennai',
    degree: 'Higher Secondary Certificate (HSC)',
    period: 'Completed 2023',
    score: '86.5%',
  },
];


export const experience = [
  {
    company: 'Integral Coach Factory (ICF) – IT Centre',
    role: 'IT Intern',
    place: 'Chennai, Tamil Nadu',
    period: 'JANUARY 2026',
    points: [
      'Worked on tasks assigned by the IT Centre, including writing SQL queries and website development.',
      'Collaborated with fellow interns to work on development tasks for client projects.',
      'Gained practical exposure to database queries, website development and collaborative project workflows.',
    ],
  },
  {
    company: 'Rotork Controls India Pvt. Ltd.',
    role: 'Data Engineering Intern',
    place: 'Ambattur, Chennai',
    period: 'April – June 2026',
    points: [
      'Gained practical exposure to SQL and Python while working with the Data Engineering team.',
      'Participated in technical learning and internal software-related activities.',
    ],
  },
  {
    company: 'StaxTech',
    role: 'Full-Stack Web Development Intern',
    place: 'Virtual',
    period: 'NOVEMBER 2025-1 MONTH',
    points: [
      'Completed a virtual internship focused on practical Full-Stack Web Development.',
      'Developed frontend interfaces and connected them with backend functionality and database operations.',
      'Worked on deploying the developed website publicly online, gaining exposure to the end-to-end web development lifecycle.',
    ],
  },
];








export type Metric = {
  value: string;
  label: string;
};



export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'grocery-shop',
    title: 'Grocery Shop Web Application',
    year: '2026',
    genre: 'Full-Stack • E-Commerce • Web Development',
    logline:
      'An online grocery shopping application with product management, customer shopping and order placement functionality.',
    stack: [
      'Python',
      'Flask',
      'HTML',
      'Bootstrap',
      'SQLite',
      'SQLAlchemy',
    ],
    build: [
      'Developed a grocery shopping web application with separate customer and admin functionalities, supporting product browsing, category management and shopping cart operations.',
      'Implemented database-backed product management, CRUD operations and order placement functionality to support the online grocery shopping workflow.',
    ],
    features: [
      'Customer and admin functionalities',
      'Product and category management',
      'Product browsing and search',
      'Shopping cart management',
      'Order placement',
      'Database integration',
    ],
    metrics: [
      { value: '2', label: 'user roles' },
      { value: 'CRUD', label: 'product management' },
      { value: 'E-Commerce', label: 'application domain' },
    ],
    github:
      'https://github.com/saravanaguru281/grocery_shop',
    palette: {
      from: '#092b18',
      via: '#167443',
      to: '#06120b',
      accent: '#55e89a',
    },
    motif: 'flow',
  },

  {
    id: 'neurochat',
    title: 'NeuroChat – AI Chatbot',
    year: '2026',
    genre: 'Artificial Intelligence • NLP • Chatbot',
    logline:
      'An intelligent conversational chatbot designed to generate responses and retrieve relevant information from previous conversations.',
    stack: [
      'Python',
      'Gradio',
      'SQLite',
      'Sentence Transformers',
      'Hugging Face',
      'LLM',
    ],
    build: [
      'Developed an AI-powered conversational chatbot combining rule-based responses, semantic similarity search and language model integration.',
      'Implemented conversation memory using vector-based similarity retrieval, enabling the chatbot to retrieve relevant information from previous interactions.',
    ],
    features: [
      'Interactive chatbot interface',
      'AI-powered conversational responses',
      'Semantic similarity search',
      'Conversation memory',
      'Rule-based response handling',
      'Language model integration',
    ],
    metrics: [
      { value: 'AI', label: 'conversational intelligence' },
      { value: 'NLP', label: 'semantic understanding' },
      { value: 'Memory', label: 'conversation retrieval' },
    ],
    github:
      'https://github.com/saravanaguru281/chatbot-neurochat',
    palette: {
      from: '#160b30',
      via: '#6332a8',
      to: '#090613',
      accent: '#bd91ff',
    },
    motif: 'shield',
  },

  {
    id: 'chat-with-sql',
    title: 'Chat with SQL',
    year: '2026',
    genre: 'AI • Database • Natural Language Processing',
    logline:
      'An AI-powered database assistant that allows users to interact with SQL databases using natural language questions.',
    stack: [
      'Python',
      'Streamlit',
      'LangChain',
      'Groq API',
      'Llama 3',
      'SQLAlchemy',
      'SQLite',
      'MySQL',
    ],
    build: [
      'Developed a natural-language-to-SQL application that uses a language model to understand user questions and generate corresponding database queries.',
      'Integrated database connectivity and query execution to retrieve relevant information from SQL databases through a conversational interface.',
    ],
    features: [
      'Natural language database interaction',
      'AI-powered SQL query generation',
      'Database query execution',
      'SQLite and MySQL connectivity',
      'Conversational interface',
      'Query result retrieval',
    ],
    metrics: [
      { value: 'NL2SQL', label: 'natural language to SQL' },
      { value: '2', label: 'database systems supported' },
      { value: 'AI', label: 'query assistance' },
    ],
    github:
      'https://github.com/saravanaguru281/chat-with-sql',
    palette: {
      from: '#061c2c',
      via: '#12618b',
      to: '#050b12',
      accent: '#48caff',
    },
    motif: 'tenants',
  },
];


export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export type TopPick = {
  label: string;
  title: string;
  detail: string;
  palette: Palette;
};

export type SectionId =
  | 'about'
  | 'journey'
  | 'originals'
  | 'picks'
  | 'skills'
  | 'moments'
  | 'story';



export const achievements: Achievement[] = [
  {
    id: 'hindi-examinations',
    title: 'Completed 8 Hindi Examinations',
    org: 'Hindi Language Examinations',
    detail:
      'Successfully completed all eight levels of Hindi examinations.',
    laurel: 'Hindi Language Achievement',
  },
  {
    id: 'pandit-qualification',
    title: 'Pandit Qualification',
    org: 'Hindi Language Examinations',
    detail:
      'Achieved the Pandit position after successfully completing all eight Hindi examinations.',
    laurel: 'Pandit',
  },
];



export type Certification = {
  issuer: string;
  name: string;
  link: string;
};

export const certifications: Certification[] = [
  {
    issuer: 'AWS',
    name: 'Cloud Computing',
    link: '',
  },
  {
    issuer: 'NPTEL',
    name: 'Data Science for Engineers',
    link: '',
  },
  {
    issuer: 'NPTEL',
    name: 'Deep Learning',
    link: '',
  },
  {
    issuer: 'Google',
    name: 'Foundations of Cybersecurity',
    link: '',
  },
  {
    issuer: 'Intellipaat',
    name: 'SQL Certification',
    link: '',
  },
];


export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };


export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core programming skills',
    skills: [
      { name: 'Java', mono: 'Jv', note: 'Primary' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'SQL', mono: 'Sq' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Building responsive web interfaces',
    skills: [
      { name: 'HTML5', mono: 'Ht' },
      { name: 'CSS3', mono: 'Cs' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'React.js', mono: 'Re' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Java-based application development',
    skills: [
      { name: 'Spring Boot', mono: 'Sb' },
    ],
  },
  {
    id: 'databases',
    title: 'Database',
    subtitle: 'Database querying and management',
    skills: [
      { name: 'SQL', mono: 'Sq' },
      { name: 'MySQL', mono: 'My' },
    ],
  },
  {
    id: 'fundamentals',
    title: 'CS Fundamentals',
    subtitle: 'Computer science foundations',
    skills: [
      { name: 'OOP Concepts', mono: 'Oo' },
      { name: 'DBMS', mono: 'Db' },
      { name: 'Problem Solving', mono: 'Ps' },
      { name: 'Data Structures & Algorithms', mono: 'Ds', note: 'Learning' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    subtitle: 'Development workflow',
    skills: [
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
    ],
  },
];


/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or achievements on the resume.
 */

export const skillEvidence: Record<string, string[]> = {
  Java: ['Java development', 'Object-Oriented Programming'],
  JavaScript: ['Frontend development'],
  SQL: ['Database queries', 'Rotork Controls internship', 'ICF internship'],
  HTML5: ['Grocery Shop Website'],
  CSS3: ['Grocery Shop Website'],
  'React.js': ['Frontend development'],
  'Spring Boot': ['Java backend development'],
  MySQL: ['Database integration'],
  'OOP Concepts': ['Java development'],
  DBMS: ['Database concepts'],
  'Problem Solving': ['Programming practice'],
  'Data Structures & Algorithms': ['Currently learning'],
  Git: ['Version control'],
  GitHub: ['Project repositories'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };


export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Beginning',
    period: '2023 – 2027',
    synopsis:
      'The engineering journey at Rajalakshmi Institute of Technology, building a foundation in Computer and Communication Engineering.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Engineer',
        description:
          'Pursuing a Bachelor of Engineering in Computer and Communication Engineering at Rajalakshmi Institute of Technology, Chennai.',
        tags: ['B.E.', 'Computer and Communication Engineering'],
        runtime: '2023 – 2027',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'The Academic Journey',
        description:
          'Maintaining a CGPA of 8.00 while developing programming and software development skills.',
        tags: ['CGPA 8.00', 'Engineering'],
        runtime: 'Ongoing',
        palette: violet,
      },
    ],
  },
  {
    number: 2,
    title: 'Learning Through Experience',
    period: '2025 – 2026',
    synopsis:
      'Gaining practical exposure through internships in full-stack web development, IT and data engineering.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Full-Stack Intern',
        description:
          'Completed a virtual Full-Stack Web Development internship at StaxTech, working on frontend development, backend functionality, database integration and deployment.',
        tags: ['StaxTech', 'Full-Stack Development', 'Web Development'],
        runtime: 'November 2025 · 1 month',
        palette: ocean,
      },
      {
        code: 'S02 E02',
        title: 'The IT Intern',
        description:
          'Worked with the IT Centre at Integral Coach Factory, Chennai, writing SQL queries and contributing to website development tasks alongside fellow interns.',
        tags: ['ICF', 'SQL', 'Website Development'],
        runtime: 'January 2026',
        palette: jade,
      },
      {
        code: 'S02 E03',
        title: 'The Data Engineering Intern',
        description:
          'Gained practical exposure to SQL and Python while working with the Data Engineering team at Rotork Controls India Pvt. Ltd.',
        tags: ['Rotork', 'SQL', 'Python'],
        runtime: 'April – June 2026',
        palette: crimson,
      },
    ],
  },
  {
    number: 3,
    title: 'Building Practical Solutions',
    period: '2025 – Present',
    synopsis:
      'Applying technical knowledge through practical web development and full-stack application development.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Web Developer',
        description:
          'Developed a Grocery Shop Website during the StaxTech Full-Stack Web Development internship, involving frontend development, backend functionality, database integration and deployment.',
        tags: ['Web Development', 'Frontend', 'Backend', 'Database'],
        runtime: 'Internship Project',
        palette: ocean,
      },
    ],
  },
  {
    number: 4,
    title: 'The Next Chapter',
    period: '2026 – Present',
    synopsis:
      'Strengthening Java development skills and preparing for software engineering opportunities.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Java Developer',
        description:
          'Focusing on Java, SQL, Spring Boot, React.js and frontend development to build practical software applications.',
        tags: ['Java', 'Spring Boot', 'React.js', 'SQL'],
        runtime: 'Ongoing',
        palette: violet,
      },
      {
        code: 'S04 E02',
        title: 'The Problem Solver',
        description:
          'Currently learning Data Structures and Algorithms and improving programming problem-solving skills.',
        tags: ['DSA', 'Problem Solving', 'Continuous Learning'],
        runtime: 'Currently Learning',
        palette: jade,
      },
    ],
  },
];


export const topPicks: TopPick[] = [
  {
    label: 'Primary Language',
    title: 'Java',
    detail: 'Your main programming language and development focus',
    palette: amber,
  },
  {
    label: 'Frontend',
    title: 'React.js',
    detail: 'Building component-based web interfaces',
    palette: ocean,
  },
  {
    label: 'Backend',
    title: 'Spring Boot',
    detail: 'Java-based backend development',
    palette: violet,
  },
  {
    label: 'Database',
    title: 'SQL & MySQL',
    detail: 'Database queries and data management',
    palette: jade,
  },
  {
    label: 'Internship Project',
    title: 'Grocery Shop Website',
    detail: 'Full-Stack Web Development project at StaxTech',
    palette: crimson,
  },
  {
    label: 'IT Experience',
    title: 'Integral Coach Factory',
    detail: 'SQL queries and website development tasks',
    palette: ocean,
  },
  {
    label: 'Data Engineering',
    title: 'Rotork Controls',
    detail: 'Practical exposure to SQL and Python',
    palette: amber,
  },
  {
    label: 'Academic Profile',
    title: 'CGPA 8.00',
    detail: 'B.E. Computer and Communication Engineering',
    palette: jade,
  },
  {
    label: 'Certifications',
    title: '5 Certifications',
    detail: 'AWS, NPTEL, Google and Intellipaat',
    palette: violet,
  },
  {
    label: 'Current Focus',
    title: 'DSA & Problem Solving',
    detail: 'Improving programming fundamentals',
    palette: crimson,
  },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };


export const introSlides: IntroSlide[] = [
  {
    kicker: 'Introduction',
    title: 'Saravana Guru V',
    lines: [
      'Java Developer · Full-Stack Web Developer',
      'Final-Year B.E. Computer and Communication Engineering Student',
      'Rajalakshmi Institute of Technology, Chennai',
    ],
    chips: ['CGPA 8.00', '2027 Batch'],
  },
  {
    kicker: 'Technical Skills',
    title: 'Java first.',
    lines: [
      'Java · SQL · JavaScript',
      'HTML5 · CSS3 · React.js',
      'Spring Boot · MySQL',
    ],
    chips: ['Java', 'React.js', 'Spring Boot', 'SQL'],
  },
  {
    kicker: 'Experience',
    title: 'Learning by Building.',
    lines: [
      'StaxTech — Full-Stack Web Development Intern',
      'Integral Coach Factory — IT Intern',
      'Rotork Controls India — Data Engineering Intern',
    ],
  },
  {
    kicker: 'Projects',
    title: 'Ideas into Applications.',
    lines: [
      'Grocery Shop Website',
      'Full-Stack Web Development Internship Project',
      'Frontend · Backend · Database Integration · Deployment',
    ],
    chips: ['Web Development', 'Full-Stack'],
  },
  {
    kicker: 'Certifications',
    title: 'Learning Beyond the Classroom.',
    lines: [
      'AWS — Cloud Computing',
      'NPTEL — Data Science for Engineers',
      'NPTEL — Deep Learning',
      'Google — Foundations of Cybersecurity',
      'Intellipaat — SQL',
    ],
  },
  {
    kicker: 'Currently Learning',
    title: 'Always Improving.',
    lines: [
      'Data Structures and Algorithms',
      'Problem Solving',
      'Strengthening Java Development Skills',
    ],
    chips: ['DSA', 'Java', 'Problem Solving'],
  },
  {
    kicker: 'The Goal',
    title: 'Ready to Build.',
    lines: [
      'Aspiring Software Developer',
      'Interested in Java and Full-Stack Development',
      'Focused on building practical software solutions',
    ],
  },
];


export type ProfileId = 'saravana' | 'recruiter' | 'developer' | 'creative';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'saravana',
    name: 'Saravana',
    blurb: 'My complete portfolio journey',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Education, experience and skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, technologies and GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'about', 'story', 'picks', 'moments'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'My journey and project highlights',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'about', 'skills', 'moments', 'story'],
  },
];



export const sectionMeta: Record<
  SectionId,
  { nav: string; card: string; meta: string; palette: Palette }
> = {
  about: {
    nav: 'About',
    card: 'About Me',
    meta: 'Introduction • Education & Profile',
    palette: violet,
  },

  journey: {
    nav: 'Journey',
    card: 'My Journey',
    meta: `${seasons.length} Chapters • Education & Experience`,
    palette: amber,
  },

  originals: {
    nav: 'Projects',
    card: 'My Projects',
    meta: `${projects.length} Projects • Practical Development`,
    palette: crimson,
  },

  picks: {
    nav: 'Highlights',
    card: 'Portfolio Highlights',
    meta: 'Skills • Projects • Experience',
    palette: jade,
  },

  skills: {
    nav: 'Skills',
    card: 'Technical Skills',
    meta: `${skillCategories.length} Categories`,
    palette: ocean,
  },

  moments: {
    nav: 'Achievements',
    card: 'Achievements & Certifications',
    meta: `${achievements.length} Achievements • ${certifications.length} Certifications`,
    palette: crimson,
  },

  story: {
    nav: 'Resume',
    card: 'My Resume',
    meta: 'Resume • View & Download',
    palette: violet,
  },
};

