import React from "react";
import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import PopularCategories from "@/components/landing/PopularCategories";
import HowItWorks from "@/components/landing/HowItWorks";
import ProviderSections from "@/components/landing/ProviderSections";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="-mx-6 relative min-h-screen overflow-x-hidden bg-bg font-sans">
      <Navbar />
      <HeroSection />
      <PopularCategories />
      <HowItWorks />
      <ProviderSections />
      <Footer />
    </main>
  );
}
