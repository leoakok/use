import type { Attachment } from "airtable";
import type { IconType } from "react-icons";

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  challenge?: string;
  solution?: string;
  outcome?: string;
  coverImage: Attachment[];
  images?: Attachment[];
  category: string;
  year: string;
  client?: string;
  services: string[];
  testimonialQuote?: string;
  testimonialAuthor?: string;
  testimonialRole?: string;
  testimonialImage?: Attachment[];
  order: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  description: string;
  content?: string;
  coverImage: Attachment[];
  category: string;
  date: string;
  readTime: string;
  authorName?: string;
  authorRole?: string;
  authorImage?: Attachment[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: Attachment[];
  order: number;
  linkedin: string;
  twitter?: string;
}

export interface Company {
  id: string;
  name: string;
  logo: Attachment[];
  url?: string;
  slug: string;
  order: number;
}

export interface Testimonial {
  id: string;
  quote: string;
  slug?: string;
  author: string;
  role: string;
  company: string;
  image: Attachment[];
  order: number;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  icon: Attachment[];
  coverImage: Attachment[];
  features: string[];
  order: number;
}

export interface SiteConfig {
  id: string;
  siteName: string;
  siteDescription: string;
  contactEmail: string;
  socialLinks: {
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
  heroTitle: string;
  heroDescription: string;
}

export interface Navigation {
  id: string;
  label: string;
  path: string;
  order: number;
  parentId?: string;
}

export interface Career {
  id: string;
  title: string;
  description: string;
  type: string;
  location: string;
  formUrl: string;
}

export interface Badge {
  id: string;
  name: string;
  image: IconType;
  url: string;
}

export interface EventType {
  id: number;
  title: string;
  slug: string;
  length: number;
  description: string;
  hidden: boolean;
}
