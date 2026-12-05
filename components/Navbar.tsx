"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, X, Phone } from "lucide-react";
import rawData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = websiteData.categories.Restaurant.sections.Header.variants.NoirHeader1;
  const phone = websiteData.common.phone;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#070707]/92 backdrop-blur-md border-b border-[#C5A059]/25 py-2.5 sm:py-3.5 shadow-lg"
            : "bg-gradient-to-b from-black/85 via-black/45 to-transparent backdrop-blur-[2px] py-3.5 sm:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-10 grid grid-cols-3 items-center">
          {/* Left: Refined Staggered Gold Menu Trigger */}
          <div className="flex items-center justify-start">
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Navigation"
              className="group flex items-center gap-2.5 p-2 -ml-2 rounded-full hover:bg-white/5 transition-colors cursor-pointer"
            >
              <span className="flex flex-col gap-1.5">
                <span className="w-6 sm:w-7 h-[1.5px] bg-[#C5A059] group-hover:bg-[#DEB887] transition-all" />
                <span className="w-4 sm:w-5 h-[1.5px] bg-[#C5A059] group-hover:w-6 sm:group-hover:w-7 group-hover:bg-[#DEB887] transition-all" />
                <span className="w-6 sm:w-7 h-[1.5px] bg-[#C5A059] group-hover:bg-[#DEB887] transition-all" />
              </span>
              <span className="hidden md:inline text-[11px] uppercase tracking-[0.25em] text-[#E5D7B7] group-hover:text-[#C5A059] transition-colors">
                Menu
              </span>
            </button>
          </div>

          {/* Center: Brand Logo */}
          <div className="flex items-center justify-center">
            <Link
              href={header.navLinks[0].path}
              className="relative w-28 sm:w-44 h-10 sm:h-14 block"
            >
              <Image
                src={header.logoImage}
                alt={header.logoText}
                fill
                priority
                unoptimized
                className="object-contain"
              />
            </Link>
          </div>

          {/* Right: Mobile Call Icon + Desktop CTA Button */}
          <div className="flex items-center justify-end">
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              aria-label="Call Restaurant"
              className="sm:hidden w-9 h-9 rounded-full border border-[#C5A059]/50 bg-black/40 text-[#C5A059] hover:bg-[#C5A059] hover:text-black flex items-center justify-center transition-all"
            >
              <Phone className="w-4 h-4" />
            </a>

            <Link
              href={header.ctaButton.path}
              className="hidden sm:flex items-center gap-2 bg-[#C5A059] hover:bg-[#DEB887] text-black font-bold text-xs tracking-wider uppercase pl-4 pr-2 py-2 rounded-full transition-all shadow-sm"
            >
              <span>{header.ctaButton.text}</span>
              <span className="w-6 h-6 rounded-full bg-black text-[#C5A059] flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 bg-black/80 backdrop-blur-xs z-50"
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-[85vw] max-w-[380px] bg-[#070707] border-r border-[#C5A059]/40 z-50 flex flex-col justify-between transition-transform duration-300 ${
          drawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="px-6 py-5 flex items-center justify-between border-b border-[#C5A059]/20">
          <Link
            href={header.navLinks[0].path}
            onClick={() => setDrawerOpen(false)}
            className="relative w-32 h-12 block"
          >
            <Image
              src={header.logoImage}
              alt={header.logoText}
              fill
              unoptimized
              className="object-contain object-left"
            />
          </Link>
          <button
            onClick={() => setDrawerOpen(false)}
            aria-label="Close Menu"
            className="w-9 h-9 rounded-full border border-[#C5A059]/50 flex items-center justify-center text-[#C5A059] hover:bg-[#C5A059]/20 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="px-6 py-4 flex-1 overflow-y-auto flex flex-col justify-center space-y-1">
          {header.navLinks.map((link) => (
            <Link
              key={link.title}
              href={link.path}
              onClick={() => setDrawerOpen(false)}
              className="group flex items-center justify-between py-2.5 border-b border-[#C5A059]/20 hover:border-[#C5A059] transition-all"
            >
              <span className="font-serif text-base tracking-[0.18em] text-[#E5D7B7] group-hover:text-[#FFD700] group-hover:translate-x-1.5 transition-all">
                {link.title}
              </span>
              <ArrowRight className="w-4 h-4 text-[#FFD700] opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          ))}
        </nav>

        <div className="px-6 py-5 border-t border-[#C5A059]/25 space-y-4 bg-[#0A0A0A]">
          <Link
            href={header.ctaButton.path}
            onClick={() => setDrawerOpen(false)}
            className="w-full flex items-center justify-between bg-gradient-to-r from-[#C5A059] to-[#E5C158] text-black font-bold text-xs tracking-[0.2em] uppercase px-5 py-3 rounded-full"
          >
            <span>{header.ctaButton.text}</span>
            <span className="w-6 h-6 rounded-full bg-black text-[#E5C158] flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <a
            href={`tel:${phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-2.5 text-xs text-neutral-300 hover:text-[#C5A059] transition-colors"
          >
            <span className="w-5 h-5 rounded-full border border-[#C5A059] flex items-center justify-center text-[#C5A059]">
              <Phone className="w-2.5 h-2.5" />
            </span>
            <span>{phone}</span>
          </a>
        </div>
      </aside>
    </>
  );
}