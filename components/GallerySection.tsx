"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import rawData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

export default function GallerySection() {
  const gallery = websiteData.categories.Restaurant.sections.Gallery.variants.NoirGallery1;
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? gallery.items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === gallery.items.length - 1 ? 0 : prev + 1));
  };

  const handleLightboxPrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLightboxIndex((prev) =>
      prev === null ? null : prev === 0 ? gallery.items.length - 1 : prev - 1
    );
  };

  const handleLightboxNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLightboxIndex((prev) =>
      prev === null ? null : prev === gallery.items.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") handleLightboxPrev();
      if (e.key === "ArrowRight") handleLightboxNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  const currentItem = gallery.items[activeIndex];
  const lightboxItem = lightboxIndex !== null ? gallery.items[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="w-full py-8 sm:py-16 px-4 sm:px-10 bg-[#0D0B08] border-y border-[#C5A059]/20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-7 sm:mb-12">
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#C5A059] font-semibold">
            {gallery.badge}
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl mt-1.5 sm:mt-2 text-white">
            {gallery.title} <span className="text-[#C5A059]">{gallery.titleHighlight}</span>
          </h2>
        </div>

        {/* Phone View: Single Photo + Arrow Slider */}
        <div className="sm:hidden">
          <div className="relative max-w-sm mx-auto">
            <div
              onClick={() => setLightboxIndex(activeIndex)}
              className="relative h-64 rounded-2xl overflow-hidden border border-[#C5A059]/30 cursor-pointer group"
            >
              <Image
                src={currentItem.image}
                alt={currentItem.title}
                fill
                unoptimized
                className="object-cover transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end justify-between p-4">
                <p className="font-serif text-base text-[#F5EFE6]">{currentItem.title}</p>
                <span className="text-[10px] uppercase tracking-wider text-[#C5A059] border border-[#C5A059]/40 px-2 py-0.5 rounded-full bg-black/40">
                  Tap to expand
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/70 border border-[#C5A059]/50 text-[#C5A059] flex items-center justify-center shadow-md active:scale-95 transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/70 border border-[#C5A059]/50 text-[#C5A059] flex items-center justify-center shadow-md active:scale-95 transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 mt-3.5">
            {gallery.items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${item.title}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex ? "w-5 bg-[#C5A059]" : "w-1.5 bg-[#C5A059]/35"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Tablet & Desktop View: Responsive Grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {gallery.items.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className="relative h-64 lg:h-72 rounded-2xl overflow-hidden border border-[#C5A059]/30 group cursor-pointer"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                unoptimized
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-5">
                <p className="font-serif text-lg text-[#F5EFE6]">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal: Expand & Slide */}
      {lightboxItem && lightboxIndex !== null && (
        <div
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close gallery preview"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-black/70 border border-[#C5A059]/50 text-[#C5A059] hover:bg-[#C5A059] hover:text-black flex items-center justify-center transition cursor-pointer z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleLightboxPrev}
            aria-label="Previous enlarged photo"
            className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/70 border border-[#C5A059]/50 text-[#C5A059] hover:bg-[#C5A059] hover:text-black flex items-center justify-center transition cursor-pointer z-10"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl flex flex-col items-center"
          >
            <div className="relative w-full h-[55vh] sm:h-[75vh] rounded-2xl overflow-hidden border border-[#C5A059]/40 bg-black">
              <Image
                src={lightboxItem.image}
                alt={lightboxItem.title}
                fill
                unoptimized
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-between w-full px-1">
              <p className="font-serif text-lg sm:text-2xl text-[#F5EFE6]">
                {lightboxItem.title}
              </p>
              <span className="text-xs tracking-[0.2em] text-[#C5A059]">
                {lightboxIndex + 1} / {gallery.items.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLightboxNext}
            aria-label="Next enlarged photo"
            className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/70 border border-[#C5A059]/50 text-[#C5A059] hover:bg-[#C5A059] hover:text-black flex items-center justify-center transition cursor-pointer z-10"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
      )}
    </section>
  );
}