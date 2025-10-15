"use client";

import React, { useEffect, useState } from "react";
import { fetchBannerData, fetchBrandList } from "@/services/brands.service";
import BrandList from "@/components/brands/brandList";

interface BannerItem {
  id: string;
  title: string;
  desktopImage: string;
  mobileImage?: string | null;
  description?: string;
  content?: string;
}

export default function FeaturedBrandList() {
  // const [banner, setBanner] = useState(null);
  const [banner, setBanner] = useState<BannerItem | null>(null);
  // const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      try {
        const bannerRes = await fetchBannerData("98e64d17-e1d5-40b0-87ae-2a3da97cffca");
        if (
          bannerRes?.status &&
          Array.isArray(bannerRes.singlebannerData) &&
          bannerRes.singlebannerData.length > 0
        ) {
          setBanner(bannerRes.singlebannerData[0]);
        }

        const brandRes = await fetchBrandList();
        // console.log(brandRes, "==============response");
        // setBrands(brandRes?.brandData || []); // Adjust key based on your actual API
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []);

  if (loading) return <p className="text-center py-10">Loading...</p>;

  return (
    <div className="w-full min-h-screen bg-soft-gold">
      <section
        className="relative w-full h-40 md:h-80 bg-center flex items-center justify-center"
        style={{
          backgroundImage: `url(${banner?.desktopImage || banner?.mobileImage || "/assets/images/brand_banner.jpg"})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center">
          <h1 className="page-m-title text-white">Brands</h1>
        </div>
      </section>

      {/* === Featured Brands Section === */}
      <BrandList />

    </div>
  );
}
