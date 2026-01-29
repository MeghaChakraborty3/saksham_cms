// import Gallery from "@/components/beverage-studio/gallery";

import React from "react";
import { fetchBeverageData } from "@/services/beverage.service";
import AboutStudio from "@/components/beverageStudio/aboutStudio";
import BeverageExperience from "@/components/beverageStudio/beverageExperience";
import Gallery from "@/components/beverageStudio/gallery";
import BookSession from "@/components/beverageStudio/bookSession";
import Training from "@/components/beverageStudio/Training";
import TrainingModules from "@/components/beverageStudio/Training";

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

export interface BeverageSection {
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

interface BeveragrResponse {
  pagedata?: PageData;
  pageItemdataWithSubsection?: BeverageSection[];
}

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function BeverageStudio() {
  let beveragePageData: PageData | null = null;
  let beverageSubsectionData: BeverageSection[] = [];
  try {
    const response: BeveragrResponse = await fetchBeverageData(
      "35602dc0-e6db-44c9-a08d-498fb09fbd36"
    );
    beveragePageData = response?.pagedata ?? null;
    beverageSubsectionData = response?.pageItemdataWithSubsection ?? [];
    console.log(beverageSubsectionData, "=====================beverage data")
  } catch (error) {
    console.error("Error fetching beverage  data:", error);
  }

  const aboutStudioData = beverageSubsectionData.find(
    (i) => i.slug === "about-the-studio-2"
  );
  // const galleryData = beverageSubsectionData.find((i) => i.slug === "gallery-2");
  const beverageExperienceData = beverageSubsectionData.find(
    (i) => i.slug === "join-the-beverage-experience-2"
  );

  const trainingModuleData = beverageSubsectionData.find(
    (i) => i.slug === "mixology-training-2"
  );
  return (
    <>
      {/* hero section */}

      <section
        className="relative w-full h-[400px] md:h-[480px] lg:h-[500px] overflow-hidden"
        style={{
          backgroundImage: `url(${beveragePageData?.cover_image_url ??
            "/assets/images/about_us_banner.png"
            })`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />

        {/* Text content */}
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-xl">
              <h1 className="sec-title !text-white">
                {beveragePageData?.title}{" "}
              </h1>

              {/* <p className="mt-4 sec-details !text-white">
                {beveragePageData?.description || ''}
              </p> */}

              <div
                className="text-white text-base sm:text-lg md:text-xl  4xl:text-2xl tracking-normal font-light leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: beveragePageData?.description || "",
                }}
              />

              <div className="mt-6">
                <a href="#" className="site_btn">
                  {/* {beveragePageData?.cta || ''} */}
                  Book a Session
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {aboutStudioData && <AboutStudio data={aboutStudioData} />}

      {trainingModuleData && (
        <TrainingModules data={trainingModuleData} />
      )}

      {/* <TrainingModules /> */}
      {/* {galleryData && <Gallery data={galleryData} />} */}
      {/* <Gallery data={beverageSubsectionData} /> */}

      {beverageExperienceData && (
        <BeverageExperience data={beverageExperienceData} />
      )}
      <BookSession uid="71b5ea1d-cfcd-4c2f-b3bd-30f672cf4743" />
      {/* about studio */}
    </>
  );
}
