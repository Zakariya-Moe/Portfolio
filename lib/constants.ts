import type { NavItem, SocialLink } from "@/types";

export const SITE = {
  name: "Ahmed Mohamud",
  role: "Frontend Engineer",
  tagline: "Building interfaces that feel inevitable.",
  description:
    "Portfolio of Ahmed Mohamud — frontend engineer focused on design systems, performance, and interfaces people actually want to use.",
  url: "https://ahmed.dev",
  email: "hello@ahmed.dev",
  location: "Alpharetta, GA",
} as const;

export const NAV: NavItem[] = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/#contact" },
];

export const SOCIALS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com", handle: "@ahmed" },
  { label: "LinkedIn", href: "https://linkedin.com", handle: "/in/ahmed" },
  { label: "X", href: "https://x.com", handle: "@ahmed" },
  { label: "Email", href: "mailto:hello@ahmed.dev", handle: "hello@ahmed.dev" },
];
