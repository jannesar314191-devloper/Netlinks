import React from 'react';
import { Navbar } from './components/website/Navbar';
import { HeroSection } from './components/website/HeroSection';
import { StatsSection } from './components/website/StatsSection';
import { ServicesSection } from './components/website/ServicesSection';
import { SolutionsSection } from './components/website/SolutionsSection';
import { AboutSection } from './components/website/AboutSection';
import { TestimonialsSection } from './components/website/TestimonialsSection';
import { ContactSection } from './components/website/ContactSection';
import { Footer } from './components/website/Footer';
interface WebsitePageProps {
  onNavigateToAdmin: () => void;
}
export default function WebsitePage({ onNavigateToAdmin }: WebsitePageProps) {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 antialiased">
      <Navbar onNavigateToAdmin={onNavigateToAdmin} />
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <SolutionsSection />
      <AboutSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>);

}