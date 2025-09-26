"use client";
import Link from 'next/link'
import React from 'react'

export default function Distributor() {
  return (
    <section
        className="relative bg-cover bg-top bg-fixed h-70 md:h-100 flex items-center justify-center"
        style={{ backgroundImage: "url('/assets/images/distributor.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative text-center p-2 max-w-5xl">
          <h2 className="sec-title !text-white">Distributor Stories</h2>
          <p className="sec-details !text-white">
            Our distributors trust Saksham’s quality, service, and support to
            grow their business.
          </p>
          <Link href="#" className="site_btn mt-10 md:mt-20">
            Become a Partner
          </Link>
        </div>
      </section>
  )
}
