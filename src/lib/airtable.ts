import Airtable from "airtable";

// Initialize Airtable
const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base(
  process.env.AIRTABLE_BASE_ID!
);

// Types
export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  challenge?: string;
  solution?: string;
  outcome?: string;
  coverImage: Airtable.Attachment;
  images?: Airtable.Attachment[];
  category: string;
  year: string;
  client?: string;
  services: string[];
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
  readTime: string;
  author: {
    name: string;
    role: string;
    image: Airtable.Attachment;
  };
  featured: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: Airtable.Attachment;
  order: number;
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
  };
}

export interface Company {
  id: string;
  name: string;
  logo: Airtable.Attachment;
  url: string;
  slug: string;
  order: number;
}

export interface Testimonial {
  id: string;
  quote: string;
  slug: string | null;
  author: string;
  role: string;
  company: string;
  image: Airtable.Attachment;
  featured: boolean | null;
  order: number;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  icon: Airtable.Attachment;
  coverImage: Airtable.Attachment;
  features: string[];
  order: number;
}

// New interfaces for additional content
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

// Fetch functions
export async function getProjects(): Promise<Project[]> {
  const records = await base("Projects").select().all();
  return records.map((record) => ({
    id: record.id,
    title: record.get("Title") as string,
    slug: record.get("Slug") as string,
    description: record.get("Description") as string,
    coverImage: (record.get("CoverImage") as Airtable.Attachment[])[0],
    featured: record.get("Featured") as boolean,
    order: record.get("Order") as number,
    category: record.get("Category") as string,
    year: record.get("Year") as string,
    client: record.get("Client") as string,
    services: record.get("Services") as string[],
  }));
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const records = await base("Projects")
    .select({
      filterByFormula: `{Slug} = '${slug}'`,
    })
    .all();

  if (!records.length) return null;

  const record = records[0];
  const coverImage = record.get("CoverImage") as Airtable.Attachment[];
  const images = record.get("Images") as Airtable.Attachment[];
  const testimonialImage = record.get(
    "TestimonialImage"
  ) as Airtable.Attachment[];
  return {
    id: record.id,
    title: record.get("Title") as string,
    slug: record.get("Slug") as string,
    description: record.get("Description") as string,
    challenge: record.get("Challenge") as string,
    solution: record.get("Solution") as string,
    outcome: record.get("Outcome") as string,
    coverImage: coverImage?.[0],
    images: images,
    category: record.get("Category") as string,
    year: record.get("Year") as string,
    client: record.get("Client") as string,
    services: record.get("Services") as string[],
    testimonial: testimonialImage
      ? {
          quote: record.get("TestimonialQuote") as string,
          author: record.get("TestimonialAuthor") as string,
          role: record.get("TestimonialRole") as string,
          image: testimonialImage?.[0],
        }
      : undefined,
    featured: record.get("Featured") as boolean,
    order: record.get("Order") as number,
  };
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const records = await base("Blog Posts").select().all();
  return records
    .map((record) => {
      const coverImages = record.get("CoverImage") as Airtable.Attachment[];
      const authorImages = record.get("AuthorImage") as Airtable.Attachment[];

      if (!coverImages || coverImages.length === 0) {
        console.warn(
          `Skipping blog post ${record.get("Title")} - no cover image found`
        );
        return null;
      }

      return {
        id: record.id,
        title: record.get("Title") as string,
        slug: record.get("Slug") as string,
        description: record.get("Description") as string,
        content: record.get("Content") as string,
        coverImage: coverImages[0],
        category: record.get("Category") as string,
        date: record.get("Date") as string,
        readTime: record.get("ReadTime") as string,
        author: {
          name: record.get("AuthorName") as string,
          role: record.get("AuthorRole") as string,
          image: authorImages?.[0],
        },
        featured: (record.get("Featured") as boolean) || false,
      };
    })
    .filter((post): post is BlogPost => post !== null);
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPost | null> {
  const records = await base("Blog Posts")
    .select({
      filterByFormula: `{Slug} = '${slug}'`,
    })
    .all();

  if (!records.length) return null;

  const record = records[0];
  const coverImages = record.get("CoverImage") as Airtable.Attachment[];
  const authorImages = record.get("AuthorImage") as Airtable.Attachment[];

  if (!coverImages || coverImages.length === 0) {
    console.warn(`Blog post ${record.get("Title")} has no cover image`);
    return null;
  }

  return {
    id: record.id,
    title: record.get("Title") as string,
    slug: record.get("Slug") as string,
    description: record.get("Description") as string,
    content: record.get("Content") as string,
    coverImage: coverImages[0],
    category: record.get("Category") as string,
    date: record.get("Date") as string,
    readTime: record.get("ReadTime") as string,
    author: {
      name: record.get("AuthorName") as string,
      role: record.get("AuthorRole") as string,
      image: authorImages?.[0],
    },
    featured: (record.get("Featured") as boolean) || false,
  };
}

export async function getTeamFromAirtable(): Promise<TeamMember[]> {
  try {
    const records = await base("Team")
      .select({
        sort: [{ field: "Order", direction: "asc" }],
      })
      .all();

    return records.map((record) => {
      const photos = record.get("Photo") as Airtable.Attachment[];

      return {
        id: record.id,
        name: record.get("Full Name") as string,
        role: record.get("Role") as string,
        bio: record.get("Bio") as string,
        photo: photos[0] as Airtable.Attachment,
        order: record.get("Order") as number,
        socialLinks: {
          linkedin: record.get("LinkedIn") as string,
          twitter: record.get("Twitter") as string,
        },
      };
    });
  } catch (error) {
    console.error("Error fetching team from Airtable:", error);
    return [];
  }
}

export async function getCompaniesFromAirtable(): Promise<Company[]> {
  try {
    const records = await base("Companies")
      .select({
        sort: [{ field: "Order", direction: "asc" }],
      })
      .all();

    console.log("Found records:", records.length);

    // Filter and map records to only include companies with logos
    return records
      .map((record) => {
        const logo = record.get("Logo") as Airtable.Attachment[];
        if (!logo || logo.length === 0) {
          console.warn(
            `Skipping company ${record.get("Company Name")} - no logo found`
          );
          return null;
        }

        return {
          id: record.id,
          name: record.get("Company Name") as string,
          logo: logo[0] as Airtable.Attachment,
          url: record.get("Website") as string,
          slug: record.get("Slug") as string,
          order: record.get("Order") as number,
        };
      })
      .filter((company): company is Company => company !== null); // Remove null entries
  } catch (error) {
    console.error("Error fetching companies from Airtable:", error);
    if (error instanceof Error) {
      console.error("Error details:", error.message);
    }
    return [];
  }
}

// Blog fetching functions
export async function getBlogPostsFromAirtable(): Promise<BlogPost[]> {
  try {
    const records = await base("Blog Posts")
      .select({
        sort: [{ field: "Date", direction: "desc" }],
        view: "All",
      })
      .all();

    return records
      .map((record) => {
        const coverImages = record.get("CoverImage") as Airtable.Attachment[];

        if (!coverImages || coverImages.length === 0) {
          console.warn(
            `Skipping blog post ${record.get("Title")} - no cover image found`
          );
          return null;
        }

        return {
          id: record.id,
          title: record.get("Title") as string,
          slug: record.get("Slug") as string,
          description: record.get("Description") as string,
          coverImage: coverImages[0],
          category: record.get("Category") as string,
          date: record.get("Date") as string,
          readTime: record.get("ReadTime") as string,
          author: {
            name: record.get("AuthorName") as string,
            role: record.get("AuthorRole") as string,
          },
          featured: (record.get("Featured") as boolean) || false,
        };
      })
      .filter((post): post is BlogPost => post !== null);
  } catch (error) {
    console.error("Error fetching blog posts from Airtable:", error);
    return [];
  }
}

export async function getBlogPostBySlugFromAirtable(
  slug: string
): Promise<BlogPost | null> {
  try {
    const records = await base("Blog Posts")
      .select({
        filterByFormula: `{Slug} = '${slug}'`,
        view: "Single",
      })
      .all();

    if (!records.length) return null;

    const record = records[0];
    const coverImages = record.get("CoverImage") as Airtable.Attachment[];
    const authorImages = record.get("AuthorImage") as Airtable.Attachment[];

    if (!coverImages || coverImages.length === 0) {
      console.warn(`Blog post ${record.get("Title")} has no cover image`);
      return null;
    }

    return {
      id: record.id,
      title: record.get("Title") as string,
      slug: record.get("Slug") as string,
      description: record.get("Description") as string,
      content: record.get("Content") as string,
      coverImage: coverImages[0],
      category: record.get("Category") as string,
      date: record.get("Date") as string,
      readTime: record.get("ReadTime") as string,
      author: {
        name: record.get("AuthorName") as string,
        role: record.get("AuthorRole") as string,
        image: authorImages?.[0],
      },
      featured: (record.get("Featured") as boolean) || false,
    };
  } catch (error) {
    console.error("Error fetching blog post from Airtable:", error);
    return null;
  }
}

// Project fetching functions
export async function getProjectsFromAirtable(): Promise<Project[] | null> {
  try {
    const records = await base("Projects")
      .select({
        sort: [{ field: "Order", direction: "asc" }],
        view: "All",
      })
      .all();

    return records
      .map((record) => {
        const image = record.get("CoverImage") as Airtable.Attachment[];
        return {
          id: record.id,
          title: record.get("Title") as string,
          slug: record.get("Slug") as string,
          description: record.get("Description") as string,
          coverImage: image[0],
          category: record.get("Category") as string,
          services: (record.get("Services") as string[]) || [],
          featured: (record.get("Featured") as boolean) || false,
          order: (record.get("Order") as number) || 0,
        };
      })
      .filter((project): project is Project => project !== null);
  } catch (error) {
    console.error("Error fetching projects from Airtable:", error);
    return null;
  }
}

export async function getProjectBySlugFromAirtable(
  slug: string
): Promise<Project | null> {
  try {
    const records = await base("Projects")
      .select({
        filterByFormula: `{Slug} = '${slug}'`,
        view: "Single",
      })
      .all();

    if (!records.length) return null;

    const record = records[0];
    const image = record.get("CoverImage") as Airtable.Attachment[];
    const images = record.get("Images") as Airtable.Attachment[];
    const testimonialImage = record.get(
      "TestimonialImage"
    ) as Airtable.Attachment[];

    return {
      id: record.id,
      title: record.get("Title") as string,
      slug: record.get("Slug") as string,
      description: record.get("Description") as string,
      challenge: record.get("Challenge") as string,
      solution: record.get("Solution") as string,
      outcome: record.get("Outcome") as string,
      coverImage: image[0],
      images: images || [],
      category: record.get("Category") as string,
      year: record.get("Year") as string,
      client: record.get("Client") as string,
      services: (record.get("Services") as string[]) || [],
      testimonial: record.get("TestimonialAuthor")
        ? {
            quote: record.get("TestimonialQuote") as string,
            author: record.get("TestimonialAuthor") as string,
            role: record.get("TestimonialRole") as string,
            image: testimonialImage?.[0],
          }
        : undefined,
      featured: (record.get("Featured") as boolean) || false,
      order: (record.get("Order") as number) || 0,
    };
  } catch (error) {
    console.error("Error fetching project from Airtable:", error);
    return null;
  }
}

// Testimonial fetching functions
export async function getTestimonialsFromAirtable(): Promise<Testimonial[]> {
  try {
    const records = await base("Testimonials")
      .select({
        sort: [{ field: "Order", direction: "asc" }],
        view: "Featured",
      })
      .all();

    return records
      .map((record) => {
        const image = record.get("Image") as Airtable.Attachment[];
        if (!image || image.length === 0) {
          console.warn(
            `Skipping testimonial from ${record.get("Author")} - no image found`
          );
          return null;
        }

        return {
          id: record.id,
          quote: record.get("Quote") as string,
          author: record.get("Author") as string,
          role: record.get("Role") as string,
          company: record.get("Company") as string,
          slug: record.get("Slug") as string | null,
          image: image[0],
          order: (record.get("Order") as number) || 0,
        };
      })
      .filter(
        (testimonial): testimonial is Testimonial => testimonial !== null
      );
  } catch (error) {
    console.error("Error fetching testimonials from Airtable:", error);
    return [];
  }
}

// Service fetching functions
export async function getServicesFromAirtable(): Promise<Service[]> {
  try {
    const records = await base("Services")
      .select({
        sort: [{ field: "Order", direction: "asc" }],
        view: "All",
      })
      .all();

    return records
      .map((record) => {
        const icon = record.get("Icon") as Airtable.Attachment[];
        const coverImage = record.get("CoverImage") as Airtable.Attachment[];

        return {
          id: record.id,
          title: record.get("Title") as string,
          slug: record.get("Slug") as string,
          description: record.get("Description") as string,
          longDescription: record.get("LongDescription") as string,
          icon: icon?.[0],
          coverImage: coverImage?.[0],
          features: (record.get("Features") as string[]) || [],
          order: (record.get("Order") as number) || 0,
        };
      })
      .filter((service): service is Service => service !== null);
  } catch (error) {
    console.error("Error fetching services from Airtable:", error);
    return [];
  }
}

export async function getServiceBySlugFromAirtable(
  slug: string
): Promise<Service | null> {
  try {
    const records = await base("Services")
      .select({
        filterByFormula: `{Slug} = '${slug}'`,
        view: "Single",
      })
      .all();

    if (!records.length) return null;

    const record = records[0];
    const icon = record.get("Icon") as Airtable.Attachment[];
    const coverImage = record.get("CoverImage") as Airtable.Attachment[];

    if (!icon || icon.length === 0) {
      console.warn(`Service ${record.get("Title")} has no icon`);
      return null;
    }

    return {
      id: record.id,
      title: record.get("Title") as string,
      slug: record.get("Slug") as string,
      description: record.get("Description") as string,
      longDescription: record.get("LongDescription") as string,
      icon: icon[0],
      coverImage: coverImage?.[0],
      features: (record.get("Features") as string[]) || [],
      order: (record.get("Order") as number) || 0,
    };
  } catch (error) {
    console.error("Error fetching service from Airtable:", error);
    return null;
  }
}

// New fetch functions
export async function getSiteConfig(): Promise<SiteConfig | null> {
  const records = await base("Site Config").select().all();
  if (!records.length) return null;

  const record = records[0];
  return {
    id: record.id,
    siteName: record.get("Site Name") as string,
    siteDescription: record.get("Site Description") as string,
    contactEmail: record.get("Contact Email") as string,
    socialLinks: {
      twitter: record.get("Twitter") as string,
      linkedin: record.get("LinkedIn") as string,
      github: record.get("GitHub") as string,
    },
    heroTitle: record.get("Hero Title") as string,
    heroDescription: record.get("Hero Description") as string,
  };
}

export async function getNavigation(): Promise<Navigation[]> {
  const records = await base("Navigation")
    .select({
      sort: [{ field: "Order", direction: "asc" }],
    })
    .all();

  return records.map((record) => ({
    id: record.id,
    label: record.get("Label") as string,
    path: record.get("Path") as string,
    order: record.get("Order") as number,
    parentId: record.get("Parent") as string,
  }));
}

export async function getCareers(): Promise<Career[]> {
  const records = await base("Careers")
    .select({
      sort: [{ field: "Order", direction: "asc" }],
    })
    .all();

  return records.map((record) => ({
    id: record.id,
    title: record.get("Title") as string,
    description: record.get("Description") as string,
    type: record.get("Type") as string,
    location: record.get("Location") as string,
    formUrl: record.get("Form URL") as string,
  }));
}
