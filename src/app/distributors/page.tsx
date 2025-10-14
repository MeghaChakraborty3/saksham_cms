
import React from "react";
import { fetchDistributorData, fetchSingleTestimonial } from "@/services/distributor.service";
import ClientTestimonial from "@/components/distributors/clientTestimonial"; // ✅ Capitalized
import PartnerWithUs from "@/components/distributors/partnerWithUs"; // ✅ Capitalized
import DistributorNetwork from "@/components/distributors/distributorNetwork";
import OurCatalogue from "@/components/distributors/catalogue";

interface PageData {
  title?: string;
  description?: string;
  cover_image_url?: string;
  cta: string;
}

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
interface DistributorResponse {
  pagedata?: PageData;
  pageItemdataWithSubsection?: DistributorSection[];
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

export default async function Distributors() {
  let distributorPageData: PageData | null = null;
  let distributorSectionData: DistributorSection[] = [];
  let testimonialData: ClientTestimonial[] = [];

  try {
    const response: DistributorResponse = await fetchDistributorData("706d764e-6564-415a-b7b4-93c6a2b7fd20");
    distributorPageData = response?.pagedata ?? null;
    distributorSectionData = response?.pageItemdataWithSubsection ?? [];
  } catch (error) {
    console.error("Error fetching distributor data:", error);
  }

  const partnerWithUsData = distributorSectionData.find((i) => i.slug === "why-partner-with-us-2");


  try {
    const response = await fetchSingleTestimonial("c033808a-6ae5-47a8-b53c-9bb57909688b");
    testimonialData = response?.singleTestimonialData ?? [];
  } catch (error) {
    console.error("Error fetching testimonial data:", error);
  }

  return (
    <>
      {/* banner section */}
      <section
        className="h-60 md:h-100 relative bg-cover bg-center"
        style={{
          backgroundImage: `url(${distributorPageData?.cover_image_url ?? '/assets/images/about_us_banner.png'})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
        aria-label="Distributors banner"
      >
        <div className="absolute inset-0 bg-black/60 z-0" />
        <div className="container h-full">
          <div className="h-full relative z-10 flex flex-col items-center justify-center text-center text-white">
            <h1 className="page-m-title">{distributorPageData?.title}</h1>
            <div
              className="text-white text-sm sm:text-lg md:text-xl 4xl:text-2xl tracking-normal font-light leading-relaxed"
              dangerouslySetInnerHTML={{
                __html: distributorPageData?.description || "",
              }}
            />
          </div>
        </div>
      </section>

      {/* ✅ Testimonial section */}
      <OurCatalogue uid="c71bcefa-97fc-47f2-8485-4156c54d4380" />
      {testimonialData.length > 0 && <ClientTestimonial data={testimonialData} />}
      {partnerWithUsData && <PartnerWithUs data={partnerWithUsData} />}
      <DistributorNetwork uid="76fc7a52-9ad5-4a0f-ae22-8e204074da67" />

    </>
  );
}
