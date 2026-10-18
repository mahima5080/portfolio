import React from 'react';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { ResearchSection } from './components/ResearchSection';
import { WorkGrid } from './components/WorkGrid';
import { CertificatesSection } from './components/CertificatesSection';
import { SkillsSection } from './components/SkillsSection';
import { EducationSection } from './components/EducationSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#c20c08] text-white selection:bg-white selection:text-[#c20c08]">
      {/* Custom Magnetic Cursor */}
      <CustomCursor />

      {/* Floating Frosted-Glass Navigation Pill Centered at Top */}
      <Navigation />

      {/* Full-Screen Hero Section with 100vw/100vh Character Canvas & Bottom-Left Cursive Typography */}
      <HeroSection />

      {/* Published AI Research Paper (JAHNMC 2025) */}
      <ResearchSection />

      {/* Featured Engineering Projects */}
      <WorkGrid />

      {/* Verified Accreditations & Certifications Gallery */}
      <CertificatesSection />

      {/* Technical Skills & Linguistic Matrix */}
      <SkillsSection />

      {/* Academic Pedagogy & Education Timeline */}
      <EducationSection />

      {/* Biography & Narrative */}
      <AboutSection />

      {/* Direct Inquiries & Contact Form */}
      <ContactSection />
    </div>
  );
};

export default App;
