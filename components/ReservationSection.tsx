"use client";
import React, { useState } from "react";
import rawData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

export default function ReservationSection() {
  const reservation = websiteData.categories.Restaurant.sections.Reservation.variants.NoirReservation1;
  const [booked, setBooked] = useState(false);

  return (
    <section
      id="reservation"
      className="w-full py-8 sm:py-16 px-4 sm:px-10 bg-[#FAF6EE] text-[#181818] border-t border-[#C5A059]/30"
    >
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#9A7432] font-semibold">
          {reservation.badge}
        </span>
        <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl mt-1.5 sm:mt-2 mb-2.5 sm:mb-4 text-[#181818]">
          {reservation.title}{" "}
          <span className="text-[#B88E3E]">{reservation.titleHighlight}</span>
        </h2>
        <p className="text-neutral-600 text-xs sm:text-base max-w-xl mx-auto mb-6 sm:mb-8 leading-relaxed">
          {reservation.description}
        </p>

        {booked ? (
          <div className="p-5 sm:p-8 rounded-2xl border border-[#C5A059]/50 bg-white shadow-sm max-w-md sm:max-w-none mx-auto">
            <p className="font-serif text-xl sm:text-2xl text-[#9A7432] mb-1.5">
              {reservation.successTitle}
            </p>
            <p className="text-xs sm:text-sm text-neutral-600">{reservation.successMessage}</p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setBooked(true);
            }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 bg-white p-4 sm:p-6 rounded-2xl border border-[#C5A059]/30 shadow-sm max-w-md sm:max-w-none mx-auto"
          >
            <input
              type="text"
              required
              placeholder={reservation.namePlaceholder}
              className="w-full bg-[#FAF6EE] border border-[#C5A059]/40 rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm text-[#181818] placeholder:text-neutral-500 focus:outline-none focus:border-[#9A7432]"
            />
            <input
              type="date"
              required
              className="w-full bg-[#FAF6EE] border border-[#C5A059]/40 rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm text-[#181818] focus:outline-none focus:border-[#9A7432]"
            />
            <button
              type="submit"
              className="w-full bg-[#C5A059] hover:bg-[#B88E3E] text-black font-bold text-[11px] sm:text-xs uppercase tracking-[0.2em] rounded-xl py-3 sm:py-3.5 transition-all cursor-pointer"
            >
              {reservation.buttonText}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}