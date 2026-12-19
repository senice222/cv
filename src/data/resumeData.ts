export interface Role {
  title: string;
  period: string;
  location: string;
  highlights: string[];
  stack?: string;
}

export interface ExperienceEntry {
  company: string;
  url?: string;
  totalDuration?: string;
  roles: Role[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Language {
  name: string;
  level: string;
}

export const resumeData = {
  title: 'Full-Stack Developer · Node.js · TypeScript · NestJS · React',

  summary: [
    'Full-Stack Developer with 4+ years of commercial experience building scalable products with Node.js, TypeScript, NestJS, Express, React and Next.js. Delivered payment integrations (Stripe, Saferpay, monobank), queue-based background processing, real-time WebSocket systems, microservices and enterprise applications. Strong focus on database performance, caching, CI/CD, containerization and observability.',
  ],

  about: [
    'Full-Stack Developer with 4+ years of commercial experience building scalable products with Node.js, TypeScript, NestJS, Express, React and Next.js.',
    'Delivered payment integrations, queue-based background processing, real-time WebSocket systems, microservices and enterprise applications, with a strong focus on database performance, caching, CI/CD, containerization and observability.',
  ],

  experience: [
    {
      company: 'HUBB - Pado',
      roles: [
        {
          title: 'Backend Developer',
          period: 'Nov 2025 — Dec 2026',
          location: '',
          highlights: [
            'Developed and maintained a NestJS monolith in TypeScript with TypeORM, PostgreSQL, WebSockets, Redis and AWS.',
            'Built background jobs and async workflows with BullMQ and Redis; added caching to reduce DB load.',
            'Integrated Stripe, Saferpay and monobank payments, including webhooks and payment status handling.',
            'Built AI-powered workflows and internal automation tools used across the engineering team.',
            'Contributed to system architecture, query and schema optimization, code reviews and technical improvements.',
          ],
        },
      ],
    },
    {
      company: 'GlobalLogic',
      roles: [
        {
          title: 'Fullstack Developer',
          period: 'Oct 2023 — Nov 2025',
          location: '',
          highlights: [
            'Developed Node.js microservices (Express, TypeScript) for an enterprise Warehouse Management System.',
            'Worked with IBM DB2 (ODBC) and Oracle databases, optimizing complex SQL queries.',
            'Implemented GitLab CI/CD pipelines, built Docker images and wrote Kubernetes manifests to deploy services.',
            'Set up observability for microservices with OpenTelemetry, Grafana and ClickHouse.',
            'Architected a React application optimized for rendering large datasets.',
            'Developed an Electron-based CRM desktop application for warehouse operations.',
          ],
        },
      ],
    },
    {
      company: 'Reelo Inc.',
      roles: [
        {
          title: 'Fullstack Developer',
          period: 'Mar 2023 — Sep 2023',
          location: '',
          highlights: [
            'Implemented an organization subscription system with plan-based limits using Stripe.',
            'Developed a video editor for AI-generated property videos, letting users add custom elements.',
            'Integrated the REA Listing API to import real estate listings for seamless property uploads.',
            'Implemented authentication and session management with Supabase Auth.',
            'Integrated AWS services for storing and serving application assets and generated videos.',
          ],
        },
      ],
    },
    {
      company: 'TONChemy',
      roles: [
        {
          title: 'Fullstack Developer',
          period: 'Jan 2022 — Mar 2023',
          location: '',
          highlights: [
            'Built PvP matchmaking and real-time battle systems on Node.js with WebSockets.',
            'Implemented core game logic, resource management and player statistics.',
            'Developed REST APIs documented with Swagger/OpenAPI; added Redis caching for performance.',
            'Integrated TON blockchain interactions (TON SDK) and i18n localization.',
            'Built the 2D game interface with React, Three.js, Zustand and Tailwind CSS.',
          ],
        },
      ],
    },
  ] as ExperienceEntry[],

  skills: [
    {
      category: 'Backend',
      skills: ['Node.js', 'TypeScript', 'JavaScript', 'NestJS', 'Express', 'TypeORM', 'BullMQ', 'REST', 'gRPC', 'WebSockets', 'OpenAPI'],
    },
    { category: 'Databases', skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Oracle', 'IBM DB2', 'ClickHouse'] },
    { category: 'DevOps / Cloud', skills: ['Docker', 'Kubernetes', 'GitLab CI/CD', 'AWS', 'OpenTelemetry', 'Grafana'] },
    {
      category: 'Frontend',
      skills: ['React', 'Next.js', 'React Native', 'Redux Toolkit', 'Redux-Saga', 'Zustand', 'Electron', 'Three.js', 'Tailwind CSS', 'SASS'],
    },
    { category: 'Integrations', skills: ['Stripe', 'Saferpay', 'monobank', 'Supabase', 'TON SDK', 'Telegram apps'] },
  ] as SkillGroup[],

  education: {
    institution: 'Kharkiv National University of Radio Electronics',
    degree: 'Bachelor in Computer Science',
    period: 'Sep 2024 — May 2029',
  },

  languages: [
    { name: 'Ukrainian', level: 'C2' },
    { name: 'Russian', level: 'C2' },
    { name: 'English', level: 'B2' },
    { name: 'Polish', level: 'B1' },
  ] as Language[],
};
