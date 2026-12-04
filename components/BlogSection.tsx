"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import rawData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

export default function BlogSection() {
  const blog = websiteData.categories.Restaurant.sections.Blog.variants.NoirBlog1;
  const navLinks = websiteData.categories.Restaurant.sections.Footer.variants.NoirFooter1.navLinks;
  const contactHref =
    navLinks.find((link) => link.title.toLowerCase().includes("contact"))?.path || "#contact";

  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? blog.posts.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === blog.posts.length - 1 ? 0 : prev + 1));
  };

  const currentPost = blog.posts[activeIndex];

  return (
    <section
      id="blog"
      className="w-full py-8 sm:py-16 px-4 sm:px-10 bg-[#0D0B08] border-y border-[#C5A059]/20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-7 sm:mb-12">
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#C5A059] font-semibold">
            {blog.badge}
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl mt-1.5 sm:mt-2 text-white">
            {blog.title} <span className="text-[#C5A059]">{blog.titleHighlight}</span>
          </h2>
        </div>

        {/* Phone View: Single Card + Arrow Slider */}
        <div className="md:hidden">
          <div className="relative max-w-sm mx-auto px-5">
            <Link
              href={contactHref}
              className="bg-[#070707] border border-[#C5A059]/25 hover:border-[#C5A059]/60 rounded-2xl overflow-hidden flex flex-col transition-all"
            >
              <div className="relative h-44 w-full">
                <Image
                  src={currentPost.image}
                  alt={currentPost.title}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <span className="text-[10px] tracking-[0.2em] text-[#C5A059] uppercase">
                  {currentPost.category} • {currentPost.date}
                </span>
                <h3 className="font-serif text-lg text-white mt-1.5 mb-2">
                  {currentPost.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {currentPost.description}
                </p>
              </div>
            </Link>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous post"
              className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/80 border border-[#C5A059]/50 text-[#C5A059] flex items-center justify-center shadow-md active:scale-95 transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next post"
              className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/80 border border-[#C5A059]/50 text-[#C5A059] flex items-center justify-center shadow-md active:scale-95 transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 mt-3.5">
            {blog.posts.map((post, idx) => (
              <button
                key={post.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${post.title}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex ? "w-5 bg-[#C5A059]" : "w-1.5 bg-[#C5A059]/35"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop View: 3-Column Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8">
          {blog.posts.map((post) => (
            <Link
              key={post.id}
              href={contactHref}
              className="bg-[#070707] border border-[#C5A059]/25 hover:border-[#C5A059]/60 rounded-2xl overflow-hidden flex flex-col group transition-all"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <span className="text-[11px] tracking-[0.2em] text-[#C5A059] uppercase">
                  {post.category} • {post.date}
                </span>
                <h3 className="font-serif text-xl text-white mt-2 mb-2.5 group-hover:text-[#C5A059] transition-colors">
                  {post.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                  {post.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}