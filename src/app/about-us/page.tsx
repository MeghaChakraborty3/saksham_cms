import Distribution from "@/components/about/Distribution";
import OurCoreSection from "@/components/about/OurCoreSection";
import OurNetwork from "@/components/about/OurNetwork";
import OurTeamSection from "@/components/about/OurTeamSection";
import Network from "@/components/about/Network";

import { fetchAboutData } from "@/services/about.service";
import React from "react";

interface PageData {
  title?: string;
  description?: string;
  cover_image_url?: string;
}

export interface Subsection {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface AboutSection {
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

interface AboutResponse {
  pagedata?: PageData;
  pageItemdataWithSubsection?: AboutSection[];
}

// type CoreItem = {
//   id: number;
//   year: string;
//   title: string;
//   description: string;
// };

// const CORE_ITEMS: CoreItem[] = [
//   {
//     id: 1,
//     year: "2022",
//     title: "Company Founded",
//     description:
//       "Launched with a vision to bring premium food and beverage brands to India.",
//   },
//   {
//     id: 2,
//     year: "2023",
//     title: "Expanded Product Range",
//     description:
//       "Introduced new global brands, strengthening our portfolio and reach.",
//   },
//   {
//     id: 3,
//     year: "2024",
//     title: "New Partnerships",
//     description:
//       "Built strategic alliances to ensure smooth distribution and customer satisfaction.",
//   },
//   {
//     id: 4,
//     year: "2025",
//     title: "Major Milestone",
//     description:
//       "Achieved nationwide presence with trusted brands and efficient supply chain.",
//   },
// ];

export default async function AboutUs() {
  let aboutPageData: PageData | null = null;
  let aboutSubsectionData: AboutSection[] = [];
  try {
    const response: AboutResponse = await fetchAboutData("b9314c29-6ad8-4439-83f9-88b53e15b037");
    aboutPageData = response?.pagedata ?? null;
    aboutSubsectionData = response?.pageItemdataWithSubsection ?? [];
    console.log(aboutSubsectionData, "==========about data");
  } catch (error) {
    console.error("Error fetching about us data:", error);
  }

  const teamData = aboutSubsectionData.find((i) => i.slug === "our-team-2");
  const networkData = aboutSubsectionData.find((i) => i.slug === "our-network-2");
  const distributionData = aboutSubsectionData.find((i) => i.slug === "distribution-center-kundli-2");
  const coreValueData = aboutSubsectionData.find((i) => i.slug === "our-core-values-2");
  const ourNetworkData = aboutSubsectionData.find((i) => i.slug === "our-networks-2");
  return (
    <>
      {/* banner section */}
      <section
        className="py-10 md:py-20"
        style={{
          backgroundImage: `url(${aboutPageData?.cover_image_url ?? '/assets/images/about_us_banner.png'})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="container">
          <div className="text-center text-white z-20 relative">
            <h1 className="page-m-title ">{aboutPageData?.title} </h1>
            <div className="text-white text-sm sm:text-lg md:text-xl  4xl:text-2xl tracking-normal font-light leading-relaxed" dangerouslySetInnerHTML={{ __html: aboutPageData?.description || '' }} />
            {/* <p className=" py-5 ">
                Founded in 2002, Saksham is a leading importer and distributor
                of premium food and beverage brands in India. With a vision to
                bring world-class products to Indian consumers, we proudly
                partner with iconic global names such as MONIN, Mutti, Bonne
                Maman, Toschi, Fever-Tree, Olitalia, Sanpellegrino, and more.
              </p>
              <p className=" py-5">
                Our philosophy is built on the belief that premium brands offer
                more than products—they deliver experiences. Backed by strong
                industry insights, a proactive business model, and a robust
                nationwide distribution network, we ensure excellence in
                quality, service, and reach.
              </p>
              <p className=" py-5">
                Headquartered in Delhi, with offices in Gurgaon and Mumbai,
                Saksham continues to expand its portfolio, bringing authentic
                international flavors closer to India every day.
              </p> */}
            {/* </div> */}
          </div>
        </div>
      </section>

      {/* our team section  */}
      {/* <section className="py-10 md:py-20 bg-soft-gold">
        <div className="container ">
          <div className="text-center  2xl:max-w-5xl 4xl:max-w-6xl mx-auto pb-4">
            <h2 className="sec-title">Our Team</h2>
            <p className="sec-details">
              Behind Saksham’s success is a passionate team of professionals who
              bring vision, creativity, and expertise together. Each member
              plays a vital role in driving innovation, ensuring excellence, and
              building strong partnerships across the food and beverage
              industry.
            </p>
          </div>
          <div className="text-center">
            <Link className="site_btn hover:border-btn border-2" href="#">
              Join Our Team
            </Link>
          </div>

          <div className=" pt-8 md:pt-15">
            <Image
              src="/assets/images/our-team.jpg"
              alt="our_team"
              className="mx-auto border-4 border-btn rounded-3xl "
              height={400}
              width={600}
            />
          </div>
        </div>
      </section> */}
      {teamData && <OurTeamSection data={teamData} />}

      {ourNetworkData && <Network data={ourNetworkData} />}

      {/* our network section */}
      {/* <section className="md:py-20 py-10 ">
        <div className="container">
          <div className="mb-8 md:mb-12 text-center">
            <h2 className="sec-title text-center ">Our Network</h2>
          </div>

          <div className="grid  grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 md:gap-8">
            <div className="bg-white p-3 sm:p-6  shadow-lg hover:shadow-lg transition">
              <div className="w-12 h-12 md:h-16 md:w-16 flex items-center justify-center bg-btn text-white rounded-full mb-4">
                <img src="/assets/images/integrity.png" alt="global" />
              </div>
              <h3 className=" text-xl md:text-2xl font-bold text-black mb-2">
                Integrity
              </h3>
              <p className="text-black text-base 4xl:text-xl">
                We uphold honesty, transparency, and ethical practices in
                everything we do.
              </p>
            </div>

            <div className="bg-white p-3 sm:p-6  shadow-lg hover:shadow-lg transition">
              <div className="w-12 h-12 md:h-16 md:w-16 flex items-center justify-center bg-btn text-white rounded-full mb-4">
                <img src="/assets/images/Quality.png" alt="global" />
              </div>
              <h3 className=" text-xl md:text-2xl font-bold text-black mb-2">
                Quality
              </h3>
              <p className="text-black text-base 4xl:text-xl">
                Delivering premium products and services that exceed
                expectations is our standard.
              </p>
            </div>

            <div className="bg-white p-3 sm:p-6  shadow-lg hover:shadow-lg transition">
              <div className="w-12 h-12 md:h-16 md:w-16 flex items-center justify-center bg-btn text-white rounded-full mb-4">
                <img src="/assets/images/innovation.png" alt="global" />
              </div>
              <h3 className=" text-xl md:text-2xl font-bold text-black mb-2">
                Innovation
              </h3>
              <p className="text-black text-base 4xl:text-xl">
                We embrace new ideas and technologies to stay ahead and create
                value.
              </p>
            </div>

            <div className="bg-white p-3 sm:p-6  shadow-lg hover:shadow-lg transition">
              <div className="w-12 h-12 md:h-16 md:w-16 flex items-center justify-center bg-btn text-white rounded-full mb-4">
                <img src="/assets/images/partnerships.png" alt="global" />
              </div>
              <h3 className=" text-xl md:text-2xl font-bold text-black mb-2">
                Partnerships
              </h3>
              <p className="text-black text-base 4xl:text-xl">
                Building strong, lasting relationships with clients, partners,
                and communities.
              </p>
            </div>
          </div>
        </div>
      </section> */}
      {networkData && <OurNetwork data={networkData} />}




      {/* Distribution Center */}
      {/* <section className="bg-soft-gold md:py-24 py-12">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7">
              <div className="pb-8 md:pb-12">
                <h2 className="sec-title">
                  Distribution Center
                  <span className="block">— Kundli</span>
                </h2>

                <p className="sec-details">
                  Our state-of-the-art facility ensures smooth operations,
                  timely deliveries, and efficient inventory management. Every
                  process is optimized to meet your business needs.
                </p>
              </div>

              <button
                type="button"
                className="site_btn hover:border-btn border-2"
              >
                Explore Distribution
              </button>
            </div>

          
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm md:max-w-md">
                <div className="border-b-2 border-r-2 border-btn pr-6 pb-6">
                  <div className="overflow-hidden">
                    <img
                      src={"/assets/images/distribution_center.png"}
                      alt="Distribution Center"
                      className="w-full h-auto object-cover transform hover:scale-105 transition duration-300 ease-in-out"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}
      {distributionData && <Distribution data={distributionData} />}

      {/* Our Core Values */}
      {/* <section className="py-12 md:py-20">
        <div className="container">
          <div className="text-center pb-8 md:pb-12">
            <h2 className="sec-title">Our Core Values</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8 items-start">
            {CORE_ITEMS.map((item) => (
              <div key={item.id} className="flex justify-center items-start">
                <div className="relative">
                 
                  <div
                    className="rounded-full border-4 md:border-6 lg:border-8 border-btn p-4 md:p-6 lg:p-8"
                    style={{
                      boxShadow:
                        "0 6px 0 rgba(186, 138, 40, 0.06), inset 0 -8px 24px rgba(0,0,0,0.03)",
                    }}
                  >
                    
                    <div
                      className="rounded-full bg-white w-44 h-44 md:w-48 md:h-48 4xl:w-52 4xl:h-52 flex flex-col items-center justify-center text-center"
                      style={{
                        boxShadow: "0px 4px 20px 0px rgba(0, 0, 0, 0.25)",
                      }}
                    >
                      <div className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-[5px] text-black">
                        {item.year}
                      </div>

                      <div className="mt-2 px-4">
                        <div className="text-sm md:text-base font-semibold text-black">
                          {item.title}
                        </div>

                        <p className="text-xs md:text-sm text-black mt-2 leading-tight">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}
      {coreValueData && <OurCoreSection data={coreValueData} />}
    </>
  );
}