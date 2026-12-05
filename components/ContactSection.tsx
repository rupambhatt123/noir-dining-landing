"use client";
import React, { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import rawData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

export default function ContactSection() {
  const contact = websiteData.categories.Restaurant.sections.Contact.variants.NoirContact1;
  const [sent, setSent] = useState(false);

  return (
    <section
      id="contact"
      className="w-full py-8 sm:py-16 px-4 sm:px-10 bg-[#0D0B08] border-t border-[#C5A059]/20"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-3.5 sm:space-y-5">
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#C5A059] font-semibold block">
            {contact.badge}
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl text-white leading-tight">
            {contact.title} <span className="text-[#C5A059]">{contact.titleHighlight}</span>
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            {contact.description}
          </p>

          <div className="space-y-3 pt-1 text-xs sm:text-sm text-neutral-300">
            <div className="flex items-start gap-2.5 sm:gap-3">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#C5A059] shrink-0 mt-0.5" />
              <span>{contact.address}</span>
            </div>

            <a
              href={`tel:${contact.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-2.5 sm:gap-3 hover:text-[#C5A059] transition-colors w-fit"
            >
              <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#C5A059] shrink-0" />
              <span>{contact.phone}</span>
            </a>

            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-2.5 sm:gap-3 hover:text-[#C5A059] transition-colors w-fit"
            >
              <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#C5A059] shrink-0" />
              <span>{contact.email}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          {sent ? (
            <div className="p-6 sm:p-8 rounded-2xl border border-[#C5A059]/40 bg-[#070707] text-center">
              <p className="font-serif text-lg sm:text-xl text-[#C5A059]">
                {contact.successMessage}
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="bg-[#070707] border border-[#C5A059]/30 rounded-2xl p-4 sm:p-7 space-y-3 sm:space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <input
                  type="text"
                  required
                  placeholder={contact.namePlaceholder}
                  className="w-full bg-[#111111] border border-[#C5A059]/30 rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#C5A059]"
                />
                <input
                  type="email"
                  required
                  placeholder={contact.emailPlaceholder}
                  className="w-full bg-[#111111] border border-[#C5A059]/30 rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#C5A059]"
                />
              </div>
              <textarea
                rows={3}
                required
                placeholder={contact.messagePlaceholder}
                className="w-full bg-[#111111] border border-[#C5A059]/30 rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-[#C5A059] resize-none"
              />
              <button
                type="submit"
                className="w-full bg-[#C5A059] hover:bg-[#DEB887] text-black font-bold text-[11px] sm:text-xs uppercase tracking-[0.2em] py-3 sm:py-3.5 rounded-xl transition-all cursor-pointer"
              >
                {contact.buttonText}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}