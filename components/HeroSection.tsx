import React from "react";
import Image from "next/image";
import Link from "next/link";
import rawData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

export default function HeroSection() {
  const banner = websiteData.categories.Restaurant.sections.Banner.variants.NoirBanner1;

  return (
    <section
      id="hero"
      className="relative w-full h-[75vh] min-h-[520px] sm:h-screen sm:min-h-[600px] flex items-start sm:items-center justify-center text-center px-5 sm:px-8 overflow-hidden"
    >
      <Image
        src={banner.backgroundImage}
        alt={banner.title}
        fill
        priority
        unoptimized
        className="object-cover object-center sm:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-black/35" />

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center pt-28 pb-12 sm:py-16">
        <div className="flex items-center justify-center gap-2.5 sm:gap-3 mb-3 sm:mb-4">
          <span className="w-7 sm:w-16 h-[1px] bg-[#C5A059]" />
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.35em] text-[#C5A059] font-medium drop-shadow-sm">
            {banner.badge}
          </span>
          <span className="w-7 sm:w-16 h-[1px] bg-[#C5A059]" />
        </div>

        <h1 className="font-serif text-3xl sm:text-7xl lg:text-8xl font-normal tracking-wide leading-tight text-white mb-3 sm:mb-5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
          {banner.title}
        </h1>

        <p className="text-neutral-100 text-xs sm:text-lg max-w-xs sm:max-w-xl leading-relaxed mb-6 sm:mb-8 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
          {banner.subtitle}
        </p>

        <Link
          href={banner.secondaryButton.path}
          className="px-6 py-2.5 sm:px-8 sm:py-3.5 bg-black/25 backdrop-blur-[2px] border border-[#C5A059] text-[#F5EFE6] hover:bg-[#C5A059] hover:text-black text-[11px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] transition-all duration-300"
        >
          {banner.secondaryButton.text}
        </Link>
      </div>
    </section>
  );
}