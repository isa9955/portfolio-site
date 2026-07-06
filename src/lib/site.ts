/*
  ┌─────────────────────────────────────────────────────────────────────────┐
  │  EDIT ME — this is the single source of truth for all site content.       │
  │  Everything here is placeholder text under the name "Isabella W."         │
  │  Swap in your real details; the pages update automatically.               │
  └─────────────────────────────────────────────────────────────────────────┘
*/

export const site = {
  name: "Isabella W.",
  role: "CS @ Placeholder University",
  // The one-line identity shown near the hero.
  tagline:
    "Software engineer working across full-stack, AI/ML, and security.",
  // Longer hero sub-paragraph (kept in the spirit of your reference site).
  intro:
    "I build software at the intersection of clean systems and human-facing design — from resilient backends to ML-driven features to security that holds up under pressure.",
  location: "City, Country",
  resumeUrl: "/resume.pdf", // drop your PDF into /public/resume.pdf
};

export const about = {
  heading: "About",
  paragraphs: [
    "I'm a computer science student who likes the whole stack — the database schema, the API in the middle, the pixels at the edge, and the threat model wrapped around all of it.",
    "Lately I've been going deep on [AI/ML — placeholder], shipping [full-stack projects — placeholder], and thinking hard about [security — placeholder]. I care about software that is fast, legible, and safe to trust.",
    "Outside of code you'll find me [placeholder — hobbies, what lights you up]. I'm currently looking for [internship / new-grad] opportunities.",
  ],
};

export interface Project {
  title: string;
  blurb: string;
  tags: string[];
  year: string;
  href?: string; // live link
  repo?: string; // source link
}

export const projects: Project[] = [
  {
    title: "Project One",
    blurb:
      "Placeholder — a one-sentence description of the problem, what you built, and the impact (metrics if you have them).",
    tags: ["Next.js", "TypeScript", "Postgres"],
    year: "2025",
    href: "#",
    repo: "#",
  },
  {
    title: "Project Two",
    blurb:
      "Placeholder — an ML project. What model / data / result, and why it mattered.",
    tags: ["Python", "PyTorch", "ML"],
    year: "2025",
    href: "#",
    repo: "#",
  },
  {
    title: "Project Three",
    blurb:
      "Placeholder — a security project. What you attacked/defended and what you learned.",
    tags: ["Security", "Go", "CTF"],
    year: "2024",
    href: "#",
    repo: "#",
  },
  {
    title: "Project Four",
    blurb:
      "Placeholder — a backend/systems project. Scale, latency, or architecture highlights.",
    tags: ["Rust", "gRPC", "Redis"],
    year: "2024",
    href: "#",
    repo: "#",
  },
  {
    title: "Project Five",
    blurb:
      "Placeholder — a frontend/design-forward project. The interaction or craft you're proud of.",
    tags: ["React", "Framer Motion", "Design"],
    year: "2024",
    href: "#",
    repo: "#",
  },
  {
    title: "Project Six",
    blurb:
      "Placeholder — a research or hackathon project. The question and the finding.",
    tags: ["Research", "Data", "Viz"],
    year: "2023",
    href: "#",
    repo: "#",
  },
];

export interface Job {
  company: string;
  title: string;
  period: string;
  summary: string;
  stack: string[];
}

export const experience: Job[] = [
  {
    company: "Company A",
    title: "Software Engineering Intern",
    period: "Summer 2025",
    summary:
      "Placeholder — what you owned, what you shipped, and the measurable result.",
    stack: ["TypeScript", "AWS", "PostgreSQL"],
  },
  {
    company: "Company B",
    title: "Research Assistant",
    period: "2024 – 2025",
    summary:
      "Placeholder — the research area, your contribution, and any publication or demo.",
    stack: ["Python", "PyTorch"],
  },
  {
    company: "Company C",
    title: "Teaching Assistant",
    period: "2024",
    summary:
      "Placeholder — the course, how many students, and what you helped them learn.",
    stack: ["Data Structures", "C++"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["TypeScript", "Python", "Go", "Rust", "C++", "SQL"],
  },
  {
    group: "Full-stack",
    items: ["React", "Next.js", "Node", "Postgres", "Redis", "GraphQL"],
  },
  {
    group: "AI / ML",
    items: ["PyTorch", "scikit-learn", "Pandas", "Transformers"],
  },
  {
    group: "Security",
    items: ["Threat modeling", "Web exploitation", "CTFs", "Cryptography"],
  },
  {
    group: "Tooling",
    items: ["Git", "Docker", "AWS", "Linux", "CI/CD"],
  },
];

export const education = {
  school: "Placeholder University",
  degree: "B.S. in Computer Science",
  period: "2022 – 2026",
  details:
    "Relevant coursework: Algorithms, Operating Systems, Machine Learning, Computer Security, Distributed Systems. GPA / honors — placeholder.",
};

// The personal, human touch — what you're into right now.
export const currently = {
  heading: "Currently",
  note: "A rotating snapshot of what's on repeat. Swap these anytime.",
  songs: [
    { title: "Song Title", artist: "Artist" },
    { title: "Song Title", artist: "Artist" },
    { title: "Song Title", artist: "Artist" },
  ],
  watching: [
    { title: "Show / Film", note: "why you love it" },
    { title: "Show / Film", note: "why you love it" },
  ],
  reading: [{ title: "Book / Paper", note: "what it's teaching you" }],
};

/*
  Contact links are stored base64-encoded so scrapers pulling the raw HTML/JS
  bundle don't get clean, harvestable addresses. They're decoded in the browser
  only when the user actually interacts. Replace the encoded values below.

  To encode a new value in your browser console:  btoa("you@example.com")
*/
export const contactEncoded = {
  email: "aGVsbG9AaXNhYmVsbGEtdy5kZXY=", // hello@isabella-w.dev
  github: "aHR0cHM6Ly9naXRodWIuY29tL2lzYWJlbGxhLXc=", // https://github.com/isabella-w
  linkedin: "aHR0cHM6Ly9saW5rZWRpbi5jb20vaW4vaXNhYmVsbGEtdw==", // https://linkedin.com/in/isabella-w
};
