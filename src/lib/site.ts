/*
  ┌───────────────────────────────────────────────────────────────────────┐
  │  EDIT ME — the single source of truth for on-page content.            │
  │  Projects, posts, and songs can instead come from Sanity (see         │
  │  src/sanity) — the values here are the fallback used whenever the     │
  │  CMS is not configured or a fetch fails.                              │
  └───────────────────────────────────────────────────────────────────────┘
*/

export const site = {
  name: "Isabella",
  tagline:
    "Isabella is a software engineer, AI researcher and storyteller — building tools that feel alive, then telling the story of why they matter.",
  resumeUrl: "/resume.pdf", // drop your PDF into /public/resume.pdf
  links: {
    github: "https://github.com/isa9955",
    // TODO: replace with your real LinkedIn profile URL.
    linkedin: "https://www.linkedin.com/",
  },
};

/* Neon room — the scrolling wall of roles. */
export const roles = [
  "software engineer",
  "storyteller",
  "ai engineer",
  "student",
  "researcher",
];

/* Garden pathway — one stone label per thing I am.
   `top`/`left` are percentages within the tall pathway image;
   `size` picks the label's type scale. */
export interface PathwayStone {
  text: string;
  top: number;
  left: number;
  size: "lg" | "md" | "sm";
}

export const pathwayStones: PathwayStone[] = [
  { text: "UIC Computer Science student.", top: 14, left: 50, size: "lg" },
  { text: "Hackathon lover.", top: 29, left: 58, size: "lg" },
  {
    text: "Sports Biomechanics researcher + SWE at Shirley Ryan Ability Lab x UIC.",
    top: 44,
    left: 47,
    size: "sm",
  },
  { text: "Prev. SWE sprintern @ IDOT x UIC.", top: 59, left: 56, size: "md" },
  {
    text: "Fitness Enthusiast (Boxing + Rock Climbing).",
    top: 74,
    left: 45,
    size: "md",
  },
  { text: "Break Through Tech AI Fellow.", top: 89, left: 53, size: "lg" },
];

export interface Project {
  kicker: string; // e.g. "IDOT SPRINTERNSHIP"
  title: string;
  blurb: string;
  tags: string[];
  year: string;
  /** Card color scheme on the dark rail. */
  palette: "moss" | "rust";
  href?: string;
}

export const projects: Project[] = [
  {
    kicker: "IDOT SPRINTERNSHIP",
    title: "Email Parser for IDOT",
    blurb:
      "An intelligent pipeline that reads inbound Illinois DOT emails, extracts structured intent, and routes them automatically — turning an inbox into a clean data stream.",
    tags: ["Python", "NLP", "Automation"],
    year: "2025",
    palette: "moss",
  },
  {
    kicker: "WILDHACKS",
    title: "Pill Guard",
    blurb:
      "A hackathon-born safety tool that helps people track medications and catch dangerous drug interactions before they happen — built in 24 hours, designed to keep going.",
    tags: ["React", "Health", "24h build"],
    year: "2025",
    palette: "rust",
  },
];

export const skills = [
  "Python",
  "TypeScript",
  "React",
  "Next.js",
  "PyTorch",
  "TensorFlow",
  "Node.js",
  "PostgreSQL",
  "LangChain",
  "AWS",
  "Docker",
  "Java",
  "C++",
  "Git",
  "Pandas",
  "Figma",
  "Tailwind",
  "NLP",
];

export interface Song {
  title: string;
  artist: string;
  /** Optional cover art path under /public (e.g. /covers/style.jpg). */
  cover?: string;
}

export const songs: Song[] = [
  {
    title: "Lose My Mind",
    artist: "Don Toliver ft. Doja Cat",
    cover: "/covers/lose-my-mind.jpeg",
  },
  {
    title: "All The Stars",
    artist: "Kendrick Lamar & SZA",
    cover: "/covers/all-the-stars.jpeg",
  },
  { title: "GIRLS", artist: "The Kid LAROI", cover: "/covers/girls.jpeg" },
  { title: "Nokia", artist: "Drake", cover: "/covers/nokia.jpg" },
  { title: "Style", artist: "Taylor Swift", cover: "/covers/style.jpeg" },
];

export interface Post {
  title: string;
  date: string; // display form, e.g. "MAR 2025"
  href: string;
}

export const posts: Post[] = [
  {
    title: "What building an email parser taught me about intent",
    date: "MAR 2025",
    href: "#",
  },
  {
    title: "24 hours, one idea: the making of Pill Guard",
    date: "FEB 2025",
    href: "#",
  },
  {
    title: "Why every engineer should learn to tell a story",
    date: "JAN 2025",
    href: "#",
  },
];
