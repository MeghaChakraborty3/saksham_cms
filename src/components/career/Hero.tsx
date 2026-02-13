import Link from "next/link";
import React from "react";

export default function Hero() {
  return (
    <section
      className="relative py-10 md:py-20 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/assets/images/Life @ Saksham 2.jpeg')" }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80"></div>

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="page-m-title text-white!">
            Join the Team Creating Flavourful Impact.
          </h1>

          <p className="sec-details pt-4 md:pt-10 text-white!">
            At Saksham, we’re more than a company—we’re crafting India’s first
            Gourmet Food & Beverage platform where you can dream bigger,
            innovate freely, grow as a team, and be the true recipe behind our
            success.
          </p>
        </div>

        <div className="mt-8 flex justify-center relative z-10">
          <Link href="#" className="site_btn">
            Search Open Role
          </Link>
        </div>
      </div>
    </section>
  );
}
