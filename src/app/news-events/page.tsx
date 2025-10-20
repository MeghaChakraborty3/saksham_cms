
import React from "react";
import { fetchBannerData, fetchNewsEventData } from "@/services/newsEvents.service";
import LatestEvents from "@/components/newsEvents/latestEvents";
import ProductLaunch from "@/components/newsEvents/productLaunch";
import Events from "@/components/newsEvents/events";

interface PageData {
  title?: string;
  description?: string;
  cover_image_url?: string;
  cta: string;
}

export interface Subsection {
  slug: number;
  id: number;
  title: string;
  description: string;
  image: string;
}
export interface NewsEventSection {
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
}
interface BannerItem {
  id: number;
  title: string;
  desktopImage: string;
  mobileImage?: string | null;
  description: string;
  content: string;
}
interface NewsEventsResponse {
  pagedata?: PageData;
  pageItemdataWithSubsection?: NewsEventSection[];
}

export default async function NewsEvents() {
  // let newsEventsPageData: PageData | null = null;
  let newsEventSectionData: NewsEventSection[] = [];
  let banner: BannerItem | null = null;

  try {
    const response: NewsEventsResponse = await fetchNewsEventData("2a895445-f9a5-435f-97b0-2f824fbb0511");
    // newsEventsPageData = response?.pagedata ?? null;
    newsEventSectionData = response?.pageItemdataWithSubsection ?? [];
    console.log(newsEventSectionData, "=========subsection data")

  } catch (error) {
    console.error("Error fetching distributor data:", error);
  }

  const latestEventData = newsEventSectionData.find((i) => i.slug === "latest-event-2");
  const productLaunchData = newsEventSectionData.find((i) => i.slug === "product-launch-highlights-2");
  // const EventData = newsEventSectionData.find((i) => i.slug === "latest-events-2");
  // console.log(EventData, "===========eventData");


  // console.log(
  //   newsEventSectionData.map((i) => i.slug),
  //   "===== Available slugs from API ====="
  // );
  // console.log(latestEventData, "==========latestEventData")


  try {
    const response = await fetchBannerData("090b2d27-0359-4430-9052-ef9926c6bb7b");

    if (
      response?.status &&
      Array.isArray(response.singlebannerData) &&
      response.singlebannerData.length > 0
    ) {
      banner = response.singlebannerData[0];
    }
  } catch (error) {
    console.error("Error fetching banner data:", error);
  }
  return (
    <>
      {/* banner section */}
      <section
        className="relative bg-cover bg-center h-60 md:h-100 w-full"
        style={{
          backgroundImage: `url(${banner?.desktopImage || banner?.mobileImage || "/assets/images/news_events_banner.png"})`,
        }}


      >
        <div className="absolute inset-0 bg-black/50 z-10" />
      </section>

      {/* news & events */}
      {latestEventData && <LatestEvents data={latestEventData} />}
      {productLaunchData && <ProductLaunch data={productLaunchData} />}
      {/* {EventData && <Events data={EventData} />} */}
      {newsEventSectionData && <Events data={newsEventSectionData} />}
      {/* Product Launch Highlights */}

    </>
  );
}
