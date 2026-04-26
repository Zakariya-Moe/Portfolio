export type Project = {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  image?: string;
  github?: string;
  live?: string;
  featured: boolean;
  year: number;
  role: string;
  timeline: string;
  highlights: string[];
};

export type SkillCategory = {
  label: string;
  items: Skill[];
};

export type Skill = {
  name: string;
  level?: "primary" | "fluent" | "working";
};

export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  handle: string;
};

export type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

export type ContactResponse =
  | { ok: true }
  | { ok: false; error: string };
