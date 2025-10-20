
// interface PageData {
//     title?: string;
//     description?: string;
//     cover_image_url?: string;
//     cta: string;
// }

export interface Subsection {
    id: number;
    title: string;
    description: string;
    image: string;
}

export interface DistributorSection {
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
    cta: string;
    subsections: Subsection[];

    galleryItems?: {
        src: string;
        alt?: string;
        title: string;
    }[];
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

