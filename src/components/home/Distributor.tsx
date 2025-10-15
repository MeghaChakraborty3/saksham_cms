"use client";
import { HomeSection } from '@/types/home.type';
import Link from 'next/link'
import React from 'react'

interface DistributorProps {
  data: HomeSection | undefined;
}

export default function Distributor({ data }: DistributorProps) {
  if (!data) {
    return null;
  }
  return (
    <section
      className="relative bg-cover bg-top bg-fixed h-70 md:h-100 flex items-center justify-center"
      style={{ backgroundImage: `url(${data.image})` }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative text-center p-2 max-w-5xl">
        <h2 className="sec-title !text-white">{data.title}</h2>
        <div className="sec-details !text-white"
          dangerouslySetInnerHTML={{ __html: data.shortDescription }}
        />
        <Link href="#" className="site_btn mt-10 md:mt-20">
          {data.cta || 'Become a Distributor'}
        </Link>
      </div>
    </section>
  )
}
