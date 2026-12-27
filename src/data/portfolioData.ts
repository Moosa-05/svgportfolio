export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: 'Full-time' | 'Internship' | 'Contract' | 'Part-time';
  responsibilities: string[];
  techStack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Desktop & Systems' | 'AI & RAG' | 'Web & APIs' | 'Mobile & AI';
  description: string;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  highlights: string[];
  architectureNotes?: string;
  image?: string;
}

export interface SkillCategory {
  title: string;
  key: string;
  skills: { name: string; icon?: string; badge?: string }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  status?: string;
  details?: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  period: string;
  description: string;
  highlights?: string[];
}

export interface SectionConfig {
  id: string;
  number: string;
  name: string;
  href: string;
}

export const PORTFOLIO_SECTIONS: SectionConfig[] = [
  { id: 'about', number: '01', name: 'About', href: '#about' },
  { id: 'experience', number: '02', name: 'Experience', href: '#experience' },
  { id: 'projects', number: '03', name: 'Projects', href: '#projects' },
  { id: 'skills', number: '04', name: 'Skills', href: '#skills' },
  { id: 'education', number: '05', name: 'Education', href: '#education' },
  { id: 'contact', number: '06', name: 'Contact', href: '#contact' },
];

export const getSectionNumber = (id: string): string => {
  const section = PORTFOLIO_SECTIONS.find((s) => s.id === id);
  return section ? section.number : '00';
};

export const PERSONAL_INFO = {
  name: 'MUHAMMAD MOOSA RAZA',
  title: 'AI Developer • Backend Engineer • AI/ML Engineer',
  roles: ['AI Developer', 'Backend Engineer', 'AI/ML Engineer'],
  tagline: 'I build AI-powered applications, backend systems, and intelligent products that turn complex ideas into usable software.',
  location: 'Lahore, Pakistan',
  phone: '+92 301 9450822',
  phoneUrl: 'tel:+923019450822',
  email: 'realmoosaa@gmail.com',
  emailUrl: 'mailto:realmoosaa@gmail.com',
  whatsapp: 'https://wa.me/923019450822',
  github: 'https://github.com/Moosa-05',
  linkedin: 'https://www.linkedin.com/in/syed-muhammad-moosa-raza-aa11a2321/',
  cvPath: '/Muhammad-Moosa-Raza-CV.pdf',
  profileImage: '/profile.jpg',
  about: {
    intro: 'Muhammad Moosa Raza is an AI Developer and Software Engineer specializing in backend development and AI/ML application development.',
    bullets: [
      'Architecting high-throughput RESTful APIs & modular microservices in Python & FastAPI.',
      'Designing intelligent local and cloud-based AI workflows, agentic frameworks & RAG pipelines.',
      'Integrating robust relational (MySQL, PostgreSQL) & NoSQL/Real-time databases (Firebase, Firestore).',
      'Engineering privacy-focused desktop solutions with Tauri 2, Rust, and local LLMs via Ollama.'
    ]
  }
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'SOFTWARE ENGINEER',
    company: 'Code Lab Innovations',
    period: 'June 2026 – December 2026',
    location: 'Lahore, Pakistan',
    type: 'Full-time',
    responsibilities: [
      'Develop backend and application modules using Python, MySQL, and Firebase.',
      'Build RESTful APIs, database integrations, authentication, and real-time functionality.',
      'Integrate backend services with application interfaces to deliver end-to-end software solutions.'
    ],
    techStack: ['Python', 'MySQL', 'Firebase', 'REST APIs', 'Backend Architecture']
  },
  {
    id: 'exp-2',
    role: 'AI/ML ENGINEERING INTERN',
    company: 'DevelopersHub Corporation',
    period: 'April 2026 – May 2026',
    location: 'Remote',
    type: 'Internship',
    responsibilities: [
      'Developed practical Machine Learning and Generative AI solutions across multiple industry-focused projects.',
      'Worked on machine learning workflows, data processing, and AI application development in Python.',
      'Collaborated with engineers on AI/ML implementation, testing, and software development.'
    ],
    techStack: ['Python', 'Generative AI', 'Machine Learning', 'Data Processing', 'LLM Integration']
  },
  {
    id: 'exp-3',
    role: 'FULL STACK ENGINEER',
    company: 'Softxcape Developers',
    period: 'October 2025 – March 2026',
    location: 'Remote',
    type: 'Full-time',
    responsibilities: [
      'Developed and shipped RESTful APIs and backend features across production applications using Python.',
      'Integrated backend services with frontend components and application workflows.',
      'Contributed to architecture, debugging, code reviews, and full-stack feature delivery.'
    ],
    techStack: ['Python', 'RESTful APIs', 'Frontend Integration', 'Full Stack', 'Debugging']
  },
  {
    id: 'exp-4',
    role: 'JUNIOR DEVELOPER',
    company: 'Shell Shift Co-Workspace (SMC-PVT) LTD',
    period: 'May 2024 – July 2024',
    location: 'Lahore, Pakistan',
    type: 'Full-time',
    responsibilities: [
      'Developed application features involving backend logic and RESTful API integrations.',
      'Assisted with debugging, testing, and software feature implementation.',
      'Supported troubleshooting and maintenance of application functionality.'
    ],
    techStack: ['Python', 'API Integrations', 'Backend Logic', 'Testing', 'SDLC']
  }
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'jarvis',
    title: 'JARVIS — Local AI Desktop Assistant',
    subtitle: 'Local-First Privacy & Offline AI Assistant',
    category: 'Desktop & Systems',
    description: 'A fully local AI desktop assistant focused on privacy and offline operation, featuring real-time AI streaming, voice input, dynamic model detection, conversation history, local memory, Markdown/code rendering, document processing and vision capabilities.',
    technologies: ['Tauri 2', 'Rust', 'React', 'TypeScript', 'Ollama'],
    githubUrl: 'https://github.com/Moosa-05',
    image: '/projects/jarvis.jpg',
    highlights: [
      'Privacy-first architecture with 100% offline LLM execution via Ollama',
      'Real-time token streaming with syntax-highlighted code rendering',
      'Multimodal vision support & dynamic local model auto-discovery',
      'Persistent local memory and structured conversation indexing'
    ],
    architectureNotes: 'Tauri 2 Rust backend for OS events and file system access combined with a lightweight React TS UI.'
  },
  {
    id: 'project-archaeologist',
    title: 'AI Project Archaeologist — Local-First Software Forensics',
    subtitle: 'Automated Repository Architecture & Risk Analysis',
    category: 'Desktop & Systems',
    description: 'A local-first desktop application for deep forensic analysis of unfamiliar software repositories. It reconstructs architecture, detects dependencies and technical risks, analyzes Git history, maps import/export relationships, identifies TODO/FIXME markers and generates evidence-grounded AI analysis.',
    technologies: ['Tauri 2', 'Rust', 'React', 'TypeScript', 'SQLite', 'libgit2', 'Ollama'],
    githubUrl: 'https://github.com/Moosa-05',
    image: '/projects/archaeologist.jpg',
    highlights: [
      'Native Git repository parsing via Rust libgit2 bindings',
      'Local SQLite index for instant code symbol & dependency traversal',
      'Automated technical debt, security risk, and TODO marker audit',
      'Grounded AI synthesis without transmitting codebase data to third-party APIs'
    ],
    architectureNotes: 'High-performance Rust repository scanner coupled with local SQLite indexing for sub-second query response.'
  },
  {
    id: 'ai-teacher',
    title: 'AI Teacher — Intelligent Document Learning Platform',
    subtitle: 'Multi-Format Hybrid RAG & Grounded Q&A',
    category: 'AI & RAG',
    description: 'An AI document learning platform that transforms PDF, Word, PowerPoint, Excel and text documents into an interactive AI teacher with semantic search, grounded question answering, mathematical rendering and code explanations.',
    technologies: ['React', 'FastAPI', 'Groq', 'Hybrid RAG', 'FAISS', 'Sentence Transformers', 'OCR'],
    githubUrl: 'https://github.com/Moosa-05',
    image: '/projects/ai-teacher.jpg',
    highlights: [
      'Hybrid Retrieval-Augmented Generation (RAG) combining BM25 & dense vector embeddings',
      'Multi-format ingestion pipeline supporting PDF, DOCX, PPTX, XLSX, and OCR images',
      'Grounded answers with exact page citations and interactive equation rendering',
      'Sub-second inference responses powered by Groq LPU acceleration'
    ],
    architectureNotes: 'FastAPI microservices pipeline handling chunking, embedding generation, FAISS indexing, and LLM orchestration.'
  },
  {
    id: 'website-analyzer',
    title: 'AI-Powered Website Analyzer',
    subtitle: 'Automated SEO, Performance & Security Forensics',
    category: 'Web & APIs',
    description: 'A full-stack website analysis system that automatically extracts live website data and evaluates SEO, performance, accessibility, security and content quality before generating intelligent, evidence-based recommendations.',
    technologies: ['Python', 'FastAPI', 'React', 'Playwright', 'HTTP scraping', 'AI'],
    githubUrl: 'https://github.com/Moosa-05',
    image: '/projects/website-analyzer.jpg',
    highlights: [
      'Headless browser automation with Playwright for dynamic SPA rendering',
      'Automated extraction of SEO tags, security headers, Lighthouse metrics, and DOM health',
      'AI synthesis engine providing prioritized actionable code recommendations',
      'Interactive executive dashboard with visual breakdown radar charts'
    ],
    architectureNotes: 'Playwright headless browser runner coupled with FastAPI async worker queues for real-time site crawling.'
  },
  {
    id: 'persona-chatbot',
    title: 'AI-Driven Persona-Based Chatbot',
    subtitle: 'Real-Time Multi-Persona Conversational System',
    category: 'Mobile & AI',
    description: 'A real-time AI chat application supporting multiple sessions, dynamic AI personas, avatar customization, persistent conversation history and Firebase-powered real-time synchronization.',
    technologies: ['Flutter', 'Firebase Authentication', 'Firestore', 'Firebase Storage', 'AI'],
    githubUrl: 'https://github.com/Moosa-05',
    image: '/projects/persona-chatbot.jpg',
    highlights: [
      'Dynamic AI personality prompt injection for custom conversational behaviors',
      'Real-time state synchronization across devices using Cloud Firestore',
      'Multi-session management with customizable system personas & custom avatars',
      'Secure token-based auth with user preference persistence'
    ],
    architectureNotes: 'Flutter cross-platform client integrated with Firebase Auth, Firestore streams, and LLM API connectors.'
  },
  {
    id: 'interview-coach',
    title: 'AI-Powered Interactive Interview Coach',
    subtitle: 'Multimodal Voice & Text Technical Assessment',
    category: 'AI & RAG',
    description: 'An AI interview platform that generates technical questions, evaluates text and voice answers, performs speech transcription, scores responses and provides AI-driven feedback and performance reports.',
    technologies: ['Python', 'Streamlit', 'Gemini', 'DeepSeek', 'SQLite', 'Speech Analysis'],
    githubUrl: 'https://github.com/Moosa-05',
    image: '/projects/interview-coach.jpg',
    highlights: [
      'Adaptive technical question generator tailored to candidate experience level',
      'Speech-to-text audio transcription and fluency analysis pipeline',
      'Multi-LLM scoring (Gemini + DeepSeek) evaluating technical depth & accuracy',
      'Detailed analytical report card generation with actionable improvement tips'
    ],
    architectureNotes: 'Python Streamlit UI backed by SQLite storage and async API calls to Gemini and DeepSeek models.'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'BACKEND',
    key: 'backend',
    skills: [
      { name: 'Python', badge: 'Core' },
      { name: 'RESTful APIs', badge: 'Architecture' },
      { name: 'Backend Development' },
      { name: 'API Integration' },
      { name: 'Authentication' }
    ]
  },
  {
    title: 'DATABASES',
    key: 'databases',
    skills: [
      { name: 'MySQL', badge: 'SQL' },
      { name: 'Firebase', badge: 'NoSQL / Realtime' },
      { name: 'Firestore' },
      { name: 'SQL' },
      { name: 'NoSQL' }
    ]
  },
  {
    title: 'AI / ML',
    key: 'aiml',
    skills: [
      { name: 'Machine Learning' },
      { name: 'Linear Regression' },
      { name: 'Random Forest' },
      { name: 'Generative AI', badge: 'Specialty' },
      { name: 'NLP' },
      { name: 'Computer Vision' },
      { name: 'Deep Learning' }
    ]
  },
  {
    title: 'AI APPLICATIONS',
    key: 'ai-apps',
    skills: [
      { name: 'Chatbots' },
      { name: 'LLM Applications', badge: 'Focus' },
      { name: 'Agentic Workflows' },
      { name: 'Multimodal AI' },
      { name: 'AI Model Integration' }
    ]
  },
  {
    title: 'WEB',
    key: 'web',
    skills: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'JavaScript' },
      { name: 'Full-Stack Development' },
      { name: 'Frontend-Backend Integration' }
    ]
  },
  {
    title: 'TOOLS',
    key: 'tools',
    skills: [
      { name: 'XAMPP' },
      { name: 'SDLC' },
      { name: 'Agile Development' },
      { name: 'Debugging' }
    ]
  }
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: 'BACHELOR OF SCIENCE IN COMPUTER SCIENCE',
    institution: 'University of Management and Technology (UMT)',
    period: '2024 – 2028',
    status: 'In Progress',
    details: 'Focusing on Software Engineering, Data Structures, Machine Learning, Database Management Systems, and Artificial Intelligence.'
  },
  {
    degree: 'FSc PRE-ENGINEERING',
    institution: 'Punjab Group of Colleges',
    period: '2021 – 2023',
    status: 'Completed',
    details: 'Strong foundation in Advanced Mathematics, Physics, Chemistry, and Analytical Logic.'
  }
];

export const LEADERSHIP_LIST: LeadershipItem[] = [
  {
    role: 'GENAI & MEDIA TEAM MEMBER',
    organization: 'GDG on Campus, UMT',
    period: '2024 – 2025',
    description: 'Contributed to AI workshops, hackathons and technical community events. Supported GenAI initiatives while managing event content, announcements and communications.',
    highlights: ['AI Workshops', 'Hackathon Support', 'GenAI Community Outreach']
  },
  {
    role: 'NETWORKING ENGINEER — TRAINING',
    organization: 'Corvit Systems',
    period: '2023',
    description: 'Hands-on training in Routing & Switching and network configuration. Worked with VLANs, subnetting and basic network troubleshooting. Practical experience configuring and troubleshooting network devices.',
    highlights: ['Routing & Switching', 'VLANs & Subnetting', 'Network Troubleshooting']
  }
];
