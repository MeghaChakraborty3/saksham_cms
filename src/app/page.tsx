import Category from "@/components/home/Category";
import ClientTestimonials from "@/components/home/ClientTestimonials";
import Distributor from "@/components/home/Distributor";
import GlobalInfrastructure from "@/components/home/GlobalInfrastructure";
import HeroBanner from "@/components/home/HeroBanner";
import InstagramPost from "@/components/home/InstagramPost";
import OurBrands from "@/components/home/OurBrands";
import OurJourneySection from "@/components/home/OurJourneySection";
import { fetchHomeData } from "@/services/home.service";

interface Subsection {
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

export default async function Home() {
  let homeData: HomeSection[] = [];

  try {
    const response = await fetchHomeData("78c1a751-1cc4-47bb-9289-00e81f616d68");
    homeData = response?.pageItemdataWithSubsection ?? [];
  } catch (error) {
    console.error("Error fetching home data:", error);
  }

  // console.log(homeData, "################")
  const categoryData = homeData.find((i) => i.slug === "our-imported-category-2");

  const brandData = homeData.find((i) => i.slug === "our-imported-brands-2");

  const infrastructureData = homeData.find((i) => i.slug === "global-infrastructure-2");

  const distributorData = homeData.find((i) => i.slug === "distributor-stories-2");

  const journeyData = homeData.find((i) => i.slug === "our-journey-2");

  const instagramData = homeData.find((i) => i.slug === "from-our-instagram-2");

  return (
    <>
      <HeroBanner />
      <Category data={categoryData} />
      <OurBrands data={brandData} />
      <GlobalInfrastructure data={infrastructureData} />
      <Distributor data={distributorData} />
      <OurJourneySection data={journeyData} />
      <ClientTestimonials />
      <InstagramPost data={instagramData} />
    </>
  );
}