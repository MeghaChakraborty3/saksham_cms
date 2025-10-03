import React from "react";

export default function AboutUs() {
  return (
    <>
      {/* banner section */}

      <section
        className="py-10 md:py-20"
        style={{
          backgroundImage: "url('/assets/images/about_us_banner.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="container">
          <div className="text-center text-white z-20 relative">
            <h1 className="page-m-title pb-10">About </h1>
            <div className="text-white text-xl 4xl:text-2xl tracking-normal font-light leading-relaxed">
              <p className=" py-5 ">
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
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* our team section  */}

      <section className="py-10 md:py-20 bg-soft-gold">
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
            <a className="site_btn hover:border-btn border-2" href="#">
              Join Our Team
            </a>
          </div>

          <div className=" pt-8 md:pt-15">
            <img
              src="/assets/images/our-team.jpg"
              alt="our_team"
              className="mx-auto border-4 border-btn rounded-3xl"
            />
          </div>
        </div>
      </section>

      {/* our network section */}

      <section className="md:py-20 py-10 ">
        <div className="container">
          <div className="mb-8 md:mb-12 text-center">
            <h2 className="sec-title text-center ">Our Network</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6  shadow-lg hover:shadow-lg transition">
              <div className="w-12 h-12 flex items-center justify-center bg-btn text-white rounded-full mb-4">
                ⚖️
              </div>
              <h3 className=" text-xl md:text-2xl font-bold text-black mb-2">
                Integrity
              </h3>
              <p className="text-black text-base 4xl:text-xl">
                We uphold honesty, transparency, and ethical practices in
                everything we do.
              </p>
            </div>

            <div className="bg-white p-6  shadow-lg hover:shadow-lg transition">
              <div className="w-12 h-12 flex items-center justify-center bg-btn text-white rounded-full mb-4">
                🏅
              </div>
              <h3 className=" text-xl md:text-2xl font-bold text-black mb-2">
                Quality
              </h3>
              <p className="text-black text-base 4xl:text-xl">
                Delivering premium products and services that exceed
                expectations is our standard.
              </p>
            </div>

            <div className="bg-white p-6  shadow-lg hover:shadow-lg transition">
              <div className="w-12 h-12 flex items-center justify-center bg-btn text-white rounded-full mb-4">
                💡
              </div>
              <h3 className=" text-xl md:text-2xl font-bold text-black mb-2">
                Innovation
              </h3>
              <p className="text-black text-base 4xl:text-xl">
                We embrace new ideas and technologies to stay ahead and create
                value.
              </p>
            </div>

            <div className="bg-white p-6  shadow-lg hover:shadow-lg transition">
              <div className="w-12 h-12 flex items-center justify-center bg-btn text-white rounded-full mb-4">
                🤝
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
      </section>

      {/* Distribution Center */}
      <section className="bg-soft-gold md:py-24 py-12">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Text */}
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

            {/* Right: Framed Image */}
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
      </section>
{/* our core value section */}

    </>
  );
}
