"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faTwitter,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { faShare, faShareAlt } from "@fortawesome/free-solid-svg-icons";

type EventItem = {
  id: string;
  title: string;
  excerpt?: string;
  date?: string;
  image?: string;
  tags?: string[];
};

const mockArticle = {
  id: "a1",
  title: "Mixology Masterclass — Learn Pro Techniques",
  date: "2025-10-14",
  author: "Aparna Midde",
  image: "/assets/images/gallery(1).jpg",
  content: `
  <p>Join our in-depth Mixology masterclass where industry experts reveal the secrets behind great cocktails. The session covers tools, techniques, flavour pairing and advanced presentation.</p>
  <h3>What you'll learn</h3>
  <ul>
    <li>Tools of the trade</li>
    <li>Balancing flavours</li>
    <li>Garnishing & presentation</li>
  </ul>
  <p>Seats are limited — book now to avoid disappointment.</p>
  `,
};

const trendingMock: EventItem[] = [
  {
    id: "t1",
    title: "Product Innovation Workshop",
    excerpt: "New product ideation and rapid prototyping workshop.",
    date: "2025-11-01",
    image: "/assets/images/gallery(2).png",
    tags: ["Workshop", "Innovation"],
  },
  {
    id: "t2",
    title: "Tasting Session — Autumn Menu",
    excerpt: "Seasonal tasting with our head chef and sommeliers.",
    date: "2025-11-10",
    image: "/assets/images/gallery(3).jpg",
    tags: ["Tasting", "Food"],
  },
  {
    id: "t3",
    title: "Live Demonstrations — Cocktail Hour",
    excerpt: "Watch live mixology demonstrations by experts.",
    date: "2025-11-18",
    image: "/assets/images/gallery(4).jpg",
    tags: ["Demo", "Cocktails"],
  },
];

export default function NewsEventDetailsPage() {
  const article = mockArticle;
  const trending = trendingMock;

  return (
    <section className=" bg-soft-gold md:py-20 py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT: Article */}
          <article className="lg:col-span-2 bg-white rounded-lg shadow p-6">
            <header className="mb-6">
              <h1 className="text-2xl md:text-3xl 4xl:!text-4xl font-bold mb-2">
                {article.title}
              </h1>
              <div className="flex items-center text-base 4xl:!text-lg text-drakgray gap-3">
                <span>By {article.author}</span>
                <span aria-hidden>•</span>
                <time dateTime={article.date}>{article.date}</time>
              </div>
            </header>

            {article.image && (
              <div className="mb-6 w-full h-72 relative overflow-hidden rounded-md">
                {/* Using next/image for optimization; swap to <img> if not in Next.js */}
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div
              className="prose max-w-none text-base 4xl:!text-lg prose-lg text-drakgray"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            {/* share / actions */}
            <div className="mt-8 flex flex-wrap gap-3 items-center">
              <div className="px-3 py-2 border rounded 4xl:!text-lg hover:bg-gray-100">
                share <FontAwesomeIcon icon={faShare} className="" />
              </div>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.href : ""
                )}`}
                target="_blank"
                rel="noreferrer"
                className=""
              >
                <FontAwesomeIcon
                  icon={faFacebook}
                  className="text-3xl text-btn"
                />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.href : ""
                )}&text=${encodeURIComponent(article.title)}`}
                target="_blank"
                rel="noreferrer"
                className=""
              >
                <FontAwesomeIcon
                  icon={faTwitter}
                  className="text-3xl text-btn"
                />
              </a>

              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.href : ""
                )}&text=${encodeURIComponent(article.title)}`}
                target="_blank"
                rel="noreferrer"
                className=""
              >
                <FontAwesomeIcon
                  icon={faWhatsapp}
                  className="text-3xl text-btn"
                />
              </a>
            </div>
          </article>

          {/* RIGHT: Trending / Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-6 space-y-6">
              <div className="bg-white rounded-lg shadow p-4">
                <h4 className="font-semibold mb-3">Trending Events</h4>
                <ul className="space-y-3">
                  {trending.map((t) => (
                    <li key={t.id} className="flex gap-3">
                      <div className="w-25 h-20  4xl:!h-30 4xl:w-40  flex-shrink-0 rounded overflow-hidden bg-gray-100">
                        <img
                          src={t.image}
                          alt={t.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <Link
                          href={`#/events/${t.id}`}
                          className="font-medium hover:underline"
                        >
                          {t.title}
                        </Link>
                        <div className=" text-base 4xl:!text-lg text-drakgray">
                          {t.date}
                        </div>
                        <div className=" text-sm 4xl:text-base text-gray mt-1">
                          {t.tags?.join(" • ")}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
