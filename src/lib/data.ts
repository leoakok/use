import { unsplashImages } from "./unsplash";
import {
  getTeamFromAirtable,
  getCompaniesFromAirtable,
  getBlogPostsFromAirtable,
  getBlogPostBySlugFromAirtable,
  getProjectsFromAirtable,
  getProjectBySlugFromAirtable,
} from "./airtable";
import Airtable from "airtable";
import { cache } from "react";
import { SiAirtable } from "react-icons/si";
import { IconType } from "react-icons/lib";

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

// Demo Data
/* export const team: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'Design Director',
    bio: 'Sarah leads our design team with over 15 years of experience in digital product design. Her philosophy combines Dieter Rams\' principles with modern digital needs.',
    image: unsplashImages.team.sarah,
    order: 1,
  },
  {
    id: '2',
    name: 'Marcus Reid',
    role: 'Technical Lead',
    bio: 'Marcus brings technical excellence to our design implementations, ensuring our work maintains its integrity across all platforms and devices.',
    image: unsplashImages.team.marcus,
    order: 2,
  },
  {
    id: '3',
    name: 'Anna Kowalski',
    role: 'Brand Strategist',
    bio: 'Anna helps our clients discover and articulate their unique voice, creating brand systems that are both beautiful and functional.',
    image: unsplashImages.team.anna,
    order: 3,
  },
  {
    id: '4',
    name: 'David Park',
    role: 'UX Researcher',
    bio: 'David\'s research-driven approach ensures our design decisions are grounded in real user needs and behaviors.',
    image: unsplashImages.team.david,
    order: 4,
  },
] */

/* export const projects: Project[] = [
  {
    id: "1",
    title: "Digital Minimalism",
    slug: "digital-minimalism",
    description: "A study in reduction and clarity for a financial platform.",
    image: unsplashImages.portfolio.digitalMinimalism,
    category: "UI/UX Design",
    year: "2024",
    client: "FinanceCore",
    challenge:
      "The client's existing financial platform was cluttered with features, making it difficult for users to complete basic tasks. The challenge was to simplify the interface while maintaining all necessary functionality.",
    solution:
      "We applied Dieter Rams' principles to strip away unnecessary elements and create a clear visual hierarchy. Each screen was redesigned to focus on one primary task, with secondary functions thoughtfully organized in an intuitive manner.",
    outcome:
      "The redesigned platform saw a 40% improvement in task completion rates and a 25% reduction in customer support inquiries. User satisfaction scores increased by 60%.",
    services: ["UX Research", "UI Design", "Design System"],
    images: unsplashImages.portfolio.projectImages,
    testimonial: {
      quote:
        "Their commitment to simplicity transformed our platform. Users can now complete tasks in half the time.",
      author: "Sarah Johnson",
      role: "CPO",
      image: unsplashImages.testimonials.client1,
    },
    featured: true,
    order: 1,
  },
  {
    id: "2",
    title: "Functional Beauty",
    slug: "functional-beauty",
    description:
      "Brand system built on mathematical proportions and grid systems.",
    image: unsplashImages.portfolio.functionalBeauty,
    category: "Brand Identity",
    year: "2023",
    client: "BrandCo",
    challenge:
      "The client needed a brand system that could scale across multiple touchpoints while maintaining consistency and clarity.",
    solution:
      "We developed a modular design system based on mathematical proportions, ensuring harmony across all brand expressions.",
    outcome:
      "The new brand system reduced design time by 50% and increased brand recognition by 35% in market research.",
    services: ["Brand Strategy", "Visual Identity", "Design System"],
    images: unsplashImages.portfolio.projectImages,
    featured: true,
    order: 2,
  },
  {
    id: "3",
    title: "Less But Better",
    slug: "less-but-better",
    description: "Simplifying complex workflows through strategic reduction.",
    image: unsplashImages.portfolio.lessBetter,
    category: "Digital Strategy",
    year: "2023",
    client: "TechStart",
    challenge:
      "A complex enterprise software needed simplification without losing its powerful functionality.",
    solution:
      "Through careful analysis and user research, we identified core workflows and redesigned the interface around these key tasks.",
    outcome:
      "User onboarding time decreased by 60% while feature adoption increased by 45%.",
    services: ["UX Strategy", "Interface Design", "User Research"],
    images: unsplashImages.portfolio.projectImages,
    featured: true,
    order: 3,
  },
]; */

/* export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Principles of Good Design",
    slug: "principles-of-good-design",
    description:
      "Exploring Dieter Rams' ten principles of good design and their relevance in the digital age.",
    content: "Full article content here...",
    coverImage: unsplashImages.blog.principles,
    category: "Design Theory",
    date: "Mar 15, 2024",
    author: {
      name: "Sarah Chen",
      role: "Design Director",
      image: unsplashImages.team.sarah,
    },
    readTime: "6 min read",
    featured: true,
  },
  {
    id: "2",
    title: "Minimalism in Digital Interfaces",
    slug: "minimalism-in-digital-interfaces",
    description:
      "How reduction and clarity can improve user experience and interface design.",
    content: "Full article content here...",
    coverImage: unsplashImages.blog.minimalism,
    category: "UI/UX",
    date: "Mar 10, 2024",
    author: {
      name: "Marcus Reid",
      role: "Technical Lead",
      image: unsplashImages.team.marcus,
    },
    readTime: "4 min read",
    featured: true,
  },
  {
    id: "3",
    title: "The Power of White Space",
    slug: "power-of-white-space",
    description:
      "Understanding the role of negative space in creating balanced and effective designs.",
    content: "Full article content here...",
    coverImage: unsplashImages.blog.whiteSpace,
    category: "Design Principles",
    date: "Mar 5, 2024",
    author: {
      name: "Anna Kowalski",
      role: "Brand Strategist",
      image: unsplashImages.team.anna,
    },
    readTime: "5 min read",
    featured: true,
  },
]; */

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "Their commitment to simplicity transformed our platform. Users can now complete tasks in half the time.",
    author: "Sarah Johnson",
    role: "CPO",
    company: "FinanceCore",
    image: unsplashImages.testimonials.client1,
    featured: true,
  },
  {
    id: "2",
    quote:
      "The design system they created has become the foundation of our brand. It's both beautiful and incredibly functional.",
    author: "Michael Chen",
    role: "CEO",
    company: "BrandCo",
    image: unsplashImages.testimonials.client2,
    featured: true,
  },
  {
    id: "3",
    quote:
      "Working with them was a masterclass in reduction. They helped us focus on what truly matters.",
    author: "Emma Rodriguez",
    role: "Founder",
    company: "TechStart",
    image: unsplashImages.testimonials.client3,
    featured: true,
  },
];

/* export const companies = [];
 */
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

export async function getFeaturedTestimonials(): Promise<Testimonial[]> {
  return testimonials.filter((testimonial) => testimonial.featured);
}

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
