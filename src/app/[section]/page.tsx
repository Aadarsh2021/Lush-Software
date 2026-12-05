import { notFound } from 'next/navigation';
import { HomeClient } from '../../components/HomeClient';

const VALID_SECTIONS = ['tech-stack', 'pricing', 'process', 'faq', 'contact'] as const;

export function generateStaticParams() {
  return VALID_SECTIONS.map((section) => ({ section }));
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;

  if (!VALID_SECTIONS.includes(section as (typeof VALID_SECTIONS)[number])) {
    notFound();
  }

  return <HomeClient initialSection={section} />;
}
