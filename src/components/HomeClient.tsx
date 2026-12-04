'use client';

import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { ContactSection } from './ContactSection';
import { CustomCursor } from './CustomCursor';
import { FaqSection } from './FaqSection';
import { Footer } from './Footer';
import { Hero } from './Hero';
import { Navbar } from './Navbar';
import { PricingSection } from './PricingSection';
import { ProblemsAndWhy } from './ProblemsAndWhy';
import { ProcessSection } from './ProcessSection';
import { ServicesSection } from './ServicesSection';
import { BUDGET_OPTIONS, COMPANY, SERVICE_OPTIONS, SERVICES } from '../data/lushData';

export function HomeClient() {
  const [selectedService, setSelectedService] = useState<string>(SERVICE_OPTIONS[0]);
  const [selectedBudget, setSelectedBudget] = useState<string>(BUDGET_OPTIONS[0]);
  const [showFloatingWhatsApp, setShowFloatingWhatsApp] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowFloatingWhatsApp(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleServiceChange = (serviceOption: string) => {
    setSelectedService(serviceOption);
    const matchingService = SERVICES.find((item) => item.title === serviceOption);
    if (matchingService) {
      setSelectedBudget(matchingService.budgetOption);
    }
  };

  const handleSelectAndScroll = (serviceOption: string, budgetOption: string) => {
    setSelectedService(serviceOption);
    setSelectedBudget(budgetOption);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-[#171923]">
      <CustomCursor />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#5145CD] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <ProblemsAndWhy />
        <ServicesSection onSelectService={handleSelectAndScroll} />
        <PricingSection onSelectPackage={handleSelectAndScroll} />
        <ProcessSection />
        <FaqSection />
        <ContactSection
          selectedService={selectedService}
          selectedBudget={selectedBudget}
          onServiceChange={handleServiceChange}
          onBudgetChange={setSelectedBudget}
        />
      </main>

      <Footer />

      {showFloatingWhatsApp && (
        <a
          href={COMPANY.whatsappBaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Lush Software Development on WhatsApp"
          className="fixed bottom-5 right-5 z-30 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#5145CD] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#5145CD]/30 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#3E33B0]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp Us</span>
        </a>
      )}
    </div>
  );
}
