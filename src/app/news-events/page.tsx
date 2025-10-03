
import React from "react";
import Image from "next/image";

interface EventItem {
  id: string | number;
  title: string;
  description: string;
  location: string;
  date: string; // ISO or readable
  imageSrc: string; // path in /public or external URL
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
    imageSrc: "/images/event1.jpg",
    href: "#",
  },
  {
    id: 2,
    title: "New Partnership – Loreto Brand",
    description:
      "Announced exclusive tie-up with Loreto, expanding Italian gourmet offerings.",
    location: "New Delhi",
    date: "2025-09-28",
    imageSrc: "/images/event2.jpg",
    href: "#",
  },
  {
    id: 3,
    title: "Distributor Meet & Networking",
    description:
      "Connected with distributors, shared growth plans, and unveiled new product lines.",
    location: "Gurugram Studio",
    date: "2025-09-28",
    imageSrc: "/images/event3.jpg",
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

export default function NewsEvents() {
  const events = SAMPLE_EVENTS;

  return (
    <>
      {/* banner section */}
      <section
        className="relative bg-cover bg-center h-[260px] w-full"
        style={{
          backgroundImage: "url('/assets/images/news_events_banner.png')",
        }}
      >

        <div className="absolute inset-0 bg-black/50 z-10" />
       
      </section>

      {/* news & events */}
      <section className="bg-[#f6efe6] py-16 min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Heading */}
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-[#8B5E3C] tracking-wide">
              Latest Event
            </h1>
            <p className="mt-2 text-sm md:text-base text-gray-600">
              Explore Opportunity to growth with Saksham
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((ev) => (
              <article
                key={ev.id}
                className="bg-white rounded-lg overflow-hidden border border-[#e6d3b7] shadow-sm flex flex-col"
              >
                {/* image container: position relative so Image with fill works */}
                <div className="relative h-44 md:h-48 w-full">
                  <Image
                    src={ev.imageSrc}
                    alt={ev.title}
                    fill
                    className="object-cover"
                    priority={false}
                  />
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-md md:text-lg font-semibold text-gray-900 mb-2">
                    {ev.title}
                  </h3>

                  <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">
                    {ev.description}
                  </p>

                  <div className="flex items-center text-sm text-gray-600 mb-4">
                    <svg
                      className="w-4 h-4 mr-2 text-[#c94f2b]"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 11.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" fill="#c94f2b" />
                      <path d="M12 22s8-4.8 8-11.5A8 8 0 004 10.5C4 17.2 12 22 12 22z" fill="#c9833a" />
                    </svg>
                    <span>
                      {ev.location} | {formatDate(ev.date)}
                    </span>
                  </div>

                  <div className="mt-auto">
                    <a
                      href={ev.href ?? "#"}
                      className="inline-block bg-[#c99b2b] text-white px-4 py-2 rounded text-sm font-medium hover:shadow-md transition"
                    >
                      Read More
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
