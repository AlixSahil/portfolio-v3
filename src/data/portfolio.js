// Single source of truth for portfolio content.
// Everything here comes from the existing site and the resume in /public — nothing is
// invented. Where something is unknown (certificate years, credential links, project
// screenshots) the field is left null and the UI simply hides it until you fill it in.

export const profile = {
  name: 'Sahil Ali',
  firstName: 'Sahil',
  role: 'Full-Stack Software Developer',
  location: 'Ranchi, Jharkhand, India',
  locationShort: 'Ranchi, IN',
  email: 'alisahil8210@gmail.com',
  phone: '+91 8210672479',
  phoneHref: 'tel:+918210672479',
  resume: '/Sahil-Ali-Resume.pdf',
  github: 'https://github.com/AlixSahil',
  githubHandle: 'AlixSahil',
  linkedin: 'https://www.linkedin.com/in/sahilali8210',
  linkedinHandle: 'sahilali8210',
  // From the existing contact copy: "Open to full-time roles, freelance projects, and good conversations."
  availability: 'Open to full-time roles & freelance projects'
};

// Professional positioning — shown in the hero marquee.
export const positioning = [
  'Full-Stack Development',
  'Software Engineering',
  'Application Development',
  'AI Automation',
  'Database & API Development',
  'Deployment & DevOps'
];

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Stack' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' }
];

export const about = {
  statement:
    'Full-stack developer based in Ranchi with an MCA from BIT Mesra, building scalable software that drives business efficiency and digital transformation.',
  paragraphs: [
    'My work sits close to real operational problems — inventory visibility, employee onboarding, distribution workflows, reporting and automation — built across modern web stacks, REST APIs, databases and AI-assisted tooling.'
  ],
  philosophy: [
    {
      title: 'Practical first',
      body: 'Start from the workflow people run, then strip out manual steps.'
    },
    {
      title: 'Polished to adopt',
      body: 'Internal tools deserve good UX too — if teams avoid it, it has not shipped.'
    },
    {
      title: 'Built to evolve',
      body: 'Clean architecture and maintainable code so systems improve after launch.'
    }
  ],
  interests: [
    'Enterprise applications',
    'Workflow automation',
    'AI-powered tools',
    'REST API design',
    'Data-driven dashboards',
    'System design'
  ]
};

// Project previews: drop a real screenshot in /public/projects/<slug>.webp and set
// `image` to render it (it falls back to the illustrated preview if it fails to load).
// `repo` / `demo`: set real URLs to render the buttons. null = button hidden.
export const projects = [
  {
    slug: 'shayvera',
    featured: true,
    title: 'Shayvera Food',
    subtitle: 'Full-stack e-commerce platform',
    category: 'E-commerce · Production',
    context: 'Shayvera Food',
    contextLogo: '/logos/shayvera.svg',
    tone: 'ecommerce',
    windowLabel: 'shayvera.in',
    description:
      'A production-ready B2C e-commerce platform for an Indian food brand: product management, secure checkout, Razorpay payments, inventory, Shiprocket shipping, GST invoicing and a role-based admin dashboard.',
    problem:
      'An Indian food brand needed its own direct-to-consumer storefront that handled the full order lifecycle (catalogue, secure payments, inventory, shipping and GST-compliant invoicing), with an admin side the team could run day to day.',
    contribution: [
      'Developed the storefront, product management and secure checkout with Next.js, React and TypeScript.',
      'Integrated Razorpay payments and Shiprocket shipping into the order flow.',
      'Implemented inventory management and GST invoicing on PostgreSQL with Prisma.',
      'Built a role-based admin dashboard for day-to-day operations.'
    ],
    features: ['Secure checkout', 'Razorpay payments', 'Inventory management', 'Shiprocket & GST invoicing', 'Role-based admin'],
    architecture: [
      { layer: 'Storefront', detail: 'Next.js · React · TypeScript' },
      { layer: 'Data & Auth', detail: 'PostgreSQL · Prisma · RBAC' },
      { layer: 'Payments & Shipping', detail: 'Razorpay · Shiprocket · GST' },
      { layer: 'Operations', detail: 'Docker · Admin Dashboard' }
    ],
    outcome:
      'Unified the D2C storefront, online payments, automated shipping, GST invoicing and daily inventory operations in one production system.',
    technologies: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Docker', 'Razorpay'],
    image: '/projects/shayvera.jpg',
    repo: null,
    demo: 'https://shayvera.in/'
  },
  {
    slug: 'beat',
    featured: true,
    title: 'BEAT 2.0',
    subtitle: 'Distribution & field-sales management platform',
    category: 'Enterprise · Modernization',
    context: 'Minu Marketing Pvt. Ltd.',
    contextLogo: '/logos/minu-marketing.jpg',
    tone: 'platform',
    windowLabel: 'BEAT 2.0 · Distribution',
    description:
      'Modernized a legacy FMCG distribution & field-sales management platform: upgraded the application architecture, optimized performance, resolved production bugs and redesigned the complete user interface.',
    problem:
      'A legacy FMCG distribution and field-sales platform was held back by an older architecture, performance issues, open production bugs and a dated interface across its core business modules.',
    contribution: [
      'Upgraded the existing application architecture on React, NestJS, TypeScript and PostgreSQL.',
      'Optimized performance and resolved production bugs.',
      'Redesigned the complete user interface into a consistent, premium UI system.',
      'Enhanced core modules: distributor-to-invoice workflows, DSR dashboards and Tally ERP integration.'
    ],
    features: ['Distribution lifecycle', 'Beat / route management', 'DSR dashboards', 'Tally ERP integration', 'Premium UI system'],
    architecture: [
      { layer: 'Frontend UI', detail: 'React · TypeScript · UI System' },
      { layer: 'API & Logic', detail: 'NestJS · REST APIs' },
      { layer: 'Data & ERP', detail: 'PostgreSQL · Tally ERP' },
      { layer: 'Delivery', detail: 'Docker · nginx' }
    ],
    outcome:
      'Replaced legacy bottlenecks and dated screens with a cohesive UI system, upgraded architecture and reliable distributor-to-Tally workflows.',
    technologies: ['React', 'NestJS', 'TypeScript', 'PostgreSQL', 'Docker', 'nginx'],
    image: null,
    repo: null,
    demo: null
  },
  {
    slug: 'aarambh',
    featured: false,
    title: 'Aarambh',
    subtitle: 'Digital onboarding system',
    category: 'Enterprise · HR workflow',
    context: 'Aditya Birla Group · Hindalco',
    contextLogo: '/logos/hindalco.webp',
    tone: 'aarambh',
    windowLabel: 'Aarambh · Onboarding',
    description:
      'A 16-step digital onboarding workflow automating 22 HR documents: registration, multi-level approvals and progress tracking behind role-based access.',
    problem:
      'Onboarding a new employee meant moving 22 HR documents through registration and multi-level approvals manually, with limited visibility into where each joiner stood.',
    contribution: [
      'Built the 16-step onboarding workflow covering registration, approvals and progress tracking.',
      'Automated the 22-document HR flow with document management.',
      'Implemented role-based access and multi-level approval workflows in Oracle APEX, PL/SQL and ORDS.'
    ],
    features: ['16-step workflow', 'Role-based access', 'Document management', 'Approval workflows'],
    architecture: [
      { layer: 'Portal UI', detail: 'Oracle APEX · JavaScript' },
      { layer: 'Workflow Engine', detail: '16-step multi-level approvals' },
      { layer: 'API Layer', detail: 'ORDS REST Endpoints' },
      { layer: 'Database', detail: 'Oracle Database · PL/SQL' }
    ],
    outcome:
      'Consolidated 22 manual HR onboarding documents into one role-secured, 16-step digital workflow with real-time progress visibility.',
    technologies: ['Oracle APEX', 'Oracle Database', 'PL/SQL', 'ORDS', 'JavaScript'],
    image: null,
    repo: null,
    demo: null
  },
  {
    slug: 'icms',
    featured: false,
    title: 'ICMS',
    subtitle: 'Instrument calibration & maintenance',
    category: 'Enterprise · Compliance',
    context: 'Aditya Birla Group · Hindalco',
    contextLogo: '/logos/hindalco.webp',
    tone: 'icms',
    windowLabel: 'ICMS · Calibration',
    description:
      'Centralized instrument calibration and maintenance tracking with automated scheduling, deviation analysis and audit-ready reporting.',
    problem:
      'Instrument calibration and maintenance had to be scheduled, tracked and evidenced for audits, which needed a single, reliable source of truth.',
    contribution: [
      'Built centralized calibration and maintenance tracking on Oracle APEX and PL/SQL.',
      'Implemented automated scheduling and deviation analysis.',
      'Delivered audit-ready reporting, with REST API integration.'
    ],
    features: ['Calibration tracking', 'Automated scheduling', 'Deviation analysis', 'Audit reporting'],
    architecture: [
      { layer: 'App Interface', detail: 'Oracle APEX · Tailwind CSS' },
      { layer: 'Calibration Logic', detail: 'PL/SQL · Automated Schedules' },
      { layer: 'Integrations', detail: 'REST APIs · Audit Reports' },
      { layer: 'Database', detail: 'Oracle Database' }
    ],
    outcome:
      'Established a single audit-ready source of truth for calibration schedules, tolerance deviations and compliance reporting.',
    technologies: ['Oracle APEX', 'Oracle Database', 'PL/SQL', 'REST APIs', 'Tailwind CSS', 'JavaScript'],
    image: null,
    repo: null,
    demo: null
  },
  {
    slug: 'inventory',
    featured: false,
    title: 'Smart Inventory Tracker',
    subtitle: 'Real-time stock visibility',
    category: 'Enterprise · Operations',
    context: 'Aditya Birla Group · Hindalco',
    contextLogo: '/logos/hindalco.webp',
    tone: 'inventory',
    windowLabel: 'Inventory · Live',
    description:
      'Real-time inventory tracking with automated alerts and operational dashboards for end-to-end stock visibility.',
    problem:
      'Teams needed end-to-end visibility into stock levels and timely alerts when inventory needed attention.',
    contribution: [
      'Built real-time inventory tracking on Oracle APEX, PL/SQL and ORDS.',
      'Implemented automated stock alerts.',
      'Designed operational dashboards for stock visibility.'
    ],
    features: ['Real-time alerts', 'Stock dashboards', 'Inventory tracking', 'Operational visibility'],
    architecture: [
      { layer: 'Operations UI', detail: 'Oracle APEX · Tailwind CSS' },
      { layer: 'Alert Engine', detail: 'PL/SQL Threshold Triggers' },
      { layer: 'API Layer', detail: 'ORDS' },
      { layer: 'Database', detail: 'Oracle Database' }
    ],
    outcome:
      'Gave plant operations end-to-end stock visibility with automated alerts before low-stock bottlenecks occur.',
    technologies: ['Oracle APEX', 'Oracle Database', 'PL/SQL', 'ORDS', 'Tailwind CSS', 'jQuery'],
    image: null,
    repo: null,
    demo: null
  }
];

export const experience = [
  {
    role: 'Full-Stack Software Developer',
    company: 'Minu Marketing Pvt. Ltd.',
    logo: '/logos/minu-marketing.jpg',
    location: 'Ranchi',
    period: 'Jun 2026 — Present',
    current: true,
    stack: ['React', 'Next.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Docker'],
    highlights: [
      'Modernizing legacy applications with framework upgrades, performance tuning and security enhancements.',
      'Building full-stack web apps, REST APIs and AI-powered workflow automation platforms.'
    ]
  },
  {
    role: 'Application Developer',
    company: 'Aditya Birla Group · Hindalco',
    logo: '/logos/hindalco.webp',
    location: 'Muri, Jharkhand',
    period: 'Apr 2025 — Apr 2026',
    stack: ['Oracle APEX', 'PL/SQL', 'Oracle Database', 'ORDS', 'REST APIs', 'JavaScript'],
    highlights: [
      'Delivered full-SDLC enterprise apps for onboarding, inventory tracking, calibration, feedback and event workflows.',
      'Built data-driven dashboards with automated scheduling, real-time alerts, QR workflows and audit reporting.'
    ]
  },
  {
    role: 'AI & ML Intern',
    company: 'YBI Foundation',
    logo: null,
    location: 'Remote',
    period: 'Jun 2024 — Jul 2024',
    stack: ['Python', 'Scikit-learn', 'Keras', 'Pandas', 'MiniSom'],
    highlights: [
      'Built end-to-end ML workflows for salary prediction, credit card fraud detection and diabetes classification.'
    ]
  }
];

export const achievements = [
  {
    title: 'Letter of Recommendation',
    issuer: 'Aditya Birla Group · Hindalco',
    body: 'For contributions towards enterprise application development and digitalization initiatives.'
  },
  {
    title: 'Role Model Bhoomika Certificate',
    issuer: 'Hindalco',
    body: 'Awarded for ownership, collaboration and impactful contribution during apprenticeship.'
  },
  {
    title: 'First in-house app development',
    issuer: 'Hindalco',
    body: 'Led the first-ever in-house application development initiatives and delivered multiple digitization projects.'
  }
];

export const education = [
  {
    degree: 'Master of Computer Applications',
    short: 'MCA',
    school: 'Birla Institute of Technology, Mesra',
    period: '2023 — 2025'
  },
  {
    degree: 'Bachelor of Computer Applications',
    short: 'BCA',
    school: 'Techno India University, Kolkata',
    period: '2019 — 2022'
  }
];

// year / url: fill in to show the year and a "Verify" credential link.
export const certifications = [
  { title: 'Oracle APEX Cloud Developer Professional', issuer: 'Oracle', logo: '/logos/oracle.svg', year: null, url: null },
  { title: 'Oracle Cloud Infrastructure 2025 Foundations Associate', issuer: 'Oracle', logo: '/logos/oracle.svg', year: null, url: null },
  { title: 'Google IT Automation with Python', issuer: 'Google · Coursera', logo: '/logos/google.svg', year: null, url: null },
  { title: 'Data Analytics Job Simulation', issuer: 'Deloitte', logo: '/logos/deloitte.jpeg', year: null, url: null },
  { title: 'Forward Program', issuer: 'McKinsey.org', logo: '/logos/mckinsey.webp', year: null, url: null }
];

export const skillGroups = [
  {
    id: 'frontend',
    title: 'Frontend & UI',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3']
  },
  {
    id: 'backend',
    title: 'Backend, APIs & Data',
    skills: ['NestJS', 'Node.js', 'Express', 'FastAPI', 'Django', 'PostgreSQL', 'Oracle', 'MySQL', 'MongoDB', 'Firebase', 'Prisma', 'REST APIs', 'ORDS']
  },
  {
    id: 'languages',
    title: 'Languages & DevOps',
    skills: ['Python', 'Java', 'C', 'SQL', 'PL/SQL', 'Docker', 'nginx', 'VPS', 'Git', 'GitHub']
  },
  {
    id: 'ai',
    title: 'Enterprise, AI & Tools',
    skills: ['Oracle APEX', 'n8n', 'Claude', 'ChatGPT', 'GitHub Copilot', 'Google Antigravity', 'Scikit-learn', 'Keras', 'Pandas', 'Razorpay', 'Tally ERP', 'WordPress', 'jQuery']
  }
];

export const foundations = ['Data Structures & Algorithms', 'Object-Oriented Programming', 'System Design', 'SDLC', 'Optimization'];
