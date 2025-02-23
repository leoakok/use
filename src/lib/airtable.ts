import Airtable from "airtable";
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

// Initialize Airtable
const base = new Airtable({
  apiKey: process.env.AIRTABLE_API_KEY,
}).base(process.env.AIRTABLE_BASE_ID!);

// Generic function to fetch data from Airtable
async function fetchFromAirtable<T>(
  tableName: string,
  options: {
    view?: string;
    sort?: { field: string; direction: "asc" | "desc" }[];
    filterByFormula?: string;
  } = {}
): Promise<T[] | null> {
  try {
    const { view = "All", sort, filterByFormula } = options;
    const records = await base(tableName)
      .select({
        view,
        ...(sort && { sort }),
        ...(filterByFormula && { filterByFormula }),
      })
      .all();

    if (!records?.length) return null;

    return records.map((record) => ({
      id: record.id,
      ...record.fields,
    })) as T[];
  } catch (error) {
    console.error(`Error fetching ${tableName}:`, error);
    return null;
  }
}

// Project functions
export async function getProjectsFromAirtable(
  view: string
): Promise<Project[] | null> {
  return fetchFromAirtable<Project>("Projects", {
    view,
    sort: [{ field: "order", direction: "asc" }],
  });
}

export async function getProjectBySlugFromAirtable(
  slug: string
): Promise<Project | null> {
  const projects = await fetchFromAirtable<Project>("Projects", {
    filterByFormula: `{slug} = '${slug}'`,
  });
  return projects?.[0] || null;
}

// Blog functions
export async function getBlogPostsFromAirtable(
  view: string
): Promise<BlogPost[]> {
  const posts = await fetchFromAirtable<BlogPost>("Blog", {
    view,
    sort: [{ field: "date", direction: "desc" }],
  });
  return posts || [];
}

export async function getBlogPostBySlugFromAirtable(
  slug: string
): Promise<BlogPost | null> {
  const posts = await fetchFromAirtable<BlogPost>("Blog", {
    filterByFormula: `{slug} = '${slug}'`,
  });
  return posts?.[0] || null;
}

// Team functions
export async function getTeamFromAirtable(): Promise<TeamMember[]> {
  const team = await fetchFromAirtable<TeamMember>("Team", {
    sort: [{ field: "order", direction: "asc" }],
  });
  return team || [];
}

// Company functions
export async function getCompaniesFromAirtable(): Promise<Company[]> {
  const companies = await fetchFromAirtable<Company>("Companies", {
    sort: [{ field: "order", direction: "asc" }],
  });
  return companies || [];
}

// Testimonial functions
export async function getTestimonialsFromAirtable(): Promise<Testimonial[]> {
  const testimonials = await fetchFromAirtable<Testimonial>("Testimonials", {
    sort: [{ field: "order", direction: "asc" }],
  });
  return testimonials || [];
}

// Service functions
export async function getServicesFromAirtable(
  view: string
): Promise<Service[]> {
  const services = await fetchFromAirtable<Service>("Services", {
    view,
    sort: [{ field: "order", direction: "asc" }],
  });
  return services || [];
}

export async function getServiceBySlugFromAirtable(
  slug: string
): Promise<Service | null> {
  const services = await fetchFromAirtable<Service>("Services", {
    filterByFormula: `{slug} = '${slug}'`,
  });
  return services?.[0] || null;
}

// Site config functions
export async function getSiteConfigFromAirtable(): Promise<SiteConfig | null> {
  const configs = await fetchFromAirtable<SiteConfig>("SiteConfig");
  return configs?.[0] || null;
}

// Navigation functions
export async function getNavigationFromAirtable(): Promise<Navigation[]> {
  const navigation = await fetchFromAirtable<Navigation>("Navigation", {
    sort: [{ field: "order", direction: "asc" }],
  });
  return navigation || [];
}

// Career functions
export async function getCareersFromAirtable(): Promise<Career[]> {
  const careers = await fetchFromAirtable<Career>("Careers");
  return careers || [];
}
