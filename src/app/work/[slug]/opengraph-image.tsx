import { ImageResponse } from 'next/og';
import { OgCard, ogSize } from '@/components/OgCard';
import { caseStudies, getCaseStudy } from '@/content/work';
import { resume } from '@/content/resume';

export const dynamic = 'force-static';
export const dynamicParams = false;
export const alt = 'Case study';
export const size = ogSize;
export const contentType = 'image/png';

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const study = getCaseStudy((await params).slug)!;
  return new ImageResponse(
    <OgCard
      eyebrow={`Case study · ${resume.name}`}
      title={study.title}
      subtitle={study.summary}
      metrics={study.metrics}
    />,
    size,
  );
}
