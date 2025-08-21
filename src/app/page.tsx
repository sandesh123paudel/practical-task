import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import PhilosophySection from "@/components/PhilosophySection";
import PortfolioSection from "@/components/PortfolioSection";
import Image from "next/image";

export default function Home() {
  return (
        <main className="min-h-screen bg-gray-900 text-white overflow-x-hidden">
          <Header />
          <HeroSection/>
          <PortfolioSection/>
          <PhilosophySection/>
          <AboutSection/>
          <ContactSection/>
          </main>

  );
}
