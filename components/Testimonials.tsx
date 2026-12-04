"use client";
import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import rawData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

export default function TestimonialsSection() {
  const testimonials =
    websiteData.categories.Restaurant.sections.Testimonials.variants.NoirTestimonials1;
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.items.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === testimonials.items.length - 1 ? 0 : prev + 1
    );
  };

  const currentItem = testimonials.items[activeIndex];

  return (
    <section
      id="testimonials"
      className="w-full py-8 sm:py-16 px-4 sm:px-10 bg-[#FAF6EE] text-[#181818] border-y border-[#C5A059]/30"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-7 sm:mb-12">
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#9A7432] font-semibold">
            {testimonials.badge}
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl mt-1.5 sm:mt-2 text-[#181818]">
            {testimonials.title}{" "}
            <span className="text-[#B88E3E]">{testimonials.titleHighlight}</span>
          </h2>
        </div>

        {/* Phone View: Single Card + Arrow Slider */}
        <div className="md:hidden">
          <div className="relative max-w-sm mx-auto px-5">
            <div className="bg-white border border-[#C5A059]/30 rounded-2xl p-5 flex flex-col justify-between shadow-sm">
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4">
                “{currentItem.quote}”
              </p>
              <div className="flex items-center gap-3.5 pt-3.5 border-t border-[#C5A059]/25">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#C5A059]/50 shrink-0">
                  <Image
                    src={currentItem.avatar}
                    alt={currentItem.name}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-sm text-[#181818]">
                    {currentItem.name}
                  </h3>
                  <p className="text-[11px] text-[#9A7432] font-medium">
                    {currentItem.role}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#FAF6EE]/95 border border-[#C5A059]/50 text-[#9A7432] flex items-center justify-center shadow-md active:scale-95 transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#FAF6EE]/95 border border-[#C5A059]/50 text-[#9A7432] flex items-center justify-center shadow-md active:scale-95 transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 mt-3.5">
            {testimonials.items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View testimonial by ${item.name}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex ? "w-5 bg-[#9A7432]" : "w-1.5 bg-[#C5A059]/40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop View: 3-Column Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.items.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#C5A059]/30 rounded-2xl p-6 flex flex-col justify-between shadow-sm"
            >
              <p className="text-sm text-neutral-600 leading-relaxed mb-5">
                “{item.quote}”
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-[#C5A059]/25">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#C5A059]/50 shrink-0">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-base text-[#181818]">{item.name}</h3>
                  <p className="text-xs text-[#9A7432] font-medium">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}