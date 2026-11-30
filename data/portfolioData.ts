import { Project, CareerTimelineEntry, SkillCategory, Testimonial } from "@/types";

export const PERSONAL_INFO = {
  name: "Riyan Nugraha",
  title: "Software developer and open-source enthusiast from Indonesia. This is my corner of the digital universe 🚀",
  location: "Indonesia",
  bio: "I believe good software is clear, reliable, and thoughtfully designed around the people who use it.",
  shortBio: "I focus on writing clear, maintainable code and creating web experiences that are useful, accessible, and easy to navigate.",
  status: "Available for freelance projects",
  statusColor: "#10b981",
  email: "riyan@example.com",
  phone: "+1 (415) 890-2341",
};

export const PROJECTS: Project[] = [
  {
    id: "volten-web",
    title: "Volten Web",
    tagline: "Digital archiving and reporting for regional branches",
    description: "A web-based archiving and reporting platform for approximately five Volten branches in Indonesia.",
    category: "Full Stack",
    technologies: ["Next.js", "PostgreSQL", "Supabase", "Tailwind CSS"],
    image: "/assets/images/volten.png",
    liveUrl: "https://volten.vercel.app/",
    featured: true,
  },
  {
    id: "mts-ypi-pulosari-elearning",
    title: "MTs YPI Pulosari Garut E-Learning",
    tagline: "Learning activities in one connected platform",
    description: "A school-wide e-learning platform for MTs YPI Pulosari Garut, covering exams, attendance, Zoom meetings, assignments, and learning materials.",
    category: "Full Stack",
    technologies: ["Next.js", "PostgreSQL", "Tailwind CSS"],
    image: "/assets/images/mtsypi.png",
    liveUrl: "https://elearningmtsypipulosari.vercel.app",
    featured: true,
  },
  {
    id: "glowtone-ai",
    title: "GlowTone AI",
    tagline: "Skin tone analysis and skincare recommendations",
    description: "A skincare app that scans skin tone, classifies the scan with Python, and recommends products based on the results.",
    category: "AI & ML",
    technologies: ["Next.js", "PostgreSQL", "Tailwind CSS", "Python"],
    image: "/assets/images/glowtoneai.png",
    liveUrl: "https://spskintone.vercel.app/",
    featured: true,
  },
  {
    id: "tk-alislah-management",
    title: "TK Alislah Garut Management System",
    tagline: "Management support for kindergarten teachers",
    description: "A web-based system to support teachers in managing activities at TK Alislah Garut.",
    category: "Full Stack",
    technologies: ["Next.js", "PostgreSQL", "Tailwind CSS"],
    image: "/assets/images/tkalislah.png",
    liveUrl: "https://tkalislah.vercel.app/",
    featured: false,
  },
  {
    id: "smp-ngamprah-elearning",
    title: "SMP Ngamprah Padalarang E-Learning",
    tagline: "E-learning with student consultation reporting",
    description: "An e-learning platform for SMP Ngamprah Padalarang with reporting for student consultations with the school's guidance and counseling (BK) teacher.",
    category: "Full Stack",
    technologies: ["Next.js", "PostgreSQL", "Tailwind CSS"],
    image: "/assets/images/smpngamprah.png",
    liveUrl: "https://konseling-smpbinakarya.my.id/",
    featured: false,
  },
];

export const EXPERIENCES: CareerTimelineEntry[] = [
  {
    id: "freelance-web-developer",
    title: "Freelance Web Developer",
    organization: "Client Projects",
    period: "2020 — Present",
    type: "Freelance",
    description: [
      "Build and maintain full-stack websites tailored to client requirements.",
      "Develop frontend interfaces and backend functionality for web projects.",
    ],
  },
  {
    id: "pos-indonesia-internship",
    title: "Web Developer Intern",
    organization: "PT Pos Indonesia",
    period: "2025 · 3 months",
    type: "Internship",
    description: [
      "Supported website development during a three-month internship.",
      "Helped implement features, fix bugs, and test website updates.",
    ],
  },
];

export const EDUCATION: CareerTimelineEntry[] = [
  {
    id: "universitas-teknologi-bandung",
    title: "Bachelor of Informatics Engineering",
    organization: "Universitas Teknologi Bandung",
    period: "2022 — 2026",
    type: "Education",
    description: "Studied programming, databases, and software development as part of an Informatics Engineering degree.",
  },
  {
    id: "smk-icb-cinta-teknika",
    title: "Software Engineering (RPL)",
    organization: "SMK ICB Cinta Teknika",
    period: "2017 — 2020",
    type: "Education",
    description: "Studied Software Engineering, building a foundation in programming and application development.",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Frontend",
    description: "Frontend frameworks and technologies.",
    skills: [
      { name: "React" },
      { name: "Next.js" },
    ],
  },
  {
    category: "Backend",
    description: "Backend frameworks and languages.",
    skills: [
      { name: "Laravel" },
      { name: "Next.js" },
      { name: "TypeScript" },
    ],
  },
  {
    category: "Database",
    description: "Database technologies.",
    skills: [
      { name: "MySQL" },
      { name: "PostgreSQL" },
    ],
  },
  {
    category: "Tools",
    description: "Design and productivity software.",
    skills: [
      { name: "Figma" },
      { name: "Photoshop" },
      { name: "Canva" },
      { name: "Word" },
      { name: "Excel" },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Riyan has a rare dual-strength: world-class design sensibility combined with deep systems-level engineering precision. He turned our complex dashboard into an intuitive work of art.",
    author: "Elena Rostova",
    role: "VP of Product",
    company: "Veloce Technologies",
    avatar: "/avatars/elena.webp",
  },
  {
    quote: "Working with Riyan was effortlessly smooth. His commitment to web standards, typography precision, and performance optimization brought our product launch ahead of schedule.",
    author: "Marcus Vance",
    role: "Founder & CTO",
    company: "Synapse Labs",
    avatar: "/avatars/marcus.webp",
  },
  {
    quote: "The design system Riyan built for us is still the foundation of our entire multi-million user platform. Unmatched code quality and thorough documentation.",
    author: "Sarah Lindqvist",
    role: "Head of Engineering",
    company: "Krypton Systems",
    avatar: "/avatars/sarah.webp",
  },
];
