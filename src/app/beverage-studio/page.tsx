import React from "react";

type GalleryItem = {
  src: string;
  alt?: string;
  title: string;
};

const items: GalleryItem[] = [
  {
    src: "assets/images/gallery(1).jpg",
    alt: "Mixology",
    title: "Mixology Training",
  },
  {
    src: "assets/images/gallery(2).png",
    alt: "Product Innovation",
    title: "Product Innovation",
  },
  {
    src: "assets/images/gallery(3).jpg",
    alt: "Tasting Session",
    title: "Tasting Session",
  },
  {
    src: "assets/images/gallery(4).jpg",
    alt: "Live Demonstrations",
    title: "Live Demonstrations",
  },
];

const BeverageStudio = () => {
  return (
    <>
      {/* hero section */}
      <section className="relative w-full h-[400px] md:h-[480px] lg:h-[500px] overflow-hidden">
        <img
          src="/assets/images/beverage-banner.png"
          alt="Beverage Studio"
          className="absolute inset-0 w-full h-full object-cover"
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
                <a href="#" className="site_btn">
                  Book a Session
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* about studio */}
      <section className="md:py-20 py-10 bg-soft-gold">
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
                  <img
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
      <section className=" py-10 md:py-20 bg-soft-gold">
        <div className="container mx-auto px-4">
          <div className="pb-8 md:pb-12 text-center">
            <h2 className="sec-title">Gallery</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {items.map((it, idx) => (
              <article key={idx} className="group">
                <div
                  className="overflow-hidden rounded-sm border-2 border-btn"
                  style={{ background: "#f8f3ec" }}
                >
                  <div className="relative h-56 sm:h-64 md:h-80  4xl:!h-100">
                    <img
                      src={it.src}
                      alt={it.alt ?? it.title}
                      className="object-cover w-full h-full border-b-2 border-btn"
                      loading="lazy"
                    />
                  </div>

                  <div className="bg-white px-3 py-3 border-t border-btn text-center">
                    <span className="text-base  md:text-lg  4xl:!text-2xl font-semibold text-black tracking-wide">
                      {it.title}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* booking a sesion section */}
<section className="py-12 bg-white">
  <div className="container">
    <div className="pb-8 md:pb-12 ">
      <h2 className="sec-title">Book A Tasting Session</h2>
    </div>

    <div className="bg-gray-50 rounded-lg p-6 md:p-8 ">
      <form className="space-y-6" action="#" method="post">
        <div>
          <label htmlFor="name" className="sr-only">
            Enter Name
          </label>
          <input
            id="name"
            name="name"
            placeholder="Enter Name"
            className="w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm focus:outline-none"
            type="text"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="email" className="sr-only">
              Enter Email
            </label>
            <input
              id="email"
              name="email"
              placeholder="Enter Email"
              className="w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm focus:outline-none"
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
              className="w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm focus:outline-none"
              type="tel"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-1">
            <label htmlFor="business" className="sr-only">
              Business / Outlet Name
            </label>
            <input
              id="business"
              name="business"
              placeholder="Business / Outlet Name"
              className="w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm focus:outline-none"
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
                className="w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm focus:outline-none"
              />

              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <path d="M16 2v4M8 2v4M3 10h18"></path>
                </svg>
              </span>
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
                className="w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm focus:outline-none"
              />

              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="12" cy="12" r="9"></circle>
                  <path d="M12 7v6l4 2"></path>
                </svg>
              </span>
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
            className="w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-sm focus:outline-none resize-none"
          ></textarea>
        </div>

        <div className="flex justify-center">
          <button
            type="submit"
            className="mt-2 w-1/3 md:w-1/4 bg-amber-600 hover:bg-amber-700 text-white font-medium px-4 py-2 rounded-md shadow"
          >
            Reserve My Spot
          </button>
        </div>
      </form>
    </div>
  </div>
</section>

    </>
  );
};

export default BeverageStudio;
