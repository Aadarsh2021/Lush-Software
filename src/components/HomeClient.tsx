'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { ContactSection } from './ContactSection';
import { CustomCursor } from './CustomCursor';
import { FaqSection } from './FaqSection';
import { Footer } from './Footer';
import { Hero } from './Hero';
import { Navbar } from './Navbar';
import { PackageEnquiryModal } from './PackageEnquiryModal';
import { PricingSection } from './PricingSection';
import { ProblemsAndWhy } from './ProblemsAndWhy';
import { ProcessSection } from './ProcessSection';
import { TechStackSection } from './TechStackSection';
import {
  COMPANY,
  getDefaultBudgetForService,
  type PricingPackage,
  SERVICE_OPTIONS,
} from '../data/lushData';

interface HomeClientProps {
  initialSection?: string;
}

export function HomeClient({ initialSection }: HomeClientProps = {}) {
  const [selectedService, setSelectedService] = useState<string>(SERVICE_OPTIONS[0]);
  const [selectedBudget, setSelectedBudget] = useState<string>(() =>
    getDefaultBudgetForService(SERVICE_OPTIONS[0])
  );
  const [activePackage, setActivePackage] = useState<PricingPackage | null>(null);
  const [showFloatingActions, setShowFloatingActions] = useState(false);
  const [enquiryToast, setEnquiryToast] = useState(false);

  const handleEnquirySubmitted = () => {
    setEnquiryToast(true);
    window.setTimeout(() => setEnquiryToast(false), 4500);
  };

  useEffect(() => {
    const onScroll = () => setShowFloatingActions(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const hashTarget = window.location.hash.replace(/^#/, '');
    const targetId = initialSection || hashTarget;
    if (!targetId || targetId === 'top') return;

    const scrollToTarget = () => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    };

    const raf = window.requestAnimationFrame(scrollToTarget);
    const timer = window.setTimeout(scrollToTarget, 120);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [initialSection]);

  const handleServiceChange = (serviceOption: string) => {
    setSelectedService(serviceOption);
    setSelectedBudget(getDefaultBudgetForService(serviceOption));
  };

  const handleSelectPackage = (pkg: PricingPackage) => {
    setSelectedService(pkg.serviceOption);
    setSelectedBudget(pkg.budgetOption);
    setActivePackage(pkg);
  };

  return (
    <div className="min-h-screen bg-[#151311] text-[#F7F2EA]">
      <CustomCursor />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#F2D06B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#151311]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <div className="lush-waves-backdrop">
          <ProblemsAndWhy />
          <TechStackSection />
          <PricingSection onSelectPackage={handleSelectPackage} />
          <ProcessSection />
          <FaqSection />
          <ContactSection
            selectedService={selectedService}
            selectedBudget={selectedBudget}
            onServiceChange={handleServiceChange}
            onBudgetChange={setSelectedBudget}
          />
          <Footer />
        </div>
      </main>

      {activePackage && (
        <PackageEnquiryModal
          key={activePackage.id}
          pkg={activePackage}
          onClose={() => setActivePackage(null)}
          onEnquirySubmitted={handleEnquirySubmitted}
        />
      )}

      {enquiryToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-40 flex items-center gap-2.5 rounded-full border border-[#F2D06B]/60 bg-[#120F0B]/95 px-4 py-2.5 text-xs font-semibold text-[#F7F2EA] shadow-xl shadow-black/50 backdrop-blur-md sm:text-sm"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F2D06B]" aria-hidden="true" />
          <span>Enquiry submitted! Our team will contact you shortly.</span>
        </div>
      )}

      {showFloatingActions && (
        <div className="fixed bottom-5 right-5 z-30 flex flex-col items-center gap-2.5">
          <a
            href={COMPANY.phones[0].href}
            aria-label={`Call ${COMPANY.name}`}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#F2D06B]/45 bg-[#1E1A16] text-[#F2D06B] shadow-lg shadow-black/40 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#F2D06B] hover:bg-[#F2D06B] hover:text-[#151311]"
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
