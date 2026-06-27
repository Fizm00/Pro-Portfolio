import type {
  NavItem,
  TextSegment,
  FeatureCardData,
  WorkCardData,
  TechLogo,
  SkillCategory,
  ServiceItem,
  ExperienceItem,
} from "../types";
import videoLoop1 from "../assets/Videoloop1.mp4";
import videoLoop2 from "../assets/Videoloop2.mp4";

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const HERO_CONTENT = {
  heading: "Fizm",
  description:
    "Fizm is a developer who builds software with care — solving real problems through clean code, thoughtful systems, and a relentless curiosity for how things work.",
  ctaText: "View my work",
  videoUrl:
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4",
};

export const ABOUT_CONTENT = {
  label: "Software Engineering",
  headingSegments: [
    { text: "I am Firza,", className: "font-normal" },
    {
      text: "a Software Engineer.",
      className: "italic font-serif text-primary",
    },
    {
      text: "building scalable frontends and robust systems that drive real business value.",
      className: "font-normal",
    },
  ] as TextSegment[],
  bodyText:
    "Over the last 5 years, I have worked with innovative tech startups and open-source communities, building high-performance web applications and dev tools. Together, we have shipped products used by thousands of developers and users worldwide.",
};

export const FEATURES_CONTENT = {
  headerLine1: "Engineering workflows for thoughtful builders.",
  headerLine2: "Built for clean code. Powered by curiosity.",
  card1: {
    videoUrl:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4",
    text: "Where ideas become code.",
  },
  cards: [
    {
      id: "01",
      number: "01",
      title: "Project Showcase.",
      icon: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85",
      checklist: [
        "Clean, maintainable architecture",
        "Fully type-safe codebase",
        "Automated testing coverage",
        "Clear, living documentation",
      ],
    },
    {
      id: "02",
      number: "02",
      title: "Smart Code Review.",
      icon: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85",
      checklist: [
        "AI-assisted code review",
        "Automated linting & formatting",
        "CI/CD tool integrations",
      ],
    },
    {
      id: "03",
      number: "03",
      title: "Deep Work Mode.",
      icon: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85",
      checklist: [
        "Notification silencing",
        "Ambient soundscapes for flow",
        "Calendar & schedule syncing",
      ],
    },
  ] as FeatureCardData[],
};

export const WORKS_CONTENT = {
  label: "Selected work",
  headerLine1: "Things I've shipped, line by line.",
  headerLine2: "Selected projects, built end to end.",
  ctaText: "View all projects",
  ctaLink: "https://github.com/firza",
  cards: [
    {
      id: "work-1",
      index: "01",
      variant: "video",
      span: "lg:col-span-2 lg:row-span-2",
      title: "DevSync Workspace",
      description: "Real-time collaborative developer workspace.",
      mediaUrl:
        "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4",
      tags: ["React", "WebSockets", "CRDTs"],
      link: "https://github.com/firza/devsync",
    },
    {
      id: "work-2",
      index: "",
      variant: "stat",
      span: "lg:col-span-1 lg:row-span-1",
      stat: {
        value: "5+",
        label: "years building software",
      },
    },
    {
      id: "work-3",
      index: "02",
      variant: "image",
      span: "lg:col-span-1 lg:row-span-1",
      title: "GitFlow Analyzer",
      description: "Interactive dashboard for Git analytics.",
      mediaUrl:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      tags: ["TypeScript", "D3.js", "Vite"],
      link: "https://github.com/firza/gitflow",
    },
    {
      id: "work-4",
      index: "03",
      variant: "image",
      span: "lg:col-span-2 lg:row-span-1",
      title: "OmniDocs Portal",
      description: "Blazing fast developer documentation portal.",
      mediaUrl:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
      tags: ["Next.js", "TailwindCSS", "MDX"],
      link: "https://github.com/firza/omnidocs",
    },
    {
      id: "work-5",
      index: "04",
      variant: "image",
      span: "lg:col-span-1 lg:row-span-2",
      title: "Fizm CLI Tools",
      description: "Developer productivity CLI built in Rust.",
      mediaUrl:
        "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=800&q=80",
      tags: ["Rust", "CLI", "Tokio"],
      link: "https://github.com/firza/fizm-cli",
    },
    {
      id: "work-6",
      index: "05",
      variant: "image",
      span: "lg:col-span-1 lg:row-span-1",
      title: "Apex API Gateway",
      description: "High-throughput developer proxy.",
      mediaUrl:
        "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80",
      tags: ["Go", "Redis", "Docker"],
      link: "https://github.com/firza/apex",
    },
    {
      id: "work-8",
      index: "06",
      variant: "image",
      span: "lg:col-span-2 lg:row-span-1",
      title: "LogSentinel AI",
      description: "AI-powered log analysis and security monitoring.",
      mediaUrl:
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
      tags: ["Python", "FastAPI", "OpenAI"],
      link: "https://github.com/firza/logsentinel",
    },
    {
      id: "work-9",
      index: "07",
      variant: "image",
      span: "lg:col-span-2 lg:row-span-1",
      title: "CloudOps Dashboard",
      description: "Real-time AWS & Kubernetes cluster dashboard.",
      mediaUrl:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      tags: ["Go", "Next.js", "Kubernetes"],
      link: "https://github.com/firza/cloudops",
    },
    {
      id: "work-7",
      index: "",
      variant: "stat",
      span: "lg:col-span-1 lg:row-span-1",
      stat: {
        value: "20+",
        label: "projects shipped",
      },
    },
  ] as WorkCardData[],
};

export const TECH_STACK_CONTENT = {
  label: "Tech stack",
  headerLine1: "The stack behind the work.",
  headerLine2: "Picked for speed, not hype.",
};

export const techLogos: TechLogo[] = [
  // Row 1
  { id: "1", name: "TypeScript", logoUrl: "typescript", row: 1 },
  { id: "2", name: "JavaScript", logoUrl: "javascript", row: 1 },
  { id: "3", name: "React", logoUrl: "react", row: 1 },
  { id: "4", name: "Next.js", logoUrl: "nextdotjs", row: 1 },
  { id: "5", name: "Vite", logoUrl: "vite", row: 1 },
  { id: "6", name: "Tailwind CSS", logoUrl: "tailwindcss", row: 1 },
  { id: "24", name: "Bootstrap", logoUrl: "bootstrap", row: 1 },
  { id: "7", name: "Flutter", logoUrl: "flutter", row: 1 },
  { id: "8", name: "Dart", logoUrl: "dart", row: 1 },
  { id: "23", name: "Java", logoUrl: "openjdk", row: 1 },
  { id: "26", name: "C++", logoUrl: "cplusplus", row: 1 },
  { id: "25", name: "Docker", logoUrl: "docker", row: 1 },
  { id: "30", name: "Rust", logoUrl: "rust", row: 1 },
  // Row 2
  { id: "9", name: "Node.js", logoUrl: "nodedotjs", row: 2 },
  { id: "10", name: "Express", logoUrl: "express", row: 2 },
  { id: "11", name: "Laravel", logoUrl: "laravel", row: 2 },
  { id: "12", name: "PHP", logoUrl: "php", row: 2 },
  { id: "13", name: "Python", logoUrl: "python", row: 2 },
  { id: "14", name: "Kotlin", logoUrl: "kotlin", row: 2 },
  { id: "27", name: "TensorFlow", logoUrl: "tensorflow", row: 2 },
  { id: "28", name: "PyTorch", logoUrl: "pytorch", row: 2 },
  { id: "29", name: "Hugging Face", logoUrl: "huggingface", row: 2 },
  { id: "31", name: "Google Gemini", logoUrl: "googlegemini", row: 2 },
  { id: "15", name: "PostgreSQL", logoUrl: "postgresql", row: 2 },
  { id: "16", name: "MySQL", logoUrl: "mysql", row: 2 },
  { id: "17", name: "MongoDB", logoUrl: "mongodb", row: 2 },
  { id: "18", name: "Supabase", logoUrl: "supabase", row: 2 },
  { id: "19", name: "Firebase", logoUrl: "firebase", row: 2 },
  { id: "20", name: "Figma", logoUrl: "figma", row: 2 },
  { id: "21", name: "Git", logoUrl: "git", row: 2 },
  { id: "22", name: "Postman", logoUrl: "postman", row: 2 },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "1",
    label: "Languages",
    skills: [
      "TypeScript",
      "JavaScript",
      "Java",
      "Kotlin",
      "Dart",
      "PHP",
      "Python",
      "C++",
      "Rust",
    ],
    videoUrl: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_151826_c7218672-6e92-402c-9e45-f1e0f454bdc4.mp4",
  },
  {
    id: "2",
    label: "Frontend & Mobile",
    skills: ["React.js", "Next.js", "Vite", "Tailwind CSS", "Bootstrap", "Flutter"],
    videoUrl: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4",
  },
  {
    id: "3",
    label: "Backend",
    skills: ["Node.js", "Express.js", "Laravel"],
    videoUrl: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260525_052706_d2e390fd-1846-4fe7-a4d8-8d2f1c875358.mp4",
  },
  {
    id: "4",
    label: "Database & BaaS",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "Firebase"],
    videoUrl: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260429_115139_0fc6bd3d-3631-4d26-ab9b-28293887dcc9.mp4",
  },
  {
    id: "6",
    label: "AI & Machine Learning",
    skills: ["TensorFlow", "PyTorch", "Hugging Face", "Google Gemini"],
    videoUrl: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260402_143803_f635b644-d959-4f16-9d29-cedaeb5c6de0.mp4",
  },
  {
    id: "5",
    label: "Tools & DevOps",
    skills: ["Git", "Docker", "Figma", "Postman"],
    videoUrl: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4",
  },
];

export const SERVICES_CONTENT = {
  label: "What I do",
  headerLine1: "Services tailored for tech.",
  headerLine2: "Built to perform. Designed to scale.",
  items: [
    {
      id: "srv-1",
      index: "01",
      title: "WEBSITES",
      description:
        "Designing and building high-performance, responsive web applications that convert. Leveraging modern frameworks like React and Next.js combined with robust state systems, modular architectures, and strict SEO/performance optimizations to deliver blazing-fast load times and seamless user experiences.",
      videoUrl: videoLoop1,
    },
    {
      id: "srv-2",
      index: "02",
      title: "MOBILE APPS",
      description:
        "Developing cross-platform, production-ready mobile applications with Flutter and native integrations. Focusing on pixel-perfect UI execution, smooth 60fps animations, local storage architectures, and offline-first functionalities to provide an immersive native-like experience on iOS and Android.",
      videoUrl: videoLoop2,
      objectPosition: "center 70%",
    },
    {
      id: "srv-3",
      index: "03",
      title: "LIBRARIES & TOOLS",
      description:
        "Authoring highly reusable developer tools, command-line interfaces (CLIs) in Rust/Node.js, and type-safe npm packages. Built specifically to optimize engineering workflows, reduce boilerplate code, and enhance developer productivity with modular architectures, automated testing, and comprehensive docs.",
      videoUrl: videoLoop1,
    },
    {
      id: "srv-4",
      index: "04",
      title: "UI/UX DESIGN",
      description:
        "Crafting clean, accessible user interfaces and high-fidelity interactive prototypes in Figma. Establishing systematic design languages and component tokens that bridge the gap between design and engineering, focused entirely on developer experience, conversion flows, and clean visual layouts.",
      videoUrl: videoLoop1,
    },
  ] as ServiceItem[],
};

export const EXPERIENCE_CONTENT = {
  label: "Experience",
  headerLine1: "Roles I've grown through.",
  headerLine2: "Each one stacked on the last.",
  items: [
    {
      id: "exp-3",
      index: "03",
      role: "Senior Frontend Engineer",
      company: "DevScale",
      period: "2023 — Present",
      isCurrent: true,
      achievements: [
        "Built and scaled a modular UI system, improving development velocity by 40%.",
        "Optimized frontend performance, reducing Next.js bundle sizes and decreasing LCP by 1.2s.",
        "Mentored 4 junior engineers on React performance patterns and TypeScript best practices.",
      ],
      tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Zustand"],
      videoUrl: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260520_133010_cb9c806d-bc9d-47f1-ac4c-b1759134ec8b.mp4",
    },
    {
      id: "exp-2",
      index: "02",
      role: "Full Stack Developer",
      company: "TechFlow Solutions",
      period: "2021 — 2023",
      achievements: [
        "Architected and delivered robust REST & GraphQL APIs using Node.js, Express, and PostgreSQL.",
        "Managed migration of legacy monolith to Dockerized microservices, reducing deployment downtime.",
        "Designed interactive real-time telemetry dashboards using WebSocket connections.",
      ],
      tags: ["Node.js", "Express", "PostgreSQL", "Docker", "WebSockets"],
      videoUrl: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260611_183632_c311af08-e4b7-458f-81e7-79847a49b3d3.mp4",
    },
    {
      id: "exp-1",
      index: "01",
      role: "Junior Full Stack Developer",
      company: "PixelCraft Labs",
      period: "2019 — 2021",
      achievements: [
        "Shipped 10+ responsive client websites using HTML/CSS, JavaScript, and PHP/Laravel.",
        "Collaborated with UI/UX designers to translate high-fidelity Figma mockups into pixel-perfect code.",
        "Wrote automated unit and integration tests using PHPUnit and Jest to ensure code quality.",
      ],
      tags: ["JavaScript", "PHP", "Laravel", "Figma", "Jest"],
      videoUrl: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_131941_d136af49-e243-493a-be14-6ff3f24e09e6.mp4",
    },
  ] as ExperienceItem[],
};

export const CTA_CONTENT = {
  heading: "Let's build something exceptional together.",
  paragraph: "I'm currently accepting freelance projects, contract roles, and engineering collaborations. If you need a developer who cares about clean code, robust system design, and pixel-perfect design-to-code execution, let's connect.",
  buttonLabel: "Let's Team Up Today",
  grassImgUrl: "https://res.cloudinary.com/dy5er7kv5/image/upload/q_auto/f_auto/v1780586778/cta-bg_mlwy5s.png",
  velorahVideoUrl: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4",
  footerBgVideoUrl: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260319_055001_8e16d972-3b2b-441c-86ad-2901a54682f9.mp4",
  clientVoice: {
    quote: "Firza reshaped our product with a degree of finesse and vision that surpassed what we'd hoped for. The engineering process felt graceful, and the outcomes speak for themselves.",
    author: "Elena Brooks",
    role: "VP of Product — Halcyon",
  },
  stats: {
    value: "10M+",
    label: "Raised for startups",
  },
  location: "Jakarta, Indonesia",
  email: "contact@fizm.dev",
  col1BgVideoUrl: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_150203_44a5bd32-516a-47ce-a077-8acbf9aa8991.mp4",
  statsBgVideoUrl: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_154543_d5b83fc1-9cea-44f3-b5e8-8f325935211a.mp4",
  softwareBgVideoUrl: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_153148_d7a3e1dd-e5d0-4ce6-8306-00d7522ecc44.mp4",
};

export const FOOTER_CONTENT = {
  copyright: `© ${new Date().getFullYear()} Fizm. All rights reserved.`,
  tagline: "Building software with care, solving problems through clean code.",
  socials: [
    { label: "GitHub", href: "https://github.com/firza" },
    { label: "Twitter", href: "https://twitter.com/fizm" },
    { label: "LinkedIn", href: "https://linkedin.com/in/firza" },
    { label: "Email", href: "mailto:contact@fizm.dev" },
  ],
};

