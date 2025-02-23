import type {
  Project,
  BlogPost,
  TeamMember,
  Company,
  Testimonial,
  Service,
  SiteConfig,
  Navigation,
  Career,
} from "./types";

import {
  getProjectsFromAirtable,
  getProjectBySlugFromAirtable,
  getBlogPostsFromAirtable,
  getBlogPostBySlugFromAirtable,
  getTeamFromAirtable,
  getCompaniesFromAirtable,
  getTestimonialsFromAirtable,
  getServicesFromAirtable,
  getServiceBySlugFromAirtable,
  getSiteConfigFromAirtable,
  getNavigationFromAirtable,
  getCareersFromAirtable,
} from "@/lib/airtable";

// Cache duration in milliseconds (6 hours)
const CACHE_DURATION = 6 * 60 * 60 * 1000;

// Cache storage with timestamps
type CacheEntry<T> = {
  data: T;
  timestamp: number;
};

const cache: { [key: string]: CacheEntry<any> } = {};

// Cache helper functions
function getCachedData<T>(key: string): T | null {
  const entry = cache[key];
  if (!entry) return null;

  const isExpired = Date.now() - entry.timestamp > CACHE_DURATION;
  if (isExpired) {
    delete cache[key];
    return null;
  }

  return entry.data;
}

function setCachedData<T>(key: string, data: T): void {
  cache[key] = {
    data,
    timestamp: Date.now(),
  };
}

// Project functions
export async function getProjects(view: string): Promise<Project[]> {
  const cacheKey = `projects:${view}`;
  const cached = getCachedData<Project[]>(cacheKey);
  if (cached) return cached;

  const projects = await getProjectsFromAirtable(view);
  if (projects) {
    setCachedData(cacheKey, projects);
  }
  return projects || [];
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const cacheKey = `project:${slug}`;
  const cached = getCachedData<Project>(cacheKey);
  if (cached) return cached;

  const project = await getProjectBySlugFromAirtable(slug);
  if (project) {
    setCachedData(cacheKey, project);
  }
  return project;
}

// Blog functions
export async function getBlogPosts(view: string): Promise<BlogPost[]> {
  const cacheKey = `blogPosts:${view}`;
  const cached = getCachedData<BlogPost[]>(cacheKey);
  if (cached) return cached;

  const posts = await getBlogPostsFromAirtable(view);
  if (posts) {
    setCachedData(cacheKey, posts);
  }
  return posts || [];
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPost | null> {
  const cacheKey = `blogPost:${slug}`;
  const cached = getCachedData<BlogPost>(cacheKey);
  if (cached) return cached;

  const post = await getBlogPostBySlugFromAirtable(slug);
  if (post) {
    setCachedData(cacheKey, post);
  }
  return post;
}

// Team functions
export async function getTeam(): Promise<TeamMember[]> {
  const cacheKey = "team";
  const cached = getCachedData<TeamMember[]>(cacheKey);
  if (cached) return cached;

  const team = await getTeamFromAirtable();
  if (team) {
    setCachedData(cacheKey, team);
  }
  return team || [];
}

// Company functions
export async function getCompanies(): Promise<Company[]> {
  const cacheKey = "companies";
  const cached = getCachedData<Company[]>(cacheKey);
  if (cached) return cached;

  const companies = await getCompaniesFromAirtable();
  if (companies) {
    setCachedData(cacheKey, companies);
  }
  return companies || [];
}

// Testimonial functions
export async function getTestimonials(): Promise<Testimonial[]> {
  const cacheKey = "testimonials";
  const cached = getCachedData<Testimonial[]>(cacheKey);
  if (cached) return cached;

  const testimonials = await getTestimonialsFromAirtable();
  if (testimonials) {
    setCachedData(cacheKey, testimonials);
  }
  return testimonials || [];
}

// Service functions
export async function getServices(view: string): Promise<Service[]> {
  const cacheKey = `services:${view}`;
  const cached = getCachedData<Service[]>(cacheKey);
  if (cached) return cached;

  const services = await getServicesFromAirtable(view);
  if (services) {
    setCachedData(cacheKey, services);
  }
  return services || [];
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const cacheKey = `service:${slug}`;
  const cached = getCachedData<Service>(cacheKey);
  if (cached) return cached;

  const service = await getServiceBySlugFromAirtable(slug);
  if (service) {
    setCachedData(cacheKey, service);
  }
  return service;
}

// Site config functions
export async function getSiteConfig(): Promise<SiteConfig | null> {
  const cacheKey = "siteConfig";
  const cached = getCachedData<SiteConfig>(cacheKey);
  if (cached) return cached;

  const config = await getSiteConfigFromAirtable();
  if (config) {
    setCachedData(cacheKey, config);
  }
  return config;
}

// Navigation functions
export async function getNavigation(): Promise<Navigation[]> {
  const cacheKey = "navigation";
  const cached = getCachedData<Navigation[]>(cacheKey);
  if (cached) return cached;

  const navigation = await getNavigationFromAirtable();
  if (navigation) {
    setCachedData(cacheKey, navigation);
  }
  return navigation || [];
}

// Career functions
export async function getCareers(): Promise<Career[]> {
  const cacheKey = "careers";
  const cached = getCachedData<Career[]>(cacheKey);
  if (cached) return cached;

  const careers = await getCareersFromAirtable();
  if (careers) {
    setCachedData(cacheKey, careers);
  }
  return careers || [];
}

// Cache invalidation function
export function invalidateCache(key?: string): void {
  if (key) {
    delete cache[key];
  } else {
    // Clear all cache
    Object.keys(cache).forEach((k) => delete cache[k]);
  }
}
