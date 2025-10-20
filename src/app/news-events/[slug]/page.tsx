"use client";
import React, { useEffect, useState } from "react";
// import Image from "next/image";
import Link from "next/link";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faFacebook, faTwitter, faWhatsapp, faShare } from "@fortawesome/free-brands-svg-icons";
import { fetchNewsEventData } from "@/services/newsEvents.service";
import { FaFacebook, FaTwitter, FaWhatsapp, FaShareAlt } from "react-icons/fa";


export default function NewsEventDetailsPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const [article, setArticle] = useState<any>(null);
  const [trendingEvents, setTrendingEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEventDetails = async () => {
      try {
        const response = await fetchNewsEventData("2a895445-f9a5-435f-97b0-2f824fbb0511");
        const sections = response?.pageItemdataWithSubsection ?? [];

        // 🔹 Step 1: Flatten all events from all sections
        let allEvents: any[] = [];
        sections.forEach((section: any) => {
          if (section.subsections && section.subsections.length > 0) {
            allEvents = [...allEvents, ...section.subsections.map((s: any) => ({
              ...s,
              parentSlug: section.slug,
            }))];
          }
        });

        const matchedEvent = allEvents.find((ev: any) => ev.slug === slug);

        setArticle(matchedEvent || null);

        if (matchedEvent?.parentSlug) {
          const sameSectionEvents = allEvents.filter(
            (ev: any) => ev.parentSlug === matchedEvent.parentSlug && ev.slug !== slug
          );
          setTrendingEvents(sameSectionEvents);
        } else {
          setTrendingEvents([]);
        }

      } catch (error) {
        console.error("Error fetching news event details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEventDetails();
  }, [slug]);


  if (loading) return <p className="text-center py-10">Loading...</p>;
  if (!article) return <p className="text-center py-10">Event not found.</p>;

  return (
    <section className="bg-soft-gold md:py-20 py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT: Article */}
          <article className="lg:col-span-2 bg-white rounded-lg shadow p-6">
            <header className="mb-6">
              <h1 className="text-2xl md:text-3xl 4xl:!text-4xl font-bold mb-2">
                {article.title}
              </h1>
            </header>

            {article.image && (
              <div className="mb-6 w-full h-72 relative overflow-hidden rounded-md">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div
              className="prose max-w-none text-base 4xl:!text-lg prose-lg text-drakgray"
              dangerouslySetInnerHTML={{
                __html: article.description || "",
              }}
            />

            {/* Share Section */}
            <div className="mt-8 flex flex-wrap gap-3 items-center">
              <div className="px-3 py-2 border rounded 4xl:!text-lg hover:bg-gray-100 flex items-center gap-2">
                share <FaShareAlt className="text-xl" />
              </div>

              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.href : ""
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <FaFacebook className="text-3xl text-btn hover:opacity-80 transition" />
              </a>

              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.href : ""
                )}&text=${encodeURIComponent(article.title)}`}
                target="_blank"
                rel="noreferrer"
              >
                <FaTwitter className="text-3xl text-btn hover:opacity-80 transition" />
              </a>

              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  article.title + " " + (typeof window !== "undefined" ? window.location.href : "")
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <FaWhatsapp className="text-3xl text-btn hover:opacity-80 transition" />
              </a>
            </div>

          </article>

          {/* RIGHT: Trending Events */}
          <aside className="lg:col-span-1">
            <div className="sticky top-6 space-y-6">
              <div className="bg-white rounded-lg shadow p-4">
                <h4 className="font-semibold mb-3">Other Events</h4>
                <ul className="space-y-3">
                  {trendingEvents.map((t: any, index) => (
                    <li key={index} className="flex gap-3">
                      <div className="w-25 h-20 4xl:!h-30 4xl:w-40 flex-shrink-0 rounded overflow-hidden bg-gray-100">
                        <img
                          src={t.image || "/assets/images/default.jpg"}
                          alt={t.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <Link
                          href={`/news-events/${t.slug}`}
                          className="font-medium hover:underline"
                        >
                          {t.title}
                        </Link>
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
