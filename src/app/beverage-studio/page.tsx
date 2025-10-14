import Gallery from "@/components/beverage-studio/gallery";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const BeverageStudio = () => {
  return (
    <>
      {/* hero section */}
      <section className="relative w-full h-[400px] md:h-[480px] lg:h-[500px] overflow-hidden">
        <Image
          src="/assets/images/beverage-banner.png"
          alt="Beverage Studio"
          className="absolute inset-0 w-full h-full object-cover"
          height={500}
          width={600}
        />

        <div className="absolute inset-0 bg-black/60" />

        {/* Text content */}
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-xl">
              <h1 className="sec-title !text-white">Beverage Studio</h1>

              <p className="mt-4 sec-details !text-white">
                Discover, learn, and taste the art of beverages with Saksham.
              </p>

              <div className="mt-6">
                <Link href="#" className="site_btn">
                  Book a Session
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* about studio */}
      <section className="md:py-20 py-10 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left column: heading + text */}
            <div className="lg:col-span-7">
              <h2 className="sec-title">About The Studio</h2>

              <p className="sec-details">
                A state-of-the-art space where creativity meets craftsmanship.
                Our Beverage Studio is where we host training, innovation, and
                tasting sessions designed for professionals, distributors, and
                beverage enthusiasts.
              </p>
            </div>

            {/* Right column: image */}
            <div className="lg:col-span-5">
              <div className="w-full max-w-lg ml-auto">
                <div className="overflow-hidden shadow-lg border border-black/5">
                  <Image
                    src="/assets/images/about-stduio.jpg"
                    alt="Studio image"
                    width={900}
                    height={600}
                    className="object-cover w-full h-[240px] md:h-[300px]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* gallery section */}
      <Gallery />

      {/* booking a sesion section */}
      <section className="md:py-20 py-10 bg-white">
        <div className="container">
          <div className="pb-8 md:pb-12 ">
            <h2 className="sec-title">Book A Tasting Session</h2>
          </div>
          <div className="bg-gray-bg rounded-lg py-6 md:py-10  md:px-8 px-4">
            <form className="space-y-4 md:space-y-10" action="#" method="post">
              <div>
                <label htmlFor="name" className="sr-only">
                  Enter Name
                </label>
                <input
                  id="name"
                  name="name"
                  placeholder="Enter Name"
                  className="w-full px-4 py-3 rounded-md border   border-gray bg-white text-base 4xl:!text-lg focus:outline-none"
                  type="text"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
                <div>
                  <label htmlFor="email" className="sr-only">
                    Enter Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    placeholder="Enter Email"
                    className="w-full px-4 py-3 rounded-md border   border-gray bg-white text-base 4xl:!text-lg focus:outline-none"
                    type="email"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="sr-only">
                    Enter Phone No
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    placeholder="Enter Phone No"
                    className="w-full px-4 py-3 rounded-md border   border-gray bg-white text-base 4xl:!text-lg focus:outline-none"
                    type="tel"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-14">
                <div className="lg:col-span-1">
                  <label htmlFor="business" className="sr-only">
                    Business / Outlet Name
                  </label>
                  <input
                    id="business"
                    name="business"
                    placeholder="Business / Outlet Name"
                    className="w-full px-4 py-3 rounded-md border   border-gray bg-white text-base 4xl:!text-lg focus:outline-none"
                    type="text"
                  />
                </div>

                <div>
                  <label htmlFor="date" className="sr-only">
                    Date
                  </label>
                  <div className="relative">
                    <input
                      id="date"
                      name="date"
                      type="date"
                      placeholder="date"
                      className="w-full px-4 py-3 rounded-md border   border-gray bg-white text-base 4xl:!text-lg focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="time" className="sr-only">
                    Time
                  </label>
                  <div className="relative">
                    <input
                      id="time"
                      name="time"
                      type="time"
                      placeholder="time"
                      className="w-full px-4 py-3 rounded-md border   border-gray bg-white text-base 4xl:!text-lg focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="notes" className="sr-only">
                  Notes
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  placeholder="Type here"
                  className="w-full px-4 py-3 rounded-md border   border-gray bg-white text-base 4xl:!text-lg focus:outline-none resize-none"
                ></textarea>
              </div>

              <div className="mx-auto max-w-100 md:pt-10">
                <button
                  type="button"
                  className="text-base 4xl:!text-lg w-full rounded py-3 font-medium text-white bg-btn cursor-pointer transition hover:shadow-md"
                  style={{ boxShadow: "rgba(201, 139, 43, 0.18) 0px 4px 8px" }}
                >
                  Login
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* booking section */}

      <section className="relative">
        <div className="absolute inset-0">
          <div
            className="h-full w-full bg-center bg-cover"
            style={{
              backgroundImage: "url('/assets/images/bevrage-book.png')",
            }}
            aria-hidden="true"
          />
        </div>

        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.65) 50%, rgba(0,0,0,0.6) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Content */}
        <div className="relative z-10 py-20   md:py-36 4xl:!py-44">
          <div className="container">
            <div className="text-center">
              <h2 className="sec-title !text-white">
                Join The Beverage Experience
              </h2>

              <p className="sec-details !text-white mt-4">
                Be part of our exclusive tasting and training sessions.
              </p>

              <div className="mt-8 flex justify-center">
                <Link href="/book" className="site_btn">
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BeverageStudio;
