
export type ProjectStatus = "draft" | "published";

export interface Project {
  id?: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  category: string;
  technologies: string[];
  thumbnail: string;
  screenshots: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  status: ProjectStatus;
  problem?: string;
  solution?: string;
  features?: string[];
  challenges?: string;
  learnings?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Profile {
  name: string;
  headline: string;
  intro: string;
  about: string;
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  location: string;
  cgpa: number;
}

export interface Skill {
  id?: string;
  name: string;
  category: string;
  level?: string;
}

export interface Certificate {
  id?: string;
  name: string;
  issuer: string;
  date?: string;
  fileUrl: string;
  status?: "draft" | "published";
  createdAt?: unknown;
}
