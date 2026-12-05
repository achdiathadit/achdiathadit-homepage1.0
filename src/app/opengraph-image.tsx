import { ImageResponse } from 'next/og';
import { OgCard, homeOg, ogSize } from '@/components/OgCard';
import { resume } from '@/content/resume';

export const dynamic = 'force-static';
export const alt = `${resume.name} — ${resume.role}`;
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(<OgCard {...homeOg} />, size);
}
