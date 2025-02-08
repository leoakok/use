import {
  getTeamFromAirtable,
  getCompaniesFromAirtable,
  getBlogPostsFromAirtable,
  getBlogPostBySlugFromAirtable,
  getProjectsFromAirtable,
  getProjectBySlugFromAirtable,
  getProjects,
  getBlogPosts,
  getSiteConfig,
  getNavigation,
  type Project,
  type BlogPost,
  type TeamMember,
  type SiteConfig,
  type Navigation,
} from "./airtable";
import Airtable from "airtable";
import { SiAirtable } from "react-icons/si";
import { IconType } from "react-icons";

// Types
export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  image: string;
  featured: boolean;
}

export interface Company {
  id: string;
  name: string;
  logo: Airtable.Attachment;
  url: string;
  slug: string;
  order: number;
}

export interface Badge {
  id: string;
  name: string;
  image: IconType;
  url: string;
}

export const badges: Badge[] = [
  {
    id: "1",
    name: "Airtable Services Partner",
    image: SiAirtable,
    url: "https://ecosystem.airtable.com/consultants/useefficiently/",
  },
];

// Re-export types
export type {
  Project,
  BlogPost,
  TeamMember,
  SiteConfig,
  Navigation,
};

// Centralized data fetching with caching
let projectsCache: Project[] | null = null;
let blogPostsCache: BlogPost[] | null = null;
let teamCache: TeamMember[] | null = null;
let siteConfigCache: SiteConfig | null = null;
let navigationCache: Navigation[] | null = null;

export async function getTeam(): Promise<TeamMember[]> {
  try {
    const airtableTeam = await getTeamFromAirtable();
    if (airtableTeam.length > 0) {
      return airtableTeam;
    }
  } catch (error) {
    console.error(
      "Error fetching team from Airtable, using fallback data:",
      error
    );
  }

  // Fallback data if Airtable fetch fails
  //return team.sort((a, b) => a.order - b.order)
  return [];
}

export async function getAllProjects(): Promise<Project[]> {
  if (!projectsCache) {
    projectsCache = await getProjects();
  }
  return projectsCache;
}

export async function getFeaturedProjects(): Promise<Project[]> {
  try {
    const airtableProjects = await getProjectsFromAirtable();
    if (airtableProjects) {
      return airtableProjects.filter((project) => project.featured);
    }
  } catch (error) {
    console.error(
      "Error fetching featured projects from Airtable, using fallback data:",
      error
    );
  }

  // Fallback to static data if Airtable fetch fails
  return [];
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const airtableProject = await getProjectBySlugFromAirtable(slug);
    if (airtableProject) {
      return airtableProject;
    }
  } catch (error) {
    console.error(
      "Error fetching project from Airtable, using fallback data:",
      error
    );
  }

  // Fallback to static data if Airtable fetch fails
  return null;
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  if (!blogPostsCache) {
    blogPostsCache = await getBlogPosts();
  }
  return blogPostsCache;
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPost | null> {
  try {
    const airtablePost = await getBlogPostBySlugFromAirtable(slug);
    if (airtablePost) {
      return airtablePost;
    }
  } catch (error) {
    console.error(
      "Error fetching blog post from Airtable, using fallback data:",
      error
    );
  }

  // Fallback to static data if Airtable fetch fails
  return null;
}

/* export async function getFeaturedTestimonials(): Promise<Testimonial[]> {
  return testimonials.filter((testimonial) => testimonial.featured);
} */

export async function getCompanies(): Promise<Company[]> {
  try {
    console.log("Fetching companies from Airtable...");
    const companies = await getCompaniesFromAirtable();
    console.log("Companies fetched:", companies.length);
    if (companies.length > 0) {
      return companies;
    } else {
      console.log("No companies found in Airtable");
    }
  } catch (error) {
    console.error("Error fetching companies from Airtable:", error);
  }

  // Return empty array if Airtable fetch fails
  return [];
}

export async function getBadges(): Promise<Badge[]> {
  return badges;
}

export async function getFeaturedBlogPosts(): Promise<BlogPost[]> {
  try {
    const allPosts = await getBlogPostsFromAirtable();
    // For now, return the first 3 posts as featured
    return allPosts.slice(0, 3);
  } catch (error) {
    console.error(
      "Error fetching featured blog posts from Airtable, using fallback data:",
      error
    );
  }

  // Fallback to static data if Airtable fetch fails
  return [];
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  if (!teamCache) {
    teamCache = await getTeam();
  }
  return teamCache;
}

export async function getSiteConfiguration(): Promise<SiteConfig | null> {
  if (!siteConfigCache) {
    siteConfigCache = await getSiteConfig();
  }
  return siteConfigCache;
}

export async function getNavigationItems(): Promise<Navigation[]> {
  if (!navigationCache) {
    navigationCache = await getNavigation();
  }
  return navigationCache;
}

// Single item fetchers (no caching needed)
export async function getProjectBySlugWithCache(slug: string): Promise<Project | null> {
  const projects = await getAllProjects();
  return projects.find((p) => p.slug === slug) || getProjectBySlug(slug);
}

export async function getBlogPostBySlugWithCache(slug: string): Promise<BlogPost | null> {
  const posts = await getAllBlogPosts();
  return posts.find((p) => p.slug === slug) || getBlogPostBySlug(slug);
}

// Cache invalidation (use when needed)
export function invalidateCache() {
  projectsCache = null;
  blogPostsCache = null;
  teamCache = null;
  siteConfigCache = null;
  navigationCache = null;
}
