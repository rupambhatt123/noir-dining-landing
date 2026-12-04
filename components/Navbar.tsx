"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, X, Phone } from "lucide-react";
import rawData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const header = websiteData.categories.Restaurant.sections.Header.variants.NoirHeader1;
  const phone = websiteData.common.phone;

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-40 bg-gradient-to-b from-black/85 via-black/45 to-transparent backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-10 py-4 sm:py-6 flex items-center justify-between">
          <button
            onClick={() => setDrawerOpen(true)}
            aria-label="Open Navigation"
            className="group flex flex-col gap-1.5 p-2 cursor-pointer"
          >
            <span className="w-7 h-[2px] bg-[#C5A059] group-hover:bg-[#DEB887] transition-all" />
            <span className="w-7 h-[2px] bg-[#C5A059] group-hover:bg-[#DEB887] transition-all" />
            <span className="w-7 h-[2px] bg-[#C5A059] group-hover:bg-[#DEB887] transition-all" />
          </button>

          <Link href={header.navLinks[0].path} className="relative w-32 sm:w-48 h-12 sm:h-16 block">
            <Image
              src={header.logoImage}
              alt={header.logoText}
              fill
              priority
              unoptimized
              className="object-contain"
            />
          </Link>

          <Link
            href={header.ctaButton.path}
            className="flex items-center gap-2 bg-[#C5A059] hover:bg-[#DEB887] text-black font-bold text-[10px] sm:text-xs tracking-wider uppercase pl-4 pr-2 py-2 rounded-full transition-all"
          >
            <span>{header.ctaButton.text}</span>
            <span className="w-6 h-6 rounded-full bg-black text-[#C5A059] flex items-center justify-center">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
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
          <Link href={header.navLinks[0].path} onClick={() => setDrawerOpen(false)} className="relative w-32 h-12 block">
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

          <div className="flex items-center gap-2.5 text-xs text-neutral-300">
            <span className="w-5 h-5 rounded-full border border-[#C5A059] flex items-center justify-center text-[#C5A059]">
              <Phone className="w-2.5 h-2.5" />
            </span>
            <span>{phone}</span>
          </div>
        </div>
      </aside>
    </>
  );
}