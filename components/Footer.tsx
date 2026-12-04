"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, ChevronUp } from "lucide-react";
import rawData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

export default function Footer() {
  const footer = websiteData.categories.Restaurant.sections.Footer.variants.NoirFooter1;

  const renderSocialIcon = (name: string) => {
    const key = name.toUpperCase();
    if (key === "FACEBOOK") {
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    }
    if (key === "INSTAGRAM") {
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current stroke-2" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    }
    if (key === "TWITTER") {
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    }
    if (key === "LINKEDIN") {
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    );
  };

  return (
    <footer
      id="footer"
      className="relative w-full overflow-hidden bg-[#FAF6EE] text-[#181818] border-t border-[#C5A059]/35 pt-8 pb-6 sm:pt-14 sm:pb-8 px-4 sm:px-10"
    >
      <svg
        viewBox="0 0 1440 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-40"
        aria-hidden="true"
      >
        <path
          d="M-60 90 C 260 20, 480 260, 820 180 C 1100 110, 1280 20, 1500 80"
          stroke="#C5A059"
          strokeWidth="0.9"
        />
        <path
          d="M-40 310 C 310 210, 620 390, 960 250 C 1180 160, 1340 240, 1500 210"
          stroke="#C5A059"
          strokeWidth="0.75"
        />
        <circle cx="1010" cy="128" r="14" stroke="#9A7432" strokeWidth="0.9" />
        <circle cx="1010" cy="128" r="3.5" fill="#9A7432" />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-12 items-center gap-y-6 gap-x-4 md:gap-6 pb-6 sm:pb-10">
          {/* Brand Logo & Contact Info (Top on Phone, Center on Desktop) */}
          <div className="col-span-2 md:col-span-6 order-1 md:order-2 flex flex-col items-center text-center space-y-3 sm:space-y-4">
            <Link href={footer.navLinks[0].path} className="relative w-36 sm:w-52 h-14 sm:h-20 block">
              <Image
                src={footer.logoImage}
                alt={footer.brandName}
                fill
                unoptimized
                className="object-contain"
              />
            </Link>

            <div className="flex items-center justify-center gap-2.5 w-52 sm:w-72">
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#9A7432]" />
              <span className="w-1 h-1 rotate-45 bg-[#9A7432]" />
              <span className="w-1.5 h-1.5 rotate-45 bg-[#9A7432]" />
              <span className="w-1 h-1 rotate-45 bg-[#9A7432]" />
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#9A7432]" />
            </div>

            <p className="text-xs sm:text-sm text-neutral-700 max-w-md leading-relaxed px-2">
              {footer.address}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-5 text-xs sm:text-sm text-[#181818]">
              <a
                href={`tel:${footer.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 hover:text-[#9A7432] transition-colors"
              >
                <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border border-[#9A7432] flex items-center justify-center text-[#9A7432]">
                  <Phone className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                </span>
                <span>{footer.phone}</span>
              </a>

              <span className="hidden sm:inline text-[#C5A059]/60">|</span>

              <a
                href={`mailto:${footer.email}`}
                className="flex items-center gap-2 hover:text-[#9A7432] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#9A7432]" />
                <span>{footer.email}</span>
              </a>
            </div>
          </div>

          {/* Navigation Links (Left Column) */}
          <div className="col-span-1 md:col-span-3 order-2 md:order-1 flex flex-col items-center">
            {footer.navLinks.map((link, idx) => (
              <React.Fragment key={link.title}>
                <Link
                  href={link.path}
                  className="font-serif text-[11px] sm:text-xs tracking-[0.2em] sm:tracking-[0.28em] text-[#181818] hover:text-[#9A7432] transition-colors py-1.5 sm:py-2 uppercase"
                >
                  {link.title}
                </Link>
                {idx < footer.navLinks.length - 1 && (
                  <div className="flex items-center justify-center gap-1.5 w-24 sm:w-36 opacity-60">
                    <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#9A7432]" />
                    <span className="w-1 h-1 rotate-45 bg-[#9A7432]" />
                    <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#9A7432]" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Social Links (Right Column) */}
          <div className="col-span-1 md:col-span-3 order-3 md:order-3 flex flex-col items-center">
            {footer.socials.map((social, idx) => (
              <React.Fragment key={social.name}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 font-serif text-[11px] sm:text-xs tracking-[0.18em] sm:tracking-[0.25em] text-[#181818] hover:text-[#9A7432] transition-colors py-1.5 sm:py-2 uppercase"
                >
                  <span className="text-[#9A7432]">{renderSocialIcon(social.name)}</span>
                  <span>{social.name}</span>
                </a>
                {idx < footer.socials.length - 1 && (
                  <div className="flex items-center justify-center gap-1.5 w-24 sm:w-36 opacity-60">
                    <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#9A7432]" />
                    <span className="w-1 h-1 rotate-45 bg-[#9A7432]" />
                    <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#9A7432]" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Top Button */}
        <div className="relative pt-5 sm:pt-6 border-t border-[#C5A059]/35 flex flex-col sm:flex-row items-center justify-center gap-3">
          <p className="text-[11px] sm:text-xs text-neutral-600 text-center">
            {footer.copyright} {footer.poweredByText}{" "}
            <a
              href={footer.poweredByUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9A7432] hover:text-[#181818] font-medium underline underline-offset-4 transition-colors"
            >
              {footer.poweredByName}
            </a>
            .
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            className="sm:absolute sm:right-0 sm:-top-4 flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#FAF6EE] border border-[#9A7432]/70 text-[11px] sm:text-xs font-serif italic text-[#9A7432] hover:bg-[#9A7432] hover:text-white transition-all shadow-xs cursor-pointer"
          >
            <span>Top</span>
            <ChevronUp className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}