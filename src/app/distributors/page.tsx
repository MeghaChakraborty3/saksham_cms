"use client";
import React, { useRef, useState } from "react";

export default function Distributors() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handlePlayPause = () => {
    const video = videoRef.current;
    if (video) {
      if (isPlaying) {
        video.pause();
      } else {
        video.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <>
      {/* banner section */}
      <section
        className="h-60 md:h-100 relative bg-cover bg-center"
        style={{
          backgroundImage: "url('/assets/images/Distributors-banner.jpg')",
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
        aria-label="Distributors banner"
      >
        <div className="absolute inset-0 bg-black/60 z-0" />
        <div className="container h-full">
          <div className="h-full relative z-10 flex flex-col items-center justify-center text-center text-white">
            <h1 className="page-m-title">Distributors</h1>
            <p className="mt-4 text-sm sm:text-lg md:text-xl 4xl!:text-2xl tracking-normal font-light leading-relaxed">
              Partner with Saksham to bring premium food & beverage brands
              across India.
            </p>
          </div>
        </div>
      </section>

      {/* login section */}
      <section className="py-10 md:py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Left: Text */}
            <div className="flex flex-col justify-center">
              <h2 className="sec-title">Exclusive Access To Our Catalogue</h2>
              <p className="sec-details">
                Registered distributors can log in to download the latest
                Saksham product catalogue, updated with our premium brands and
                SKUs.
              </p>
            </div>

            {/* Right: Login card */}
            <div className="flex justify-center lg:justify-end">
              <div
                className="w-full max-w-lg rounded-md p-6"
                style={{ background: "#f3f3f3" }}
              >
                <form className="space-y-4 md:space-y-8">
                  <div>
                    <input
                      type="email"
                      placeholder="Enter Email"
                      required
                      className="w-full px-4 py-3 rounded text-base placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-amber-300"
                      style={{ background: "#ffffff" }}
                    />
                  </div>

                  <div>
                    <input
                      type="password"
                      placeholder="Password"
                      required
                      className="w-full px-4 py-3 rounded text-base placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-btn"
                      style={{ background: "#ffffff" }}
                    />
                  </div>

                  <div>
                    <button
                      type="button"
                      className="w-full rounded py-3 font-medium text-white hover:shadow-md transition bg-btn cursor-pointer"
                      style={{
                        boxShadow: "0 4px 8px rgba(201,139,43,0.18)",
                      }}
                    >
                      Login
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* client testimonials */}
      <section className="py-10 md:py-20 bg-soft-gold">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left: Text */}
            <div className="order-2 lg:order-1">
              <h2 className="sec-title">Client Testimonial</h2>

              <div>
                <p className="sec-details">
                  Founded in 2022, Saksham Foods is a premium importer and
                  distributor of internationally renowned food and beverage
                  brands. From authentic Italian pasta and olive oils to rich
                  French syrups and Spanish delicacies, we connect our customers
                  with products that are crafted with excellence.
                </p>

                <p className="sec-details">
                  With a strong network and a commitment to service, we cater to
                  HORECA (Hotel, Restaurant, Cafe) segments, retailers, and
                  gourmet stores across the country.
                </p>

                <div className="mt-4 md:mt-8">
                  <div className="font-semibold text-xl md:text-2xl">
                    Rohit Mehra
                  </div>
                  <div className="text-sm md:text-base text-black">
                    Executive Chef
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Hover-to-show button video */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
              <div
                className="relative w-full max-w-md overflow-hidden  shadow-lg cursor-pointer group"
                onClick={handlePlayPause}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <video
                  ref={videoRef}
                  className="w-full h-64 xl:h-80 2xl:h-100 object-cover"
                  poster="/assets/images/testimonial-chef.jpg"
                >
                  <source
                    src="assets/videos/testimonial.mp4"
                    type="video/mp4"
                  />
                </video>

                {/* Hover button or play overlay */}
                {(isHovered || !isPlaying) && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity">
                    <div
                      className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center shadow-lg transition-transform transform hover:scale-105"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(246, 246, 246, 0.9) 0%, rgba(144, 144, 144, 0.8) 100%)",
                        boxShadow:
                          "0 4px 12px rgba(0,0,0,0.25), inset 0 2px 6px rgba(255,255,255,0.6)",
                      }}
                    >
                      {/* dynamic icon */}
                      {isPlaying ? (
                        <svg
                          className="w-6 h-6 md:w-7 md:h-7 text-gray-800"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden="true"
                        >
                          <rect
                            x="6"
                            y="5"
                            width="4"
                            height="14"
                            fill="currentColor"
                          />
                          <rect
                            x="14"
                            y="5"
                            width="4"
                            height="14"
                            fill="currentColor"
                          />
                        </svg>
                      ) : (
                        <svg
                          className="w-6 h-6 md:w-7 md:h-7 text-gray-800"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden="true"
                        >
                          <path d="M8 5v14l11-7L8 5z" fill="currentColor" />
                        </svg>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join Our Distribution Network */}
      <section className="py-10 md:py-20">
        <div className="container ">
          <div className="text-center pb-8 md:pb-12">
            <h2 className="sec-title">Join Our Distribution Network</h2>
            <p className="sec-details">
              Fill out the form below to apply as a Saksham distributor and grow
              with us.
            </p>
          </div>

          {/* Card */}
          <div className="bg-gray-bg rounded-lg p-4 sm:p-6 md:p-8 shadow-sm">
            <form
              className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:gap-8"
              aria-label="Join distribution network form"
            >
              <label className="sr-only" htmlFor="fd-name">
                Full name
              </label>
              <input
                id="fd-name"
                name="name"
                type="text"
                placeholder="Enter Name"
                className="col-span-1 md:col-span-2 w-full px-4 py-3 border border-gray rounded-md focus:ring-1 focus:ring-amber-200 focus:outline-none transition"
                aria-required="true"
              />

              {/* Email */}
              <label className="sr-only" htmlFor="fd-email">
                Email
              </label>
              <input
                id="fd-email"
                name="email"
                type="email"
                placeholder="Enter Email"
                className="w-full px-4 py-3 border border-gray rounded-md focus:ring-1 focus:ring-btn focus:outline-none transition"
                inputMode="email"
                aria-required="true"
              />

              {/* Phone */}
              <label className="sr-only" htmlFor="fd-phone">
                Phone
              </label>
              <input
                id="fd-phone"
                name="phone"
                type="tel"
                placeholder="Enter Phone No"
                className="w-full px-4 py-3 border border-gray rounded-md focus:ring-1 focus:ring-btn focus:outline-none transition"
                inputMode="tel"
              />

              {/* Business / Outlet Name */}
              <label className="sr-only" htmlFor="fd-business">
                Business or outlet name
              </label>
              <input
                id="fd-business"
                name="business"
                type="text"
                placeholder="Business / Outlet Name"
                className="w-full px-4 py-3 border border-gray rounded-md focus:ring-1 focus:ring-btn focus:outline-none transition md:col-span-1"
              />

              {/* City */}
              <label className="sr-only" htmlFor="fd-city">
                City
              </label>
              <input
                id="fd-city"
                name="city"
                type="text"
                placeholder="City"
                className="w-full px-4 py-3 border border-gray rounded-md focus:ring-1 focus:ring-btn focus:outline-none transition md:col-span-1"
              />

              {/* Message - spans full width */}
              <label className="sr-only" htmlFor="fd-message">
                Message
              </label>
              <textarea
                id="fd-message"
                name="message"
                placeholder="Type here"
                className="col-span-1 md:col-span-2 w-full px-4 py-3 border border-gray rounded-md focus:ring-1 focus:ring-btn focus:outline-none min-h-[110px] resize-y transition"
              />

              {/* Submit - centered & responsive width */}
              <div className="col-span-1 md:col-span-2 flex justify-center">
                <button
                  type="submit"
                  className="w-full sm:w-72 md:w-80 lg:w-96 bg-btn text-white text-base  md:tex-lg 4xl:!text-xl font-medium px-6 py-3 rounded-md shadow-md hover:shadow-lg transition transform cursor-pointer "
                >
                  Reserve My Spot
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* partner section */}

      <section
        className="relative py-10 md:py-20 bg-cover bg-top"
  style={{
    backgroundImage: "url('/assets/images/distributor.jpg')",
  }}
      >
        <div className="absolute inset-0 bg-black/60" />

        <div className="container relative z-10 text-center text-white">
          <div className="mb-8 md:mb-12">
            <h2 className="sec-title !text-white ">Why Partner With Us</h2>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {/* Card 1 */}
            <div className="bg-black/50 border-2 border-btn rounded-lg p-6 text-left hover:bg-black/70 transition">
              <h3 className="text-lg md:text-xl 4xl:!text-22 font-medium tracking-wide mb-3 text-white">
                Strong Nationwide Distribution Network
              </h3>
              <p className="text-gray-200 text-sm md:text-base 4xl:!text-xl leading-relaxed  font-light">
                Our extensive logistics and warehousing facilities ensure
                smooth, timely, and reliable delivery across India.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-black/50 border-2 border-btn rounded-lg p-6 text-left hover:bg-black/70 transition">
              <h3 className="text-lg md:text-xl 4xl:!text-22 font-medium tracking-wide mb-3 text-white">
                Trusted by Premium Global Brands
              </h3>
              <p className="text-gray-200 text-sm md:text-base 4xl:!text-xl leading-relaxed  font-light">
                Leading international food & beverage brands rely on Saksham for
                their exclusive distribution in the Indian market.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-black/50 border-2 border-btn rounded-lg p-6 text-left hover:bg-black/70 transition">
              <h3 className="text-lg md:text-xl 4xl:!text-22 font-medium tracking-wide mb-3 text-white">
                Long-term Growth Partnerships
              </h3>
              <p className="text-gray-200 text-sm md:text-base 4xl:!text-xl leading-relaxed  font-light">
                We believe in building lasting relationships, offering marketing
                support, training, and strategic growth opportunities.
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-black/50 border-2 border-btn rounded-lg p-6 text-left hover:bg-black/70 transition">
              <h3 className="text-lg md:text-xl 4xl:!text-22 font-medium tracking-wide mb-3 text-white">
                Over 400+ SKUs and Expanding
              </h3>
              <p className="text-gray-200 text-sm md:text-base 4xl:!text-xl leading-relaxed  font-light">
                A wide and growing portfolio of world-class products, giving
                distributors the advantage of choice and market demand.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
