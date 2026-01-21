import Category from "@/components/home/Category";
import ClientTestimonials from "@/components/home/ClientTestimonials";
import Distributor from "@/components/home/Distributor";
import GlobalInfrastructure from "@/components/home/GlobalInfrastructure";
import HeroBanner from "@/components/home/HeroBanner";
import InstagramPost from "@/components/home/InstagramPost";

import OurBrands from "@/components/home/OurBrands";
import OurJourneySection from "@/components/home/OurJourneySection";
import { fetchHomeData, fetchTestimonialData } from "@/services/home.service";
import { ClientTestimonial, HomeSection } from "@/types/home.type";

// Ensure this route is always dynamic so it fetches fresh backend data
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Home() {
  let homeData: HomeSection[] = [];
  let testimonialData: ClientTestimonial[] = [];

  try {
    const response = await fetchHomeData(
      "78c1a751-1cc4-47bb-9289-00e81f616d68"
    );
    homeData = response?.pageItemdataWithSubsection ?? [];
  } catch (error) {
    console.error("Error fetching home data:", error);
  }

  try {
    const response = await fetchTestimonialData();
    testimonialData = response?.testimonialdata ?? [];
  } catch (error) {
    console.error("Error fetching testimonial data:", error);
  }

  // console.log(homeData, "################")
  const categoryData = homeData.find(
    (i) => i.slug === "our-imported-category-2"
  );

  const brandData = homeData.find((i) => i.slug === "our-imported-brands-2");

  const infrastructureData = homeData.find(
    (i) => i.slug === "global-infrastructure-2"
  );

  const distributorData = homeData.find(
    (i) => i.slug === "distributor-stories-2"
  );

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
      <ClientTestimonials data={testimonialData} />
      <InstagramPost data={instagramData} />
    </>
  );
}
