export interface Subsection {
    id: number;
    title: string;
    slug: string;
    sequence: number;
    description: string;
    image: string | null;
  }
  
  export interface HomeSection {
    id: number;
    website_id: number;
    page_id: number;
    sequence: number;
    title: string;
    shortDescription: string;
    longDescription: string;
    image: string;
    tumbImage: string | null;
    bannerImage: string | null;
    file: string | null;
    slug: string;
    metaTitle: string;
    metaKeyword: string;
    metaDescription: string;
    status: "active" | "inactive";
    createdAt: string;
    updatedAt: string;
    subsections: Subsection[];
    cta: string;
  }
  
  export interface ClientTestimonial {
    client_designation: string;
    client_name: string;
    company_name: string;
    content: string;
    cta: string;
    excerpt: string;
    image_url: string | null;
    sequence: number;
    slug: string;
    status: "active" | "inactive";
    title: string;
    uuid: string;
    video_url: string | null;
    website_id: number;
  }
  