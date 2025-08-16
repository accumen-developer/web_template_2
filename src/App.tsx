import React from 'react';
import { Header } from './components/layout/Header';
import { HeroSection } from './components/sections/HeroSection';
import { QuoteSection } from './components/sections/QuoteSection';
import { BenefitsSection } from './components/sections/BenefitsSection';
import { FeaturesSection } from './components/sections/FeaturesSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { PricingSection } from './components/sections/PricingSection';
import { ComparisonSection } from './components/sections/ComparisonSection';
import { TeamSection } from './components/sections/TeamSection';
import { FAQSection } from './components/sections/FAQSection';
import { Footer } from './components/layout/Footer';
import { FloatingCTA } from './components/ui/FloatingCTA';
import { FramerBranding } from './components/ui/FramerBranding';

function App() {
  return (
    <div className="text-black text-xs not-italic normal-nums font-normal accent-auto bg-neutral-100 box-border block tracking-[normal] leading-[normal] list-outside list-disc text-start indent-[0px] normal-case visible border-separate font-sans_serif">
      <div className="box-border">
        <div className="relative content-center items-center bg-neutral-100 box-border gap-x-0 flex flex-col h-min justify-start min-h-[1000px] gap-y-0">
          <Header />
          <div className="relative content-center items-center bg-neutral-100 box-border gap-x-0 contents flex-col h-min justify-start min-h-[1000px] gap-y-0">
            <HeroSection />
            <QuoteSection />
            <BenefitsSection />
            <FeaturesSection />
            <ServicesSection />
            <ProcessSection />
            <ProjectsSection />
            <TestimonialsSection />
            <PricingSection />
            <ComparisonSection />
            <TeamSection />
            <FAQSection />
          </div>
          <Footer />
          <FloatingCTA />
          <div className="fixed box-border shrink-0 h-[100px] z-[9] bottom-0 inset-x-0">
            <div className="absolute box-border overflow-hidden inset-0">
              <div className="[mask-image:linear-gradient(rgba(0,0,0,0)_0%,rgb(0,0,0)_12.5%,rgb(0,0,0)_25%,rgba(0,0,0,0)_37.5%)] absolute backdrop-blur-[0.0546875px] box-border z-[1] inset-0"></div>
              <div className="[mask-image:linear-gradient(rgba(0,0,0,0)_12.5%,rgb(0,0,0)_25%,rgb(0,0,0)_37.5%,rgba(0,0,0,0)_50%)] absolute backdrop-blur-[0.109375px] box-border z-[2] inset-0"></div>
              <div className="[mask-image:linear-gradient(rgba(0,0,0,0)_25%,rgb(0,0,0)_37.5%,rgb(0,0,0)_50%,rgba(0,0,0,0)_62.5%)] absolute backdrop-blur-[0.21875px] box-border z-[3] inset-0"></div>
              <div className="[mask-image:linear-gradient(rgba(0,0,0,0)_37.5%,rgb(0,0,0)_50%,rgb(0,0,0)_62.5%,rgba(0,0,0,0)_75%)] absolute backdrop-blur-[0.4375px] box-border z-[4] inset-0"></div>
              <div className="[mask-image:linear-gradient(rgba(0,0,0,0)_50%,rgb(0,0,0)_62.5%,rgb(0,0,0)_75%,rgba(0,0,0,0)_87.5%)] absolute backdrop-blur-[0.875px] box-border z-[5] inset-0"></div>
              <div className="[mask-image:linear-gradient(rgba(0,0,0,0)_62.5%,rgb(0,0,0)_75%,rgb(0,0,0)_87.5%,rgba(0,0,0,0)_100%)] absolute backdrop-blur-[1.75px] box-border z-[6] inset-0"></div>
              <div className="[mask-image:linear-gradient(rgba(0,0,0,0)_75%,rgb(0,0,0)_87.5%,rgb(0,0,0)_100%)] absolute backdrop-blur-[3.5px] box-border z-[7] inset-0"></div>
              <div className="[mask-image:linear-gradient(rgba(0,0,0,0)_87.5%,rgb(0,0,0)_100%)] absolute backdrop-blur-[7px] box-border z-[8] inset-0"></div>
            </div>
          </div>
        </div>
        <div className="box-border"></div>
        <div className="relative box-border grow h-0 w-0"></div>
        <FramerBranding />
      </div>
    </div>
  );
}

export default App;
