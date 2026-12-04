'use client';

import { useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { ContactSection } from './ContactSection';
import { CustomCursor } from './CustomCursor';
import { FaqSection } from './FaqSection';
import { Footer } from './Footer';
import { Hero } from './Hero';
import { Navbar } from './Navbar';
import { PricingSection } from './PricingSection';
import { ProblemsAndWhy } from './ProblemsAndWhy';
import { ProcessSection } from './ProcessSection';
import { TechStackSection } from './TechStackSection';
import { BUDGET_OPTIONS, COMPANY, SERVICE_OPTIONS } from '../data/lushData';

export function HomeClient() {
  const [selectedService, setSelectedService] = useState<string>(SERVICE_OPTIONS[0]);
  const [selectedBudget, setSelectedBudget] = useState<string>(BUDGET_OPTIONS[0]);
  const [showFloatingActions, setShowFloatingActions] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowFloatingActions(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleServiceChange = (serviceOption: string) => {
    setSelectedService(serviceOption);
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
    <div className="min-h-screen bg-[#151311] text-[#F7F2EA]">
      <CustomCursor />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#D7B98D] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#151311]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <ProblemsAndWhy />
        <TechStackSection />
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

      {showFloatingActions && (
        <div className="fixed bottom-5 right-5 z-30 flex flex-col items-center gap-2.5">
          <a
            href={COMPANY.phones[0].href}
            aria-label={`Call ${COMPANY.name}`}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D7B98D]/45 bg-[#1E1A16] text-[#D7B98D] shadow-lg shadow-black/40 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#D7B98D] hover:bg-[#D7B98D] hover:text-[#151311]"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
          <a
            href={COMPANY.whatsappBaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat with ${COMPANY.name} on WhatsApp`}
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366] text-white shadow-lg shadow-black/40 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1EBE5D]"
          >
            <MessageCircle className="h-6 w-6" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
