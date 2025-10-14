import React from "react";
import Image from "next/image";
import Link from "next/link";

interface EventItem {
  id: string | number;
  title: string;
  description: string;
  location: string;
  date: string;
  imageSrc: string;
  href?: string;
}

const SAMPLE_EVENTS: EventItem[] = [
  {
    id: 1,
    title: "Saksham at AAHAR Expo 2025",
    description:
      "Showcased our premium F&B portfolio, attracting hoteliers, chefs, and distributors nationwide.",
    location: "New Delhi",
    date: "2025-03-09",
    imageSrc: "/assets/images/event-1.jpg",
    href: "/news-events/1",
  },
  {
    id: 2,
    title: "New Partnership – Loreto Brand",
    description:
      "Announced exclusive tie-up with Loreto, expanding Italian gourmet offerings.",
    location: "New Delhi",
    date: "2025-09-28",
    imageSrc: "/assets/images/event-2.jpg",
    href: "#",
  },
  {
    id: 3,
    title: "Distributor Meet & Networking",
    description:
      "Connected with distributors, shared growth plans, and unveiled new product lines.",
    location: "Gurugram Studio",
    date: "2025-09-28",
    imageSrc: "/assets/images/event-3.jpg",
    href: "#",
  },
];

function formatDate(dateStr: string) {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

/* ---------- Product Launch Highlights ---------- */
type ProductLaunch = {
  id: number;
  image: string;
  title: string;
  description: string;
  location: string;
  date: string;
  href?: string;
};

const PRODUCT_LAUNCHES: ProductLaunch[] = [
  {
    id: 1,
    image: "/assets/images/event-4.jpg",
    title: "Saksham at IHFF 2024",
    description:
      "Engaged with global buyers and showcased premium Italian and French brands.",
    location: "Hyderabad",
    date: "2025-10-10",
    href: "#",
  },
  {
    id: 2,
    image: "/assets/images/event-5.jpg",
    title: "Sustainability in F&B Seminar",
    description:
      "Hosted an awareness session on sustainable sourcing and eco-friendly packaging.",
    location: "Delhi NCR",
    date: "2024-11-05",
    href: "#",
  },
  {
    id: 3,
    image: "/assets/images/event-6.jpg",
    title: "Fever-Tree Mixer Launch Party",
    description:
      "Introduced Fever-Tree mixers to India's cocktail scene with live bartender showcases.",
    location: "Pragati Maidan, New Delhi",
    date: "2024-09-25",
    href: "#",
  },
];

/* ---------- Timeline Events (your screenshot design) ---------- */
type TimelineItem = {
  id: number;
  year: string;
  title: string;
  bullets?: string[];
  image: string;
  href?: string;
};

const TIMELINE: TimelineItem[] = [
  {
    id: 1,
    year: "2022",
    title: "Launch of Beverage Studio",
    bullets: ["Introduction of training & tasting sessions."],
    image: "/assets/images/2022.jpg",
    href: "#",
  },
  {
    id: 2,
    year: "2023",
    title: "Expansion of Distribution Network",
    bullets: ["Opened new branch in Mumbai."],
    image: "/assets/images/2023.jpg",
    href: "#",
  },
  {
    id: 3,
    year: "2024",
    title: "Product Launch: New Premium Mixers",
    bullets: ["Showcased at Beverage Innovation Expo."],
    image: "/assets/images/2024.jpg",
    href: "#",
  },
  {
    id: 4,
    year: "2025",
    title: "Participation in International Food Expo 2025",
    bullets: ["Global presence expansion."],
    image: "/assets/images/2025.jpg",
    href: "#",
  },
];

export default function NewsEvents() {
  const events = SAMPLE_EVENTS;
  const launches = PRODUCT_LAUNCHES;
  const timeline = TIMELINE;

  return (
    <>
      {/* banner section */}
      <section
        className="relative bg-cover bg-center h-60 md:h-100 w-full"
        style={{
          backgroundImage: "url('/assets/images/news_events_banner.png')",
        }}
      >
        <div className="absolute inset-0 bg-black/50 z-10" />
      </section>

      {/* news & events */}
      <section className="py-10 md:py-20 bg-soft-gold">
        <div className="container">
          <div className="text-center md:pb-12 pb-8">
            <h1 className="sec-title">Latest Event</h1>
            <p className="sec-details">
              Explore Opportunity to growth with Saksham
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {events.map((ev) => (
              <article
                key={ev.id}
                className="bg-white rounded-lg overflow-hidden border border-secondary shadow-sm flex flex-col"
              >
                <div className="relative h-44 md:h-80 w-full">
                  <Image
                    src={ev.imageSrc}
                    alt={ev.title}
                    fill
                    className="object-cover"
                    priority={false}
                  />
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg  md:text-xl 4xl:text-2xl font-semibold text-black mb-4">
                    {ev.title}
                  </h3>
                  <p className="text-base  4xl:text-xl text-black leading-relaxed mb-4 flex-1">
                    {ev.description}
                  </p>

                  <div className="flex items-center text-base 4xl:text-base text-black mb-4">
                    <svg
                      className="w-4 h-4 mr-2 text-red"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 2C8.686 2 6 4.686 6 8c0 5.25 6 12 6 12s6-6.75 6-12c0-3.314-2.686-6-6-6zm0 8.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                    </svg>
                    <span className="text-bse 4xl:text-base font-normal">
                      {ev.location} | {formatDate(ev.date)}
                    </span>
                  </div>

                  <div className="mt-auto">
                    <Link
                      href={ev.href ?? "#"}
                      className="inline-block bg-btn text-white px-4 py-2 rounded text-base md:text-lg font-medium hover:shadow-md transition"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Product Launch Highlights */}
      <section className="py-10 md:py-20">
        <div className="container">
          <div className="text-center pb-8 md:pb-12">
            <h2 className="sec-title">Product Launch Highlights</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {launches.map((launch) => (
              <article
                key={launch.id}
                className="bg-white rounded-lg overflow-hidden border border-secondary shadow-sm hover:shadow-md flex flex-col"
              >
                <div className="relative h-44 md:h-80 w-full">
                  <Image
                    src={launch.image}
                    alt={launch.title}
                    fill
                    className="object-cover rounded-t-lg"
                  />
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg  md:text-xl 4xl:text-2xl font-semibold text-black mb-4">
                    {launch.title}
                  </h3>
                  <p className="text-base  4xl:text-xl text-black leading-relaxed mb-4 flex-1">
                    {launch.description}
                  </p>

                  <div className="flex items-center text-base 4xl:text-base text-black mb-4">
                    <svg
                      className="w-4 h-4 mr-2 text-red"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 2C8.686 2 6 4.686 6 8c0 5.25 6 12 6 12s6-6.75 6-12c0-3.314-2.686-6-6-6zm0 8.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                    </svg>
                    <span className=" text-base 4xl:text-base font-normal">
                      {launch.location} | {formatDate(launch.date)}
                    </span>
                  </div>

                  <div className="mt-auto">
                    <Link
                      href={launch.href ?? "#"}
                      className="inline-block bg-btn text-white px-4 py-2 rounded text-base md:text-lg font-medium hover:shadow-md transition"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline (Year based, as per screenshot) */}
      <section className="py-12 md:py-20 bg-soft-gold">
        <div className="container">
          <div className="text-center md:pb-8 pb-14">
            <h2 className="text-5xl md:text-7xl 4xl:text-8xl font-semibold  text-gray  tracking-[2px] lg:tracking-[10px]">
              Latest Event
            </h2>
          </div>

          <div className=" space-y-8 lg:space-y-12">
            {timeline.map((item, idx) => {
              const isEven = idx % 2 === 1; // 0-based index -> 2nd, 4th... will be true
              const yearClass = `order-1 ${
                isEven ? "md:order-2 " : "md:order-1 md:text-left"
              }`;
              const imgWrapperClass = `relative h-48 xl:h-80  2xl:h-100 w-full rounded overflow-hidden order-2 ${
                isEven ? "md:order-1" : "md:order-2"
              }`;

              return (
                <div
                  key={item.id}
                  className="grid grid-cols-1 md:grid-cols-2  gap-4 md:gap-14 2xl:gap-25 items-center"
                >
                  {/* Year & text */}
                  <div className={yearClass}>
                    <div className="text-4xl  md:text-6xl 4xl:text-7xl font-semibold  tracking-[2px] xl:tracking-[15px] text-secondary mb-4 md:mb-8">
                      {item.year}
                    </div>

                    <h3 className="text-lg 2xl:text-xl 4xl:text-2xl font-semibold text-black mb-2">
                      {item.title}
                    </h3>

                    {item.bullets && (
                      <ul className="list-disc pl-5 text-base md:text-xl text-black mb-4">
                        {item.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-4 md:mt-8">
                      <Link
                        href={item.href ?? "#"}
                        className="site_btn hover:border-btn border-2"
                      >
                        View Gallery
                      </Link>
                    </div>
                  </div>

                  <div className={imgWrapperClass}>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover "
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
