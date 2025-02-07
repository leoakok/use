import {
  getTeamFromAirtable,
  getCompaniesFromAirtable,
  getBlogPostsFromAirtable,
  getBlogPostBySlugFromAirtable,
  getProjectsFromAirtable,
  getProjectBySlugFromAirtable,
} from "./airtable";
import Airtable from "airtable";
import { SiAirtable } from "react-icons/si";
import { IconType } from "react-icons";

// Types
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: Airtable.Attachment;
  order: number;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  coverImage: Airtable.Attachment;
  category: string;
  year?: string;
  client?: string;
  challenge?: string;
  solution?: string;
  outcome?: string;
  services: string[];
  images?: (string | Airtable.Attachment)[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
    image: Airtable.Attachment;
  };
  featured: boolean;
  order: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  coverImage: Airtable.Attachment;
  category: string;
  date: string;
  author: {
    name: string;
    role: string;
    image: Airtable.Attachment;
  };
  readTime: string;
  featured: boolean;
}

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

// Data fetching functions (to be replaced with Airtable functions)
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
  try {
    const airtableProjects = await getProjectsFromAirtable();
    if (airtableProjects) {
      return airtableProjects;
    }
  } catch (error) {
    console.error(
      "Error fetching projects from Airtable, using fallback data:",
      error
    );
  }

  // Fallback to static data if Airtable fetch fails
  return [];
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
  try {
    const airtablePosts = await getBlogPostsFromAirtable();
    if (airtablePosts.length > 0) {
      return airtablePosts;
    }
  } catch (error) {
    console.error(
      "Error fetching blog posts from Airtable, using fallback data:",
      error
    );
  }

  // Fallback to static data if Airtable fetch fails
  return [];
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
