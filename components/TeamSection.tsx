"use client";
import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import rawData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

export default function TeamSection() {
  const team = websiteData.categories.Restaurant.sections.Team.variants.NoirTeam1;
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? team.members.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === team.members.length - 1 ? 0 : prev + 1));
  };

  const currentChef = team.members[activeIndex];

  return (
    <section id="chefs" className="px-4 sm:px-8">
      <div className="max-w-7xl mx-auto bg-[#FAF6EE] text-[#181818] border-t border-[#C5A059]/30 py-8 sm:py-16 px-4 sm:px-10">
        <div className="text-center mb-7 sm:mb-12">
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#9A7432] font-semibold">
            {team.badge}
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl mt-1.5 sm:mt-2 text-[#181818]">
            {team.title} <span className="text-[#B88E3E]">{team.titleHighlight}</span>
          </h2>
        </div>

        {/* Phone View: Single Compact Card + Arrow Slider */}
        <div className="md:hidden">
          <div className="relative max-w-xs mx-auto">
            <div className="bg-white border border-[#C5A059]/30 rounded-2xl overflow-hidden shadow-sm">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={currentChef.image}
                  alt={currentChef.name}
                  fill
                  unoptimized
                  className="object-cover object-top transition-all duration-300"
                />
              </div>
              <div className="p-4 text-center">
                <h3 className="font-serif text-lg text-[#181818]">{currentChef.name}</h3>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A7432] mt-0.5 mb-2 font-medium">
                  {currentChef.role}
                </p>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {currentChef.bio}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous chef"
              className="absolute left-2 top-24 -translate-y-1/2 w-8 h-8 rounded-full bg-[#FAF6EE]/95 border border-[#C5A059]/50 text-[#9A7432] flex items-center justify-center shadow-md active:scale-95 transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next chef"
              className="absolute right-2 top-24 -translate-y-1/2 w-8 h-8 rounded-full bg-[#FAF6EE]/95 border border-[#C5A059]/50 text-[#9A7432] flex items-center justify-center shadow-md active:scale-95 transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 mt-3.5">
            {team.members.map((chef, idx) => (
              <button
                key={chef.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${chef.name}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex ? "w-5 bg-[#9A7432]" : "w-1.5 bg-[#C5A059]/40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop View: Compact 3-Column Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6">
          {team.members.map((chef) => (
            <div
              key={chef.id}
              className="bg-white border border-[#C5A059]/30 rounded-2xl overflow-hidden group shadow-sm"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <Image
                  src={chef.image}
                  alt={chef.name}
                  fill
                  unoptimized
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 text-center">
                <h3 className="font-serif text-xl text-[#181818]">{chef.name}</h3>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A7432] mt-1 mb-2 font-medium">
                  {chef.role}
                </p>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {chef.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}