import React from "react";
import Image from "next/image";
import rawData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

export default function AboutSection() {
  const about = websiteData.categories.Restaurant.sections.About.variants.NoirAbout1;

  return (
    <section id="about" className="px-4 sm:px-8">
      <div className="max-w-7xl mx-auto bg-[#FAF6EE] text-[#181818] py-8 sm:py-16 px-4 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">
        <div className="lg:col-span-6 relative h-[220px] sm:h-[380px] lg:h-[440px] rounded-xl sm:rounded-2xl overflow-hidden border border-[#C5A059]/40 shadow-sm">
          <Image
            src={about.imagePrimary}
            alt={about.titleLine1}
            fill
            unoptimized
            className="object-cover"
          />
        </div>

        <div className="lg:col-span-6 space-y-3 sm:space-y-4">
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#9A7432] font-semibold block">
            {about.badge}
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#181818]">
            {about.titleLine1}{" "}
            <span className="text-[#B88E3E]">{about.titleHighlight}</span>
            {about.titleLine2 ? ` ${about.titleLine2}` : ""}
          </h2>
          <p className="text-neutral-600 text-xs sm:text-base leading-relaxed">
            {about.description}
          </p>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-6 pt-3 border-t border-[#C5A059]/30">
            {about.counters.map((stat) => (
              <div key={stat.id} className="text-center sm:text-left">
                <p className="font-serif text-xl sm:text-3xl lg:text-4xl text-[#9A7432]">
                  {stat.value}
                </p>
                <p className="text-[10px] sm:text-xs uppercase tracking-wider text-neutral-600 mt-0.5 leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}