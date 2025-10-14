import Category from "@/components/home/Category";
import ClientTestimonials from "@/components/home/ClientTestimonials";
import Distributor from "@/components/home/Distributor";
import GlobalInfrastructure from "@/components/home/GlobalInfrastructure";
import HeroBanner from "@/components/home/HeroBanner";
import InstagramPost from "@/components/home/InstagramPost";

import OurBrands from "@/components/home/OurBrands";
import OurJourneySection from "@/components/home/OurJourneySection";

export default function Home() {
  return (
    <>
      <HeroBanner />
      <Category />
      <OurBrands />
      <GlobalInfrastructure />
      <Distributor />
      <OurJourneySection />
      <ClientTestimonials />
      <InstagramPost />
    </>
  );
}
