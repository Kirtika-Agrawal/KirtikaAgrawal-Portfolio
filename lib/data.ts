// All the content of the site lives here. Edit this file to update your website.

export const profile = {
  name: "Kirtika Agrawal",
  tagline: "Building things that make ideas useful.",
  roles: [
    "Aspiring Software Engineer",
    "Full-Stack Developer",
    "AI & Technology Enthusiast",
    "Open Source Contributor",
    "Problem Solver",
  ],
  intro:
    "I'm a second-year B.Tech CSE student at VIT Vellore. I love learning by building: full-stack apps, a growing pile of DSA problems, and my first steps into AI/ML.",
  github: "https://github.com/Kirtika-Agrawal",
  linkedin: "https://www.linkedin.com/in/kirtikaagrawal9928405/",
  email: "", // TODO: add your email, e.g. "you@example.com"
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  github: string;
  live?: string;
  badge?: string;
};

export const projects: Project[] = [
  {
    title: "SlotSync",
    description:
      "A study-group scheduling platform that finds common free time among students using their VIT course timetables.",
    tech: ["Java 17", "Spring Boot", "Spring Security", "JWT", "React", "Vite", "MySQL 8", "JUnit 5"],
    github: "https://github.com/Kirtika-Agrawal/SlotSync",
  },
  {
    title: "Ravi Saree Emporium",
    description:
      "A full-stack catalogue management platform for a traditional saree and lehenga business: product variants, image uploads, secure catalogue access and product sharing.",
    tech: ["React", "Node.js", "Express", "Turso/libSQL", "AWS S3", "Vercel", "Render", "Python", "Gemini", "DINOv2"],
    github: "https://github.com/Kirtika-Agrawal/RaviSareeEmporium",
    live: "https://ravi-saree-emporium.vercel.app/",
  },
  // Reel-It-In lives on another GitHub account. It stays hidden until you
  // confirm your role: set SHOW_REEL_IT_IN to true in components/Projects.tsx.
  {
    title: "Reel-It-In",
    description:
      "An AI-powered video analysis platform that generates social media highlight reels and flags potential crowd-safety risks from video footage.",
    tech: ["Python", "Reka Vision", "FFmpeg", "Docker"],
    github: "https://github.com/tanvih23/Reel-It-In",
    badge: "Team project",
  },
];

export const experience = [
  {
    title: "Contributor / Mentee, GirlScript Summer of Code 2026",
    track: "Open Source track",
    text: "Selected for the GSSoC 2026 Open Source track: exploring real-world codebases, contributing to open-source projects and collaborating with developers.",
  },
];

export const hackathons = [
  { name: "InnovAct 2025 Hackathon", org: "Institution's Innovation Council, VIT Vellore", date: "August 2025" },
];

export const certifications = [
  {
    name: "Technology Job Simulation, Deloitte Australia",
    platform: "Forage",
    date: "December 2025",
    id: "3L6cKJiGjbfjcHnbt",
  },
];

export const education = {
  school: "Vellore Institute of Technology",
  degree: "B.Tech, Computer Science and Engineering",
  years: "2025 to 2029",
  cgpa: "8.96",
  courses: [
    "OOPS", "Data Structures & Algorithms", "Operating Systems", "Python", "Java", "C / C++",
    "Full-Stack Development", "Computer Networks", "Software Engineering", "Exploratory Data Analysis",
    "Computation Structures", "Embedded Systems & Architecture", "DBMS",
    "Multivariable Calculus", "Probability & Statistics",
  ],
};

export const skills: Record<string, string[]> = {
  Languages: ["Java", "Python", "C", "C++", "JavaScript", "SQL"],
  "Web & Backend": ["React", "Next.js", "Node.js", "Express", "Spring Boot", "Tailwind CSS", "HTML/CSS"],
  "Data & Cloud": ["MySQL", "libSQL/Turso", "AWS S3", "Vercel", "Render"],
  "Tools & AI": ["Git/GitHub", "Docker", "FFmpeg", "Google Colab", "JUnit 5"],
};

export const interests = {
  reads: "rom-coms, thrillers and murder mysteries",
  song: "Only Human, Jonas Brothers",
};
