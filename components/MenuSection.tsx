import React from "react";
import rawData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

export default function MenuSection() {
  const menu = websiteData.categories.Restaurant.sections.Menu.variants.NoirMenu1;

  return (
    <section id="menu" className="px-4 sm:px-8">
      <div className="max-w-7xl mx-auto bg-[#0D0B08] border-y border-[#C5A059]/20 py-8 sm:py-16 px-4 sm:px-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-7 sm:mb-12">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#C5A059] font-semibold">
              {menu.badge}
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl mt-1.5 sm:mt-2 text-white">
              {menu.title}{" "}
              <span className="text-[#C5A059]">{menu.titleHighlight}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
            {menu.items.map((item) => (
              <div key={item.id} className="border-b border-[#C5A059]/20 pb-3.5 sm:pb-5">
                <div className="flex items-baseline justify-between gap-2 sm:gap-3">
                  <h3 className="font-serif text-base sm:text-xl text-[#F5EFE6]">
                    {item.name}
                  </h3>
                  <span className="flex-1 border-b border-dotted border-[#C5A059]/40" />
                  <span className="font-serif text-base sm:text-lg text-[#C5A059] font-semibold shrink-0">
                    {item.price}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-400 mt-1.5 sm:mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}