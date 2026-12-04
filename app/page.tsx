import React from "react";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import MenuSection from "@/components/MenuSection";
import TeamSection from "@/components/TeamSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/Testimonials";
import BlogSection from "@/components/BlogSection";
import ReservationSection from "@/components/ReservationSection";
import ContactSection from "@/components/ContactSection";
import rawData from "@/data/websiteData.json";
import { WebsiteData } from "@/types/website";

const websiteData = rawData as WebsiteData;

export default function LandingPage() {
  const pageComponents =
    websiteData.categories.Restaurant.templateComponents["template-1"].pages.home.components;

  const sectionRegistry: Record<string, React.ReactNode> = {
    NoirBanner1: <HeroSection />,
    NoirAbout1: <AboutSection />,
    NoirMenu1: <MenuSection />,
    NoirTeam1: <TeamSection />,
    NoirGallery1: <GallerySection />,
    NoirTestimonials1: <TestimonialsSection />,
    NoirBlog1: <BlogSection />,
    NoirReservation1: <ReservationSection />,
    NoirContact1: <ContactSection />,
  };

  return (
    <main>
      {pageComponents.map((item) => (
        <React.Fragment key={item.key}>
          {sectionRegistry[item.component]}
        </React.Fragment>
      ))}
    </main>
  );
}