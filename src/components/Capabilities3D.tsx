'use client';

import { useState } from 'react';
import {
  Code2,
  CreditCard,
  Gauge,
  Globe,
  Layers,
  LayoutDashboard,
  PackageCheck,
  Search,
  ShoppingBag,
  Smartphone,
  TabletSmartphone,
  Workflow,
} from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

interface CapabilityKey {
  id: string;
  label: string;
  shortCode: string;
  serviceId: string;
  detail: string;
  icon: typeof Globe;
}

const CAPABILITY_KEYS: CapabilityKey[] = [
  {
    id: 'resp-web',
    label: 'Responsive Web',
    shortCode: '01',
    serviceId: 'website-development',
    detail: 'Mobile-first layouts tuned for desktop, tablet, and phone.',
    icon: Globe,
  },
  {
    id: 'seo',
    label: 'On-Page SEO',
    shortCode: '02',
    serviceId: 'website-development',
    detail: 'Semantic HTML, clean metadata, and search-ready structure.',
    icon: Search,
  },
  {
    id: 'speed',
    label: 'Speed Opt.',
    shortCode: '03',
    serviceId: 'website-development',
    detail: 'Optimized assets and fast initial load times.',
    icon: Gauge,
  },
  {
    id: 'storefront',
    label: 'Online Store',
    shortCode: '04',
    serviceId: 'ecommerce-development',
    detail: 'Up to 15 pages with structured product catalogue setup.',
    icon: ShoppingBag,
  },
  {
    id: 'upi-pay',
    label: 'UPI & Cards',
    shortCode: '05',
    serviceId: 'ecommerce-development',
    detail: 'Payment gateway setup for UPI, Cards, and NetBanking.',
    icon: CreditCard,
  },
  {
    id: 'shipping',
    label: 'Shipping Sync',
    shortCode: '06',
    serviceId: 'ecommerce-development',
    detail: 'Cart, checkout, and shipping integration built for conversions.',
    icon: PackageCheck,
  },
  {
    id: 'custom-app',
    label: 'Custom Web App',
    shortCode: '07',
    serviceId: 'custom-software',
    detail: 'Tailored web platforms engineered around your operations.',
    icon: Code2,
  },
  {
    id: 'dashboards',
    label: 'Admin Panels',
    shortCode: '08',
    serviceId: 'custom-software',
    detail: 'Role-based dashboards and business management systems.',
    icon: LayoutDashboard,
  },
  {
    id: 'workflows',
    label: 'Booking & APIs',
    shortCode: '09',
    serviceId: 'custom-software',
    detail: 'Booking systems, API integrations, and automated workflows.',
    icon: Workflow,
  },
  {
    id: 'android',
    label: 'Android Apps',
    shortCode: '10',
    serviceId: 'mobile-app-development',
    detail: 'Native and cross-platform Android builds.',
    icon: Smartphone,
  },
  {
    id: 'ios',
    label: 'iOS Apps',
    shortCode: '11',
    serviceId: 'mobile-app-development',
    detail: 'Clean, responsive iOS interfaces and App Store readiness.',
    icon: TabletSmartphone,
  },
  {
    id: 'backend',
    label: 'Backend API',
    shortCode: '12',
    serviceId: 'mobile-app-development',
    detail: 'Connected admin panels, APIs, and milestone testing.',
    icon: Layers,
  },
];

const FILTERS = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'website-development', label: 'Websites' },
  { id: 'ecommerce-development', label: 'E-commerce' },
  { id: 'custom-software', label: 'Custom Software' },
  { id: 'mobile-app-development', label: 'Mobile Apps' },
] as const;

interface Capabilities3DProps {
  activeServiceId: string;
  onSelectService: (serviceId: string) => void;
}

export function Capabilities3D({ activeServiceId, onSelectService }: Capabilities3DProps) {
  const [filterId, setFilterId] = useState<string>('all');
  const [activeKeyId, setActiveKeyId] = useState<string>(CAPABILITY_KEYS[0].id);

  const visibleKeys =
    filterId === 'all'
      ? CAPABILITY_KEYS
      : CAPABILITY_KEYS.filter((k) => k.serviceId === filterId);

  const selectedKey =
    visibleKeys.find((k) => k.id === activeKeyId) ??
    visibleKeys[0] ??
    CAPABILITY_KEYS[0];

  return (
    <div className="mt-12 rounded-2xl border border-[#E8E7EF] bg-[#FAFAFC] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E7EF] pb-5">
        <div>
          <h3 className="text-lg font-bold text-[#171923]">Capability Matrix</h3>
          <p className="mt-0.5 text-xs text-[#626274]">
            Select any tile to inspect its deliverable and switch the active service above.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((filter) => {
            const isActiveFilter = filterId === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActiveFilter}
                onClick={() => {
                  setFilterId(filter.id);
                  if (filter.id !== 'all') {
                    const firstInGroup = CAPABILITY_KEYS.find((k) => k.serviceId === filter.id);
                    if (firstInGroup) setActiveKeyId(firstInGroup.id);
                    onSelectService(filter.id);
                  }
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isActiveFilter
                    ? 'bg-[#5145CD] text-white'
                    : 'border border-[#E8E7EF] bg-white text-[#626274] hover:border-[#5145CD] hover:text-[#5145CD]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4">
        {visibleKeys.map((item) => {
          const Icon = item.icon;
          const isMatchingService = item.serviceId === activeServiceId;
          const isKeyActive = item.id === selectedKey.id;

          return (
            <SpotlightCard
              key={item.id}
              spotlightColor={
                isKeyActive ? 'rgba(255, 255, 255, 0.14)' : 'rgba(81, 69, 205, 0.1)'
              }
              className={`rounded-xl border transition-all duration-150 hover:-translate-y-0.5 ${
                isKeyActive
                  ? 'border-[#5145CD] bg-[#5145CD] text-white shadow-md shadow-[#5145CD]/20'
                  : isMatchingService
                    ? 'border-[#5145CD]/60 bg-white text-[#171923] shadow-2xs'
                    : 'border-[#E8E7EF] bg-white text-[#171923] hover:border-[#5145CD]/50'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  setActiveKeyId(item.id);
                  onSelectService(item.serviceId);
                }}
                className="relative flex min-h-24 w-full flex-col justify-between p-4 text-left"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    className={`h-4 w-4 ${
                      isKeyActive
                        ? 'text-[#F36B21]'
                        : isMatchingService
                          ? 'text-[#5145CD]'
                          : 'text-[#626274]'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-['JetBrains_Mono'] text-[10px] ${
                      isKeyActive ? 'text-[#D6D2FA]' : 'text-[#626274]'
                    }`}
                  >
                    {item.shortCode}
                  </span>
                </div>
                <span className="mt-3 block text-xs font-bold leading-snug sm:text-sm">
                  {item.label}
                </span>
              </button>
            </SpotlightCard>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8E7EF] pt-4 text-sm">
        <p className="text-[#171923]">
          <span className="font-bold">{selectedKey.label}:</span>{' '}
          <span className="text-[#626274]">{selectedKey.detail}</span>
        </p>
        <span className="font-['JetBrains_Mono'] text-xs font-medium text-[#5145CD]">
          {selectedKey.shortCode} / 12
        </span>
      </div>
    </div>
  );
}
